from sqlalchemy import String, Column, Integer, Boolean, DateTime, ForeignKey
from sqlalchemy.sql import func
from core.database import Base
from sqlalchemy.orm import relationship


class UserProfile(Base):
    __tablename__ = "Profile"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("Users.id"), unique=True, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    # user = relationship("User", back_populates="profile")
    
    
class UsersBasicInfo(Base):
    __tablename__ = "BasicInfo"
    
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("Profile.id"), unique=True, nullable=False)
    fullname = Column(String(50), nullable=False)
    email = Column(String(50), nullable=False)
    phonenumber = Column(Integer, nullable=False)
    address = Column(String(255), nullable=False, default="")
    createdat = Column(DateTime, server_default=func.now(), nullable=False)
    # profile = relationship("UserProfile", back_populates="basic_info")
    
    
class UserAcademics(Base):
    __tablename__ = "Academics"
    
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("Profile.id"), unique=True, nullable=False)
    education_level = Column(String(30))
    cgpa_or_percent = Column(String(10))
    graduation_year = Column(String(10))
    createdat = Column(DateTime, server_default=func.now(), nullable=False)
    # profile = relationship("UserProfile", back_populates="academics_info")
    

class UserStudyGoals(Base):
    __tablename__ = "StudyGoal"
    
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("Profile.id"), unique=True, nullable=False)
    preferred_destination = Column(String(50), nullable=False)
    degree = Column(String(30), nullable=False)
    field_of_study = Column(String(100), nullable=False)
    country_priorities = Column(String(255))
    createdat = Column(DateTime, server_default=func.now(), nullable=False)
    # profile = relationship("UserProfile", back_populates="goals_info")
    

class UserOthers(Base):
    __tablename__ = "OthersDetail"
    
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("Profile.id"), unique=True, nullable=False)
    test1 = Column(String(10), nullable=False)
    score1 = Column(String(10), nullable=False)
    test2 = Column(String(10))
    score2 = Column(String(10))
    test3 = Column(String(10))
    score3 = Column(String(10))
    scholarship_preference = Column(String(50))
    post_study_work_preference = Column(String(50))
    createdat = Column(DateTime, server_default=func.now(), nullable=False)
    # profile = relationship("UserProfile", back_populates="other_info")