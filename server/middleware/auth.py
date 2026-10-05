from fastapi import Request
from core.security import verify_access_token

async def get_user_id(request: Request):
    token = request.cookies.get("access_token")
    if not token:
        return None
    return verify_access_token(token)
