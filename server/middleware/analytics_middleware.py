from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware

from core.security import verify_access_token
from middleware.analytics import record_hit, record_presence


class AnalyticsMiddleware(BaseHTTPMiddleware):
    """Records one lightweight entry per request for admin analytics."""

    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        try:
            client = request.client.host if request.client else "unknown"
            user = request.cookies.get("access_token")
            admin = request.cookies.get("admin_token")
            if admin:
                identity = "admin"
            elif user:
                identity = "user"
            else:
                identity = "anon"
            record_hit(
                request.method,
                request.url.path,
                response.status_code,
                f"{identity}:{client}",
                client,
            )
            # Live presence: a cheap JWT check (no DB) stamps every
            # authenticated call, so the panel can show who is online now.
            if user and not admin:
                try:
                    sub = verify_access_token(user)
                    if sub and str(sub).isdigit():
                        record_presence(str(sub), request.url.path)
                except Exception:
                    pass
        except Exception:
            pass
        return response
