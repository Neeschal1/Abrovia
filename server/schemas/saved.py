from typing import Optional

from pydantic import BaseModel


class NoteCreateSchema(BaseModel):
    heading: str = ""
    description: str = ""
    color: Optional[str] = None


class NoteUpdateSchema(BaseModel):
    heading: Optional[str] = None
    description: Optional[str] = None
    color: Optional[str] = None


class UniversitySaveSchema(BaseModel):
    university_id: str = ""
    name: str = ""
    country: str = ""
    city: str = ""
    image: Optional[str] = None
    tuition: Optional[str] = None
    payload: Optional[str] = None
