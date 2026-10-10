from typing import Optional

from fastapi import Request

from core.security import verify_access_token


async def get_user_id(request: Request) -> Optional[str]:
    """
    Resolve the user id from the ``access_token`` HttpOnly cookie.

    This is the single place that turns a request into a rate-limit
    identity. JWT details (secret, algorithm, expiry) live in
    ``core.security`` — nothing is duplicated here.
    """

    token = request.cookies.get("access_token")

    if not token:
        return None

    try:
        user_id = verify_access_token(token)
    except Exception:
        return None

    if not user_id:
        return None

    return str(user_id)
