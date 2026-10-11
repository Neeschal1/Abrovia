"""Admin-panel API. All panel data flows through here.

Separate from the user routes on purpose: panel admins live in their own
Admins table (username + password) and authenticate via their own
`admin_token` cookie, so nothing in the existing user auth changes.
"""

import hashlib
import hmac
import os
from datetime import datetime, timedelta, timezone

from fastapi import status, APIRouter, HTTPException, Request, Response, Query
from sqlalchemy import desc, func

from models.admin import Admin as AdminDB
from models.user import User as UserDB
from models.profile import (
    UserProfile as UserProfileDB,
    UsersBasicInfo as BasicInfoDB,
    UserAcademics as AcademicsDB,
    UserStudyGoals as StudyGoalsDB,
    UserOthers as OthersDB,
)
from models.payment import Payment as PaymentDB
from models.saved import Saved as SavedDB, Note as NoteDB, University as UniversityDB
from models.review import Review as ReviewDB
from models.notification import Notification as NotificationDB, NotificationRead as ReadDB
from schemas.payment import PaymentReviewSchema
from core.database import db_dependencies
from core.security import create_access_token, verify_access_token
from middleware.analytics import snapshot as analytics_snapshot, presence_snapshot
from routes.profile import serialize_profile
from routes.payment import serialize as serialize_payment
from routes.review import serialize as serialize_review, author_names_batched

adminrouter = APIRouter(prefix="/admin", tags=["Admin Panel"])

ADMIN_COOKIE = "admin_token"
ADMIN_SESSION_MINUTES = 12 * 60

INITIAL_ADMIN_USERNAME = os.getenv("ADMIN_INITIAL_USERNAME", "neeschalpok04")
INITIAL_ADMIN_PASSWORD = os.getenv("ADMIN_INITIAL_PASSWORD", "neeschal's-abrovia")


# ---------- password hashing (stdlib pbkdf2, no new deps) ----------

def _hash_password(password: str) -> str:
    salt = os.urandom(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 200_000)
    return f"pbkdf2$200000${salt.hex()}${dk.hex()}"


def _check_password(password: str, stored: str) -> bool:
    try:
        _, iters, salt_hex, hash_hex = stored.split("$")
        dk = hashlib.pbkdf2_hmac(
            "sha256", password.encode(), bytes.fromhex(salt_hex), int(iters)
        )
        return hmac.compare_digest(dk.hex(), hash_hex)
    except Exception:
        return False


def seed_initial_admin(db):
    """Creates the very first admin so the panel is reachable on day one."""
    if db.query(AdminDB).count() == 0:
        db.add(AdminDB(username=INITIAL_ADMIN_USERNAME, password_hash=_hash_password(INITIAL_ADMIN_PASSWORD)))
        db.commit()


# ---------- guard ----------

def _bearer_token(request: Request):
    auth = request.headers.get("authorization", "")
    if auth.lower().startswith("bearer "):
        return auth[7:].strip()
    return None


