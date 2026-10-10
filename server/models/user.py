from sqlalchemy import String, Column, Integer, Boolean, DateTime
from sqlalchemy.sql import func
from core.database import Base

class User(Base):
    __tablename__ = "Users"
    
    id = Column(Integer, primary_key=True, index=True)
    fullname = Column(String(255))
    email = Column(String(50), unique=True)
    is_admin = Column(Integer, default=0)
    createdat = Column(DateTime, server_default=func.now(), nullable=False)
    last_login = Column(DateTime, nullable=True, index=True)