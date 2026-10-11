import os
import uuid
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from env_config import Config


def _minutes(raw, default: int) -> int:
    try:
        if raw is None or str(raw).strip() == "":
            return default
        return int(str(raw).strip())
    except (TypeError, ValueError):
        return default


SECRET_KEY = Config.ENCRYPTION_KEY
ALGORITHM = Config.HASH_ALGORITHM
ACCESS_TOKEN_EXPIRE_MINUTES = _minutes(Config.ACCESS_TOKEN_EXPIRY, 30)
# Long-lived session: minutes (default 30 days). Sliding sessions mint fresh
# access tokens from this until the user logs out.
REFRESH_TOKEN_EXPIRE_MINUTES = _minutes(Config.REFRESH_TOKEN_EXPIRY, 43200)

def create_access_token(user_id: int):
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user_id), "typ": "access", "jti": uuid.uuid4().hex, "exp": expire,}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def create_refresh_token(user_id: int):
    expire = datetime.now(timezone.utc) + timedelta(minutes=REFRESH_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user_id), "typ": "refresh", "jti": uuid.uuid4().hex, "exp": expire,}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def verify_access_token(token: str, expected_typ: str | None = None):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            return None
        if expected_typ is not None and payload.get("typ") != expected_typ:
            return None
        return user_id
    except JWTError:
        return None