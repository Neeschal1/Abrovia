from sqlalchemy import String, Column, Integer, Float, DateTime, ForeignKey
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
    status = Column(String(20), nullable=False, default="pending", index=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    reviewed_at = Column(DateTime)
