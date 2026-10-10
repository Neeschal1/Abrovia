from sqlalchemy import String, Column, Integer, Text, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.sql import func
from core.database import Base


class Notification(Base):
    __tablename__ = "Notifications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False, default="")
    link = Column(String(500))
    audience = Column(String(30), nullable=False, default="all")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)


class NotificationRead(Base):
    __tablename__ = "NotificationReads"

    id = Column(Integer, primary_key=True, index=True)
    notification_id = Column(Integer, ForeignKey("Notifications.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("Users.id"), nullable=False, index=True)
    read_at = Column(DateTime, server_default=func.now(), nullable=False)

    __table_args__ = (
        UniqueConstraint("notification_id", "user_id", name="uq_notification_user"),
    )
