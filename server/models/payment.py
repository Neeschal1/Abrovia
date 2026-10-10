from sqlalchemy import String, Column, Integer, Float, DateTime, ForeignKey, LargeBinary
from sqlalchemy.sql import func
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
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    reviewed_at = Column(DateTime)
