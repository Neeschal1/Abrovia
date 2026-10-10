from sqlalchemy import String, Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from core.database import Base


class Review(Base):
    __tablename__ = "Review"

    id = Column(Integer, primary_key=True, index=True)
    userid = Column(Integer, ForeignKey("Profile.id"), nullable=False, index=True)
    stars = Column(Integer, nullable=False)
    description = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
