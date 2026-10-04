from collections import defaultdict
from typing import Dict
from fastapi import Request, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
import time


class RateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app, dispatch=None):
        super().__init__(app, dispatch)
        self.rate_limit_records: Dict[str, float] = defaultdict(float)

    async def logging(self, message: str):
        print("Log:", message)

    async def dispatch(self, request: Request, call_next):
        # ignore documentation routes
        path = request.url.path
        excluded_path = {"/docs", "/redoc", "/openapi.json"}
        if path in excluded_path:
            return await call_next(request)
        
        client_ip = request.client.host
        current_time = time.time()

        # Rate limit
        if current_time - self.rate_limit_records[client_ip] <= 2:
            return JSONResponse(status_code=status.HTTP_429_TOO_MANY_REQUESTS, content={"message": "Rate limit exceeded!"},)

        self.rate_limit_records[client_ip] = current_time
        path = request.url.path
        await self.logging(f"Request to {path}")

        # Process request
        start_time = time.time()
        response = await call_next(request)
        process_time = time.time() - start_time

        # Add processing time header
        response.headers["X-Process-Time"] = str(process_time)
        await self.logging(f"Response for {path} took {process_time:.4f} seconds")

        return response
