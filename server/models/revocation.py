from sqlalchemy import String, Column, Integer, DateTime
from sqlalchemy.sql import func
from core.database import Base


class RevokedToken(Base):
    """Blacklisted session tokens. Rows are tiny and pruned once expired,
    so this table stays small while making logout and refresh-rotation
    actually kill old tokens — even across restarts."""

    __tablename__ = "RevokedTokens"

    jti = Column(String(64), primary_key=True, index=True)
    kind = Column(String(16), nullable=False, default="access")
    expires_at = Column(DateTime, nullable=False, index=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
