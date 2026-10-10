
from typing import Optional

from fastapi import Request
from jose import JWTError, jwt

from env_config import Config


async def get_user_id(request: Request) -> Optional[str]:
    """
    Extract and validate a JWT from the Authorization header.
    Returns the user ID when valid, otherwise None.
    """

    authorization = request.headers.get("Authorization")

    if not authorization:
        return None

    scheme, _, token = authorization.partition(" ")

    if scheme.lower() != "bearer" or not token:
        return None

    try:
        payload = jwt.decode(
            token,
            Config.SECRET_KEY,
            algorithms=["HS256"],
        )

        user_id = payload.get("sub")

        if user_id is None:
            return None

        return str(user_id)

    except JWTError:
        return None
