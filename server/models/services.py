from sqlalchemy import String, Column, Integer, Text, DateTime
from sqlalchemy.sql import func
from core.database import Base


class Service(Base):
    __tablename__ = "Services"

    id = Column(Integer, primary_key=True, index=True)
    provider_name = Column(String(255), nullable=False)
    address = Column(String(255), nullable=False, default="")
    image_url = Column(Text, nullable=False, default="")
    whatsapp_url = Column(String(255), nullable=False, default="")
    availability = Column(String(100), nullable=False, default="")
    service_tag = Column(String(100), nullable=False, default="")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