def _require_panel_admin(request: Request, db) -> AdminDB:
    # Header first (works even when the browser blocks third-party cookies),
    # cookie as fallback.
    token = _bearer_token(request) or request.cookies.get(ADMIN_COOKIE)
    sub = verify_access_token(token) if token else None
    if not sub or not str(sub).startswith("admin:"):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin authentication required.")
    try:
        admin_id = int(str(sub).split(":", 1)[1])
    except (ValueError, IndexError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin authentication required.")
    admin = db.query(AdminDB).filter(AdminDB.id == admin_id).first()
    if not admin:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin authentication required.")
    return admin


def _admin_token(admin_id: int) -> str:
    # Reuses the app JWT machinery; the "admin:" prefix keeps panel sessions
    # distinct from user sessions (separate cookie too).
    expire = datetime.now(timezone.utc) + timedelta(minutes=ADMIN_SESSION_MINUTES)
    from jose import jwt
    from core.security import SECRET_KEY, ALGORITHM
    return jwt.encode({"sub": f"admin:{admin_id}", "exp": expire}, SECRET_KEY, algorithm=ALGORITHM)


def _set_admin_cookie(response: Response, token: str):
    response.set_cookie(
        key=ADMIN_COOKIE,
        value=token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=ADMIN_SESSION_MINUTES * 60,
        path="/",
    )


# ---------- auth ----------

@adminrouter.post("/login", status_code=status.HTTP_200_OK)
def admin_login(db: db_dependencies, response: Response, body: dict):
    username = (body.get("username") or "").strip()
    password = body.get("password") or ""
    admin = db.query(AdminDB).filter(AdminDB.username == username).first()
    if not admin or not _check_password(password, admin.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid admin credentials.")
    token = _admin_token(admin.id)
    _set_admin_cookie(response, token)
    return {"message": "Admin login successful.", "data": {"id": admin.id, "username": admin.username, "token": token}}


@adminrouter.post("/logout", status_code=status.HTTP_200_OK)
def admin_logout(response: Response):
    response.delete_cookie(key=ADMIN_COOKIE, path="/", secure=True, samesite="none")
    return {"message": "Admin logged out."}


@adminrouter.get("/me", status_code=status.HTTP_200_OK)
def admin_me(db: db_dependencies, request: Request):
    admin = _require_panel_admin(request, db)
    return {"message": "Admin authenticated.", "data": {"id": admin.id, "username": admin.username}}


@adminrouter.get("/list", status_code=status.HTTP_200_OK)
def admin_list(db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    rows = db.query(AdminDB).order_by(AdminDB.id).all()
    return {
        "message": "Admins retrieved.",
        "data": [
            {"id": a.id, "username": a.username, "created_at": a.created_at.isoformat() if a.created_at else None}
            for a in rows
        ],
    }


@adminrouter.post("/create", status_code=status.HTTP_201_CREATED)
def admin_create(db: db_dependencies, request: Request, body: dict):
    _require_panel_admin(request, db)
    username = (body.get("username") or "").strip()
    password = body.get("password") or ""
    if len(username) < 3:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Username must be at least 3 characters.")
    if len(password) < 6:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Password must be at least 6 characters.")
    if db.query(AdminDB).filter(AdminDB.username == username).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Admin username already exists.")
    admin = AdminDB(username=username, password_hash=_hash_password(password))
    db.add(admin)
    db.commit()
    db.refresh(admin)
    return {"message": "Admin created.", "data": {"id": admin.id, "username": admin.username}}


# ---------- dashboard stats ----------

@adminrouter.get("/stats", status_code=status.HTTP_200_OK)
def admin_stats(db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    now = datetime.now(timezone.utc)
    active_since = now - timedelta(days=30)
    week_since = now - timedelta(days=7)

    total_users = db.query(func.count(UserDB.id)).scalar() or 0
    active_users = db.query(func.count(UserDB.id)).filter(UserDB.last_login.isnot(None), UserDB.last_login >= active_since).scalar() or 0
    new_7d = db.query(func.count(UserDB.id)).filter(UserDB.createdat >= week_since).scalar() or 0
    revenue = db.query(func.coalesce(func.sum(PaymentDB.amount), 0)).filter(PaymentDB.status == "approved").scalar() or 0
    pay_counts = dict(
        db.query(PaymentDB.status, func.count(PaymentDB.id)).group_by(PaymentDB.status).all()
    )
    return {
        "message": "Stats retrieved.",
        "data": {
            "total_users": total_users,
            "active_users_30d": active_users,
            "new_users_7d": new_7d,
            "revenue_total": float(revenue),
            "revenue_currency": "NPR",
            "payments_by_status": pay_counts,
            "total_admins": db.query(func.count(AdminDB.id)).scalar() or 0,
            "total_profiles": db.query(func.count(UserProfileDB.id)).scalar() or 0,
            "total_notes": db.query(func.count(NoteDB.id)).scalar() or 0,
            "total_saved_universities": db.query(func.count(UniversityDB.id)).scalar() or 0,
            "total_reviews": db.query(func.count(ReviewDB.id)).scalar() or 0,
            "total_notifications": db.query(func.count(NotificationDB.id)).scalar() or 0,
        },
    }


# ---------- users ----------

def _plan_map(db, user_ids):
    rows = (
        db.query(PaymentDB.user_id, PaymentDB.status, PaymentDB.id)
        .filter(PaymentDB.user_id.in_(user_ids))
        .all()
    )
    latest = {}
    for uid, st, pid in rows:
        if uid not in latest or pid > latest[uid][0]:
            latest[uid] = (pid, st)
    out = {}
    for uid in user_ids:
        st = latest.get(uid, (0, None))[1]
        out[uid] = "premium" if st == "approved" else ("pending" if st == "pending" else "free")
    return out


@adminrouter.get("/users", status_code=status.HTTP_200_OK)
def admin_users(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    q: str = Query(default=""),
):
    _require_panel_admin(request, db)
    query = db.query(UserDB)
    if q.strip():
        like = f"%{q.strip()}%"
        query = query.filter((UserDB.email.ilike(like)) | (UserDB.fullname.ilike(like)))
    total = query.count()
    users = query.order_by(desc(UserDB.id)).offset(offset).limit(limit).all()
    ids = [u.id for u in users]
    plans = _plan_map(db, ids) if ids else {}
    profile_ids = (
        {r[0] for r in db.query(UserProfileDB.user_id).filter(UserProfileDB.user_id.in_(ids)).all()}
        if ids else set()
    )
    return {
        "message": "Users retrieved.",
        "total": total,
        "data": [
            {
                "id": u.id,
                "fullname": u.fullname,
                "email": u.email,
                "is_admin": bool(u.is_admin),
                "created_at": u.createdat.isoformat() if u.createdat else None,
                "last_login": u.last_login.isoformat() if u.last_login else None,
                "has_profile": u.id in profile_ids,
                "plan": plans.get(u.id, "free"),
            }
            for u in users
        ],
    }


@adminrouter.get("/users/{user_id}", status_code=status.HTTP_200_OK)
def admin_user_detail(user_id: int, db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    user = db.query(UserDB).filter(UserDB.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
    profile = db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
    profile_data = serialize_profile(db, profile) if profile else None
    payments = (
        db.query(PaymentDB).filter(PaymentDB.user_id == user_id).order_by(desc(PaymentDB.id)).all()
    )
    saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
    notes, universities = [], []
    if saved:
        notes = [
            {"id": n.id, "heading": n.heading, "description": n.description,
             "created_at": n.created_at.isoformat() if n.created_at else None}
            for n in db.query(NoteDB).filter(NoteDB.noteid == saved.id).order_by(desc(NoteDB.id)).limit(100).all()
        ]
        universities = [
            {"id": r.id, "university_id": r.university_id, "name": r.name, "country": r.country}
            for r in db.query(UniversityDB).filter(UniversityDB.uni_id == saved.id).order_by(desc(UniversityDB.id)).limit(100).all()
        ]
    reviews = []
    if profile:
        reviews = [
            {"id": r.id, "stars": r.stars, "description": r.description,
             "created_at": r.created_at.isoformat() if r.created_at else None}
            for r in db.query(ReviewDB).filter(ReviewDB.userid == profile.id).all()
        ]
    return {
        "message": "User detail retrieved.",
        "data": {
            "id": user.id,
            "fullname": user.fullname,
            "email": user.email,
            "is_admin": bool(user.is_admin),
            "created_at": user.createdat.isoformat() if user.createdat else None,
            "last_login": user.last_login.isoformat() if user.last_login else None,
            "profile": profile_data,
            "payments": [serialize_payment(p) for p in payments],
            "notes": notes,
            "saved_universities": universities,
            "reviews": reviews,
        },
    }


@adminrouter.put("/users/{user_id}/admin", status_code=status.HTTP_200_OK)
def admin_user_toggle(user_id: int, db: db_dependencies, request: Request, body: dict):
    _require_panel_admin(request, db)
    user = db.query(UserDB).filter(UserDB.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
    user.is_admin = 1 if body.get("is_admin") else 0
    db.commit()
    return {"message": "User admin flag updated.", "data": {"id": user.id, "is_admin": bool(user.is_admin)}}


# ---------- payments ----------

@adminrouter.get("/payments", status_code=status.HTTP_200_OK)
def admin_payments(
    db: db_dependencies,
    request: Request,
    status_filter: str = Query(default=""),
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
):
    _require_panel_admin(request, db)
    query = (
        db.query(PaymentDB, UserDB.email, UserDB.fullname)
        .join(UserDB, UserDB.id == PaymentDB.user_id)
    )
    if status_filter.strip():
        query = query.filter(PaymentDB.status == status_filter.strip())
    total = query.count()
    rows = query.order_by(desc(PaymentDB.id)).offset(offset).limit(limit).all()
    base_url = str(request.base_url).rstrip("/")
    data = []
    for p, email, fullname in rows:
        item = serialize_payment(p, email=email)
        item["fullname"] = fullname
        item["receipt_url"] = f"{base_url}/{p.receipt_path}" if p.receipt_path else None
        item["has_receipt"] = bool(p.receipt_data)
        data.append(item)
    return {"message": "Payments retrieved.", "total": total, "data": data}


@adminrouter.get("/payments/{payment_id}/receipt", status_code=status.HTTP_200_OK)
def admin_payment_receipt(payment_id: int, db: db_dependencies, request: Request):
    """Serves the DB-stored screenshot bytes. Authenticated thumbnails and
    full views in the panel load through here (works with the Bearer header,
    unlike plain <img> tags, and survives server restarts)."""
    from fastapi import Response
    _require_panel_admin(request, db)
    payment = db.query(PaymentDB).filter(PaymentDB.id == payment_id).first()
    if not payment or not payment.receipt_data:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Screenshot no longer available.")
    return Response(
        content=bytes(payment.receipt_data),
        media_type=payment.receipt_mime or "image/jpeg",
    )


@adminrouter.put("/payments/{payment_id}/review", status_code=status.HTTP_200_OK)
def admin_payment_review(payment_id: int, db: db_dependencies, request: Request, body: PaymentReviewSchema):
    _require_panel_admin(request, db)
    if body.status not in ("approved", "rejected"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Status must be approved or rejected.")
    from routes.payment import PLAN_PRICES_NPR, PREMIUM_DURATION_DAYS
    from datetime import timedelta as _td
    payment = db.query(PaymentDB).filter(PaymentDB.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Payment not found.")
    chosen_plan = (body.plan or payment.plan or "premium").strip().lower()
    if chosen_plan not in PLAN_PRICES_NPR:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Plan must be premium or vip.")
    payment.status = body.status
    payment.plan = chosen_plan
    if body.status == "approved":
        payment.expires_at = (
            None
            if chosen_plan == "vip"
            else datetime.now(timezone.utc) + _td(days=PREMIUM_DURATION_DAYS)
        )
    else:
        payment.expires_at = None
    payment.reviewed_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(payment)
    return {"message": f"Payment {body.status} ({chosen_plan}).", "data": serialize_payment(payment)}


# ---------- reviews ----------

@adminrouter.get("/reviews", status_code=status.HTTP_200_OK)
def admin_reviews(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
):
    _require_panel_admin(request, db)
    total = db.query(func.count(ReviewDB.id)).scalar() or 0
    rows = db.query(ReviewDB).order_by(desc(ReviewDB.id)).offset(offset).limit(limit).all()
    names = author_names_batched(db, [r.userid for r in rows])
    basics = (
        db.query(BasicInfoDB).filter(BasicInfoDB.profile_id.in_([r.userid for r in rows])).all()
        if rows else []
    )
    emails = {b.profile_id: b.email for b in basics}
    return {
        "message": "Reviews retrieved.",
        "total": total,
        "data": [
            {**serialize_review(r, author=names.get(r.userid, "Abrovia Student")),
             "email": emails.get(r.userid)}
            for r in rows
        ],
    }


@adminrouter.delete("/reviews/{review_id}", status_code=status.HTTP_200_OK)
def admin_review_delete(review_id: int, db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    review = db.query(ReviewDB).filter(ReviewDB.id == review_id).first()
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found.")
    db.delete(review)
    db.commit()
    return {"message": "Review deleted."}


# ---------- notifications ----------

@adminrouter.get("/notifications", status_code=status.HTTP_200_OK)
def admin_notifications(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
):
    _require_panel_admin(request, db)
    total = db.query(func.count(NotificationDB.id)).scalar() or 0
    rows = db.query(NotificationDB).order_by(desc(NotificationDB.id)).offset(offset).limit(limit).all()
    return {
        "message": "Notifications retrieved.",
        "total": total,
        "data": [
            {"id": n.id, "title": n.title, "message": n.message, "link": n.link,
             "audience": n.audience, "created_at": n.created_at.isoformat() if n.created_at else None}
            for n in rows
        ],
    }


@adminrouter.post("/notifications", status_code=status.HTTP_201_CREATED)
def admin_notification_create(db: db_dependencies, request: Request, body: dict):
    _require_panel_admin(request, db)
    title = (body.get("title") or "").strip()
    if not title:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Title is required.")
    n = NotificationDB(
        title=title,
        message=body.get("message") or "",
        link=body.get("link"),
        audience=body.get("audience") or "all",
    )
    db.add(n)
    db.commit()
    db.refresh(n)
    return {"message": "Notification posted.", "data": {"id": n.id, "title": n.title}}


@adminrouter.delete("/notifications/{notification_id}", status_code=status.HTTP_200_OK)
def admin_notification_delete(notification_id: int, db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    n = db.query(NotificationDB).filter(NotificationDB.id == notification_id).first()
    if not n:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found.")
    db.query(ReadDB).filter(ReadDB.notification_id == notification_id).delete()
    db.delete(n)
    db.commit()
    return {"message": "Notification deleted."}


# ---------- live presence ----------

@adminrouter.get("/presence", status_code=status.HTTP_200_OK)
def admin_presence(
    db: db_dependencies,
    request: Request,
    window: int = Query(default=90, ge=10, le=600),
):
    """Users who called the API within the last `window` seconds — i.e. live
    on the site right now. Refreshed on every authenticated request, so no
    client changes were needed."""
    _require_panel_admin(request, db)
    live = presence_snapshot(window_seconds=window)
    users = (
        db.query(UserDB).filter(UserDB.id.in_([int(uid) for uid in live])).all()
        if live else []
    )
    by_id = {u.id: u for u in users}
    now = datetime.now(timezone.utc).timestamp()
    data = []
    for uid, info in sorted(live.items(), key=lambda kv: kv[1]["ts"], reverse=True):
        u = by_id.get(int(uid))
        data.append({
            "user_id": int(uid),
            "fullname": u.fullname if u else None,
            "email": u.email if u else None,
            "last_seen_seconds_ago": max(0, int(now - info["ts"])),
            "last_endpoint": info["path"],
        })
    return {"message": "Live users retrieved.", "data": {"live_count": len(data), "users": data}}


# ---------- api analytics ----------

@adminrouter.get("/api-hits", status_code=status.HTTP_200_OK)
def admin_api_hits(db: db_dependencies, request: Request, top: int = Query(default=20, ge=1, le=100)):
    _require_panel_admin(request, db)
    return {"message": "API analytics retrieved.", "data": analytics_snapshot(top_n=top)}
