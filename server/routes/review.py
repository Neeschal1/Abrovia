from fastapi import status, APIRouter, HTTPException, Request, Query
from sqlalchemy import desc
import time

from models.review import Review as ReviewDB
from models.profile import UserProfile as UserProfileDB, UsersBasicInfo as BasicInfoDB
from models.user import User as UserDB
from schemas.review import ReviewCreateSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

reviewrouter = APIRouter(prefix="/reviews", tags=["Reviews"])

# Tiny in-process TTL cache for the public hot path. Per-process is fine
# for a read-heavy list; each entry expires quickly so all workers converge.
_RECENT_CACHE = {"expires": 0.0, "payload": None}
RECENT_TTL_SECONDS = 30


def _current_user_id(request: Request, db) -> int:
    token = get_access_token(request)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")
    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.")
    user = db.query(UserDB).filter(UserDB.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User account not found.")
    return user.id


def serialize(review, author=None):
    return {
        "id": review.id,
        "stars": review.stars,
        "description": review.description,
        "author": author,
        "created_at": review.created_at.isoformat() if review.created_at else None,
    }


def author_names_batched(db, profile_ids):
    """Single IN query instead of one query per review (N+1 fix)."""
    ids = list({pid for pid in profile_ids if pid is not None})
    if not ids:
        return {}
    rows = db.query(BasicInfoDB).filter(BasicInfoDB.profile_id.in_(ids)).all()
    names = {}
    for b in rows:
        if b and b.fullname:
            names[b.profile_id] = b.fullname
    return names


def profile_with_basic(db, user_id):
    profile = (
        db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
    )
    if not profile:
        return None, None
    basic = (
        db.query(BasicInfoDB).filter(BasicInfoDB.profile_id == profile.id).first()
    )
    if not basic or not (basic.fullname or "").strip() or not (basic.email or "").strip():
        return None, None
    return profile, basic


@reviewrouter.post("", status_code=status.HTTP_201_CREATED)
def create_review(db: db_dependencies, request: Request, body: ReviewCreateSchema):
    try:
        user_id = _current_user_id(request, db)
        profile, _ = profile_with_basic(db, user_id)
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Complete your basic profile info before submitting a review.",
            )

        existing = (
            db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
        )
        if existing:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="You have already submitted a review.")

        review = ReviewDB(
            userid=profile.id,
            stars=body.stars,
            description=body.description or "",
        )
        db.add(review)
        db.commit()
        db.refresh(review)
        _RECENT_CACHE["expires"] = 0.0  # invalidate public list
        return {"message": "Review submitted. Thank you!", "data": serialize(review)}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to submit review.",
        })


@reviewrouter.get("/mine", status_code=status.HTTP_200_OK)
def my_review(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        profile = (
            db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
        )
        review = None
        if profile:
            review = (
                db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
            )
        if not review:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No review submitted yet.")
        return {"message": "Review retrieved.", "data": serialize(review)}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load review.",
        })


@reviewrouter.get("/recent", status_code=status.HTTP_200_OK)
def recent_reviews(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=10, ge=1, le=50),
    offset: int = Query(default=0, ge=0),
):
    try:
        # Cache only the default first page (the hot path).
        use_cache = offset == 0 and limit == 10
        now = time.monotonic()
        if use_cache and _RECENT_CACHE["payload"] is not None and now < _RECENT_CACHE["expires"]:
            return _RECENT_CACHE["payload"]
        rows = (
            db.query(ReviewDB)
            .order_by(desc(ReviewDB.id))
            .offset(offset)
            .limit(limit)
            .all()
        )
        names = author_names_batched(db, [r.userid for r in rows])
        payload = {
            "message": "Reviews retrieved.",
            "data": [serialize(r, author=names.get(r.userid, "Abrovia Student")) for r in rows],
        }
        if use_cache:
            _RECENT_CACHE["payload"] = payload
            _RECENT_CACHE["expires"] = now + RECENT_TTL_SECONDS
        return payload

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load reviews.",
        })


@reviewrouter.delete("/mine", status_code=status.HTTP_200_OK)
def delete_review(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        profile = (
            db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
        )
        review = None
        if profile:
            review = (
                db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
            )
        if not review:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No review to delete.")

        db.delete(review)
        db.commit()
        _RECENT_CACHE["expires"] = 0.0
        return {"message": "Review deleted."}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to delete review.",
        })
