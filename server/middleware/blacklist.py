from fastapi import Request, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

from core.database import SessionLocal
from core.revocation import is_revoked, unverified_claims


class BlacklistMiddleware(BaseHTTPMiddleware):
    """Rejects revoked session tokens before they reach any route.

    Only inspects requests that actually present an access credential
    (Bearer header, else the access_token cookie); everything else passes
    through untouched. Tokens without a jti (issued before blacklisting
    existed) are grandfathered and expire naturally.
    """

    async def dispatch(self, request: Request, call_next):
        token = None
        auth = request.headers.get("authorization", "")
        if auth.lower().startswith("bearer "):
            token = auth[7:].strip() or None
        if not token:
            token = request.cookies.get("access_token")
        if token:
            try:
                claims = unverified_claims(token)
                jti = claims.get("jti")
                if jti:
                    db = SessionLocal()
                    try:
                        if is_revoked(db, jti):
                            return JSONResponse(
                                status_code=status.HTTP_401_UNAUTHORIZED,
                                content={"message": "Session revoked. Please sign in again."},
                            )
                    finally:
                        try:
                            db.close()
                        except Exception:
                            pass
            except Exception:
                pass
        return await call_next(request)
