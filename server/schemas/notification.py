from typing import Optional

from pydantic import BaseModel


class NotificationCreateSchema(BaseModel):
    title: str
    message: str = ""
    link: Optional[str] = None
    audience: str = "all"
