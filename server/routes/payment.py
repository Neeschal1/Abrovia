import os
import uuid
from datetime import datetime, timedelta, timezone

from fastapi import status, APIRouter, HTTPException, Request, UploadFile, File, Form, Query
from sqlalchemy import desc

from models.payment import Payment as PaymentDB, payment_is_active
from models.user import User as UserDB
from schemas.payment import PaymentReviewSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

paymentrouter = APIRouter(prefix="/payments", tags=["Payments"])

# Package catalog: premium lasts 1 month from approval, VIP lasts forever.
PLAN_PRICES_NPR = {"premium": 299, "vip": 399}
PREMIUM_DURATION_DAYS = 30
PREMIUM_CURRENCY = "NPR"
MAX_RECEIPT_BYTES = 5 * 1024 * 1024
RECEIPT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "uploads", "receipts")
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/jpg"}
EXT_BY_TYPE = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
}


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


def _require_admin(request: Request, db) -> int:
    # Single user lookup (was two: _current_user_id + re-query).
    token = get_access_token(request)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")
    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.")
    user = db.query(UserDB).filter(UserDB.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User account not found.")
    if not getattr(user, "is_admin", False):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required.")
    return user.id


def serialize(payment, email=None):
    return {
        "id": payment.id,
        "user_id": payment.user_id,
        "email": email,
        "plan": payment.plan,
        "amount": payment.amount,
        "currency": payment.currency,
        "receipt_path": payment.receipt_path,
        "status": payment.status,
        "created_at": payment.created_at.isoformat() if payment.created_at else None,
        "reviewed_at": payment.reviewed_at.isoformat() if payment.reviewed_at else None,
    }


@paymentrouter.post("/submit", status_code=status.HTTP_201_CREATED)
async def submit_payment(
    db: db_dependencies,
    request: Request,
    plan: str = Form("premium"),
    screenshot: UploadFile = File(...),
):
    try:
        user_id = _current_user_id(request, db)

        chosen_plan = (plan or "premium").strip().lower()
        if chosen_plan not in PLAN_PRICES_NPR:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Plan must be premium or vip.")

        if screenshot.content_type not in ALLOWED_IMAGE_TYPES:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Screenshot must be a JPG, PNG or WebP image.")

        contents = await screenshot.read()
        if not contents:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Empty screenshot file.")
        if len(contents) > MAX_RECEIPT_BYTES:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Screenshot must be smaller than 5 MB.")

        os.makedirs(RECEIPT_DIR, exist_ok=True)
        filename = f"{user_id}_{uuid.uuid4().hex}{EXT_BY_TYPE.get(screenshot.content_type, '.jpg')}"
        filepath = os.path.join(RECEIPT_DIR, filename)
        with open(filepath, "wb") as f:
            f.write(contents)

        payment = PaymentDB(
            user_id=user_id,
            plan=chosen_plan,
            amount=PLAN_PRICES_NPR[chosen_plan],
            currency=PREMIUM_CURRENCY,
            receipt_path=f"uploads/receipts/{filename}",
            receipt_data=contents,
            receipt_mime=screenshot.content_type,
            status="pending",
        )
        db.add(payment)
        db.commit()
        db.refresh(payment)

        return {
            "message": "Payment screenshot received! The admin will verify and activate your plan.",
            "data": serialize(payment),
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to submit payment.",
            
        })


@paymentrouter.get("/my-status", status_code=status.HTTP_200_OK)
def my_status(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        approved = (
            db.query(PaymentDB)
            .filter(PaymentDB.user_id == user_id, PaymentDB.status == "approved")
            .order_by(desc(PaymentDB.id))
            .first()
        )
        if approved and payment_is_active(approved):
            return {"pro": True, "pending": False, "plan": approved.plan or "premium", "expired": False}

        pending = (
            db.query(PaymentDB)
            .filter(PaymentDB.user_id == user_id, PaymentDB.status == "pending")
            .order_by(desc(PaymentDB.id))
            .first()
        )
        if pending:
            return {
                "pro": False,
                "pending": True,
                "plan": "pending",
                "submitted_at": pending.created_at.isoformat() if pending.created_at else None,
            }

        return {"pro": False, "pending": False, "plan": "free", "expired": bool(approved)}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load subscription status.",
            
        })


@paymentrouter.get("/mine", status_code=status.HTTP_200_OK)
def my_payments(db: db_dependencies, request: Request, limit: int = Query(default=50, ge=1, le=100), offset: int = Query(default=0, ge=0)):
    try:
        user_id = _current_user_id(request, db)
        rows = (
            db.query(PaymentDB)
            .filter(PaymentDB.user_id == user_id)
            .order_by(desc(PaymentDB.id))
            .offset(offset)
            .limit(limit)
            .all()
        )
        return {"message": "Payments retrieved.", "data": [serialize(p) for p in rows]}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load payments.",
            
        })


@paymentrouter.get("/all", status_code=status.HTTP_200_OK)
def all_payments(db: db_dependencies, request: Request, limit: int = Query(default=50, ge=1, le=100), offset: int = Query(default=0, ge=0)):
    try:
        _require_admin(request, db)
        rows = (
            db.query(PaymentDB, UserDB.email)
            .join(UserDB, UserDB.id == PaymentDB.user_id)
            .order_by(desc(PaymentDB.id))
            .offset(offset)
            .limit(limit)
            .all()
        )
        return {
            "message": "Payments retrieved.",
            "data": [serialize(p, email=email) for p, email in rows],
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load payments.",
            
        })


@paymentrouter.post("/cancel", status_code=status.HTTP_200_OK)
def cancel_my_subscription(db: db_dependencies, request: Request):
    """Cancelling is server-side: all pending/approved rows become cancelled
    so status checks (and every UI gate fed by them) fall back to free."""
    try:
        user_id = _current_user_id(request, db)
        updated = (
            db.query(PaymentDB)
            .filter(
                PaymentDB.user_id == user_id,
                PaymentDB.status.in_(["pending", "approved"]),
            )
            .update({"status": "cancelled"}, synchronize_session=False)
        )
        db.commit()
        return {"message": "Subscription cancelled.", "data": {"cancelled": updated}}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to cancel subscription.",

        })


@paymentrouter.put("/{payment_id}/review", status_code=status.HTTP_200_OK)
def review_payment(payment_id: int, db: db_dependencies, request: Request, body: PaymentReviewSchema):
    try:
        _require_admin(request, db)
        if body.status not in ("approved", "rejected"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Status must be approved or rejected.")

        payment = db.query(PaymentDB).filter(PaymentDB.id == payment_id).first()
        if not payment:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Payment not found.")

        chosen_plan = (body.plan or payment.plan or "premium").strip().lower()
        if chosen_plan not in PLAN_PRICES_NPR:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Plan must be premium or vip.")

        payment.status = body.status
        payment.plan = chosen_plan
        if body.status == "approved":
            # Premium runs 30 days from approval; VIP never expires.
            payment.expires_at = (
                None
                if chosen_plan == "vip"
                else datetime.now(timezone.utc) + timedelta(days=PREMIUM_DURATION_DAYS)
            )
        else:
            payment.expires_at = None
        payment.reviewed_at = datetime.now(timezone.utc)
        db.commit()
        db.refresh(payment)

        return {"message": f"Payment {body.status} ({chosen_plan}).", "data": serialize(payment)}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to review payment.",
            
        })
