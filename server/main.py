from fastapi import FastAPI

from middleware.cors import setup_cors
from middleware.rate_limitting import RateLimitMiddleware
from middleware.auth import get_user_id

from routes.user import userrouter
from routes.universities import university
from routes.profile import userprofile

from core.database import Base, engine
from env_config import Config

document = None
redocument = None
openapiurl = None

if Config.ENVIRONMENT_STATE == "development":
    document = "/docs"
    redocument = "/redoc"
    openapiurl = "/openapi.json"


app = FastAPI(
    docs_url=document,
    redoc_url=redocument,
    openapi_url=openapiurl,
)


# Middleware setup
setup_cors(app)

app.add_middleware(
    RateLimitMiddleware,
    get_user_id=get_user_id,
)


# Routes integration
app.include_router(university)
app.include_router(userprofile)
app.include_router(userrouter)


# Database setup
Base.metadata.create_all(bind=engine)
