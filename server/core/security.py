import os
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from env_config import Config

def _access_token_expiry_minutes() -> int:
    raw = Config.ACCESS_TOKEN_EXPIRY
    try:
        if raw is None or str(raw).strip() == "":
            return 30
        return int(str(raw).strip())
    except (TypeError, ValueError):
        raise RuntimeError(
            f"Invalid ACCESS_TOKEN_EXPIRY={raw!r}. It must be minutes as a number (e.g. 30)."
        )


SECRET_KEY = Config.ENCRYPTION_KEY
ALGORITHM = Config.HASH_ALGORITHM
ACCESS_TOKEN_EXPIRE_MINUTES = _access_token_expiry_minutes()

def create_access_token(user_id: int):
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user_id), "exp": expire,}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def verify_access_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            return None
        return user_id
    except JWTError:
        return None