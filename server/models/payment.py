from sqlalchemy import String, Column, Integer, Float, DateTime, ForeignKey, LargeBinary
from sqlalchemy.sql import func
from datetime import datetime, timezone
from core.database import Base


class Payment(Base):
    __tablename__ = "Payments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("Users.id"), nullable=False, index=True)
    plan = Column(String(30), nullable=False, default="premium")
    amount = Column(Float, nullable=False)
    currency = Column(String(10), nullable=False, default="NPR")
    receipt_path = Column(String(255))
    # Persistent copy: Render's disk is wiped on every restart, so the file
    # alone can't be trusted. New uploads store bytes here; old rows predate it.
    receipt_data = Column(LargeBinary, nullable=True)
    receipt_mime = Column(String(50), nullable=True)
    status = Column(String(20), nullable=False, default="pending", index=True)
    # Premium lasts 30 days from admin approval; VIP (NULL) lasts forever.
    expires_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    reviewed_at = Column(DateTime)


def payment_is_active(payment, now=None) -> bool:
    """An approved payment counts only while unexpired (VIP never expires)."""
    if not payment or payment.status != "approved":
        return False
    if not payment.expires_at:
        return True
    now = now or datetime.now(timezone.utc)
    exp = payment.expires_at
    if exp.tzinfo is None:
        exp = exp.replace(tzinfo=timezone.utc)
    return exp > now
