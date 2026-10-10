from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from middleware.cors import setup_cors
from middleware.rate_limitting import RateLimitMiddleware
from routes.user import userrouter
from routes.profile import userprofile
from routes.universities import university
from core.database import Base, engine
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
app.add_middleware(RateLimitMiddleware, get_user_id=get_user_id)

# routes integration
app.include_router(university)
app.include_router(userrouter)
app.include_router(userprofile)

Base.metadata.create_all(bind=engine)
