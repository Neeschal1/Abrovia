import math
import re
import time
from collections import Counter

from sqlalchemy import String, Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from core.database import Base


class ProfileDescription(Base):
    __tablename__ = "ProfileDescription"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("Profile.id"), unique=True, nullable=False, index=True)
    profile_description = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)
