from sqlalchemy import String, Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from core.database import Base


class Saved(Base):
    __tablename__ = "Saved"

    id = Column(Integer, primary_key=True, index=True)
    saved_id = Column(Integer, ForeignKey("Users.id"), unique=True, nullable=False, index=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)


class Note(Base):
    __tablename__ = "Notes"

    id = Column(Integer, primary_key=True, index=True)
    noteid = Column(Integer, ForeignKey("Saved.id"), nullable=False, index=True)
    heading = Column(String(255), nullable=False, default="")
    description = Column(Text, nullable=False, default="")
    color = Column(String(20))
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)


class University(Base):
    __tablename__ = "University"

    id = Column(Integer, primary_key=True, index=True)
    uni_id = Column(Integer, ForeignKey("Saved.id"), nullable=False, index=True)
    university_id = Column(String(50), nullable=False, default="")
    name = Column(String(255), nullable=False, default="")
    country = Column(String(100), nullable=False, default="")
    city = Column(String(100), nullable=False, default="")
    image = Column(String(500))
    tuition = Column(String(100))
    payload = Column(Text)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
