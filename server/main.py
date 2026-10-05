from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from middleware.cors import setup_cors
from middleware.rate_limitting import RateLimitMiddleware
from routes.universities import university
from env_config import Config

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
app.add_middleware(RateLimitMiddleware)

# routes integration
app.include_router(university)

@app.get("/")
async def home():
    return {"message":"hello world!"}
