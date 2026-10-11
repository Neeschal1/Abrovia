from fastapi import FastAPI, status, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.gzip import GZipMiddleware
from uvicorn.middleware.proxy_headers import ProxyHeadersMiddleware
import os
from middleware.cors import setup_cors
from middleware.rate_limit import RateLimitMiddleware
from routes.user import userrouter
from routes.profile import userprofile
from routes.payment import paymentrouter
from routes.saved import savedrouter
from routes.review import reviewrouter
from routes.notification import notificationrouter
from routes.universities import university
from routes.admin import adminrouter, seed_initial_admin
from routes.services import servicesrouter
from middleware.analytics_middleware import AnalyticsMiddleware
from core.database import Base, engine
from env_config import Config
from middleware.auth import get_user_id
# Imported for side effect: registers the table so create_all creates it.
from models.profiledesc import ProfileDescription  # noqa: F401
from models.revocation import RevokedToken  # noqa: F401
from models.services import Service  # noqa: F401

document, redocument, openapiurl = None, None, None
# Browsers only send cookies cross-site when SameSite=None + Secure are set,
# which is also how we detect the production (main-branch) deployment.
IS_PRODUCTION = (Config.ENVIRONMENT_STATE or "").lower() in ("production", "prod")
if Config.ENVIRONMENT_STATE == "development":
    document, redocument, openapiurl = "/docs", "/redoc", "/openapi.json"

app = FastAPI(
    docs_url=document,
    redoc_url=redocument,
    openapi_url=openapiurl
)

# middlewares
setup_cors(app)
# Compress large JSON payloads (university dataset, lists) — big win for
# response time on slow networks. No behavior change.
app.add_middleware(GZipMiddleware, minimum_size=1000)
# Rate limiting is ON for production (main-branch) deployments and OFF for
# local development. Override with RATE_LIMIT_ENABLED=false while testing.
if IS_PRODUCTION and Config.RATE_LIMIT_ENABLED:
    app.add_middleware(RateLimitMiddleware, get_user_id=get_user_id)
# Added last so it runs first: trusts Render's X-Forwarded-Proto, exposing
# the real https scheme to cookie/CORS handling behind the proxy.
app.add_middleware(ProxyHeadersMiddleware, trusted_hosts="*")
# Request analytics for the admin panel (lightweight, in-process).
app.add_middleware(AnalyticsMiddleware)
# Rejects revoked session tokens before any route runs. Added last so it
# runs first.
from middleware.blacklist import BlacklistMiddleware
app.add_middleware(BlacklistMiddleware)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    # Never leak internals (str(e)) to clients; keeps error shape uniform.
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"message": "Something went wrong. Please try again."},
    )

# routes integration
app.include_router(university)
app.include_router(userrouter)
app.include_router(userprofile)
app.include_router(paymentrouter)
app.include_router(savedrouter)
app.include_router(reviewrouter)
app.include_router(notificationrouter)
app.include_router(adminrouter)
app.include_router(servicesrouter)

os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads", "receipts"), exist_ok=True)
app.mount("/uploads", StaticFiles(directory=os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")), name="uploads")

Base.metadata.create_all(bind=engine)

# Lightweight additive migrations for columns added after initial deploy
# (create_all only creates missing tables, never alters existing ones).
from sqlalchemy import text as _sa_text
try:
    with engine.begin() as _conn:
        _conn.execute(_sa_text('ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS last_login TIMESTAMP'))
        _conn.execute(_sa_text('ALTER TABLE "Payments" ADD COLUMN IF NOT EXISTS receipt_data BYTEA'))
        _conn.execute(_sa_text('ALTER TABLE "Payments" ADD COLUMN IF NOT EXISTS receipt_mime VARCHAR(50)'))
        _conn.execute(_sa_text('ALTER TABLE "Payments" ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP'))
        _conn.execute(_sa_text('ALTER TABLE "OthersDetail" ADD COLUMN IF NOT EXISTS budget VARCHAR(20)'))
        # Legacy type fix: phonenumber was created as INTEGER, which rejects
        # real 10-digit numbers (out of int4 range) and crashed profile saves.
        _conn.execute(_sa_text('ALTER TABLE "BasicInfo" ALTER COLUMN phonenumber TYPE VARCHAR(50) USING phonenumber::text'))
except Exception:
    pass

# Seed the first panel admin (username neeschalpok04) when the table is empty.
from core.database import SessionLocal
try:
    _seed_db = SessionLocal()
    seed_initial_admin(_seed_db)
finally:
    try:
        _seed_db.close()
    except Exception:
        pass
