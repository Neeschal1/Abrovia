from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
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
from core.database import Base, engine
from core.migrations import ensure_schema
from env_config import Config
from middleware.auth import get_user_id

document, redocument, openapiurl = None, None, None
if Config.ENVIRONMENT_STATE == "development":
    document, redocument, openapiurl = "/docs", "/redoc", "/openapi.json"

app = FastAPI(
    docs_url=document,
    redoc_url=redocument,
    openapi_url=openapiurl
)

# middlewares
setup_cors(app)
# app.add_middleware(RateLimitMiddleware, get_user_id=get_user_id)

# routes integration
app.include_router(university)
app.include_router(userrouter)
app.include_router(userprofile)
app.include_router(paymentrouter)
app.include_router(savedrouter)
app.include_router(reviewrouter)
app.include_router(notificationrouter)

os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads", "receipts"), exist_ok=True)
app.mount("/uploads", StaticFiles(directory=os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")), name="uploads")

Base.metadata.create_all(bind=engine)
ensure_schema(engine, Base)
