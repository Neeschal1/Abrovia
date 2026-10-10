from typing import Optional

from pydantic import BaseModel


class PaymentReviewSchema(BaseModel):
    status: str
