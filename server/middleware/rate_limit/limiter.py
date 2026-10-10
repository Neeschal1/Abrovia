from collections import defaultdict
from typing import Dict, Optional, Callable
from fastapi import Request, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
import time

from env_config import Config


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Sliding-window + daily-quota rate limiter.

    Identity resolution is injected via ``get_user_id`` and owned by
    ``middleware.auth`` — this module never touches tokens, cookies or
    headers itself. Pass ``None`` to treat every request as anonymous.

    Limits come from ``Config`` (env-overridable). Set
    ``RATE_LIMIT_ENABLED=false`` to bypass limiting while testing.
    """

    def __init__(self, app, dispatch=None, get_user_id: Optional[Callable] = None):
        super().__init__(app, dispatch)
        self.get_user_id = get_user_id
        self.enabled = Config.RATE_LIMIT_ENABLED
        self.anonymous_daily_limit = Config.RATE_LIMIT_ANONYMOUS_DAILY
        self.authenticated_daily_limit = Config.RATE_LIMIT_AUTHENTICATED_DAILY
        self.request_interval = Config.RATE_LIMIT_INTERVAL_SECONDS
        self.excluded_path = set(Config.RATE_LIMIT_EXCLUDED_PATHS)
        self.rate_limit_records: Dict[str, dict] = defaultdict(lambda: {
                "last_request": 0.0,
                "daily_count": 0,
                "day": "",
            }
        )

    async def logging(self, message: str):
        print("Log:", message)

    async def dispatch(self, request: Request, call_next):
        path = request.url.path
        if not self.enabled or path in self.excluded_path:
            return await call_next(request)

        user_id = None
        if self.get_user_id:
            user_id = await self.get_user_id(request)

        if user_id:
            identifier = f"user:{user_id}"
            daily_limit = self.authenticated_daily_limit
            user_type = "authenticated"

        else:
            # Behind Render/proxies request.client is the proxy IP, so prefer
            # X-Forwarded-For (first entry = original client) to avoid lumping
            # all anonymous traffic into one shared bucket.
            forwarded = request.headers.get("x-forwarded-for")
            client_ip = forwarded.split(",")[0].strip() if forwarded else (request.client.host if request.client else "unknown")
            identifier = f"ip:{client_ip}"
            daily_limit = self.anonymous_daily_limit
            user_type = "anonymous"

        current_time = time.time()
        current_day = time.strftime("%Y-%m-%d", time.localtime(current_time))
        record = self.rate_limit_records[identifier]

        if record["day"] != current_day:
            record["day"] = current_day
            record["daily_count"] = 0

        time_since_last_request = (current_time - record["last_request"])
        if time_since_last_request < self.request_interval:
            retry_after = max(1, int(self.request_interval - time_since_last_request) + 1)
            await self.logging(f"{identifier} exceeded " f"1 request/second")
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={
                    "message": "Too many requests.",
                    "detail": (
                        "Please wait before "
                        "making another request."
                    ),
                    "retry_after": retry_after,
                },
                headers={
                    "Retry-After": str(retry_after),
                    "X-RateLimit-Limit": str(daily_limit),
                    "X-RateLimit-Remaining": str(
                        max(
                            0,
                            daily_limit
                            - record["daily_count"],
                        )
                    ),
                },
            )

        if record["daily_count"] >= daily_limit:
            await self.logging(f"{identifier} exceeded daily limit " f"({record['daily_count']}/{daily_limit})")

            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS, content={
                    "message": "Daily rate limit exceeded.",
                    "limit": daily_limit,
                    "used": record["daily_count"],
                    "remaining": 0,
                    "user_type": user_type,
                },
                headers={
                    "Retry-After": str(24 * 60 * 60),
                    "X-RateLimit-Limit": str(daily_limit),
                    "X-RateLimit-Remaining": "0",
                },
            )


        record["daily_count"] += 1
        record["last_request"] = current_time

        await self.logging(f"{user_type} request | " f"{identifier} | " f"{record['daily_count']}/{daily_limit} | " f"{path}")

        start_time = time.time()
        response = await call_next(request)
        process_time = time.time() - start_time

        response.headers["X-Process-Time"] = (f"{process_time:.4f}")
        response.headers["X-RateLimit-Limit"] = str(daily_limit)
        response.headers["X-RateLimit-Remaining"] = str(max(0, daily_limit - record["daily_count"]))
        response.headers["X-RateLimit-Type"] = (user_type)

        await self.logging(f"Response for {path} " f"took {process_time:.4f}s")

        return response
