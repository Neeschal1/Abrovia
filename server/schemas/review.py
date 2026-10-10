from pydantic import BaseModel, Field


class ReviewCreateSchema(BaseModel):
    stars: int = Field(ge=1, le=5)
    description: str = ""
