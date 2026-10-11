
from pydantic import BaseModel
from typing import Optional


class BasicInfoSchema(BaseModel):
    fullname: str
    email: str
    phonenumber: str
    address: str = ""


class AcademicsSchema(BaseModel):
    education_level: Optional[str] = None
    cgpa_or_percent: Optional[str] = None
    graduation_year: Optional[str] = None


class StudyGoalsSchema(BaseModel):
    preferred_destination: str
    degree: str
    field_of_study: str
    country_priorities: Optional[str] = None


class OthersSchema(BaseModel):
    test1: str
    score1: str
    test2: Optional[str] = None
    score2: Optional[str] = None
    test3: Optional[str] = None
    score3: Optional[str] = None
    scholarship_preference: Optional[str] = None
    post_study_work_preference: Optional[str] = None
    budget: Optional[str] = None


class ProfileCreateSchema(BaseModel):
    basic: BasicInfoSchema
    academics: AcademicsSchema
    goals: StudyGoalsSchema
    other: OthersSchema