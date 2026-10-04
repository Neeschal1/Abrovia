from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from middleware.cors import setup_cors
from middleware.rate_limitting import RateLimitMiddleware
from routes.universities import university

app = FastAPI()

# middlewares
setup_cors(app)
app.add_middleware(RateLimitMiddleware)

# routes integration
app.include_router(university)

@app.get("/")
async def home():
    return {"message":"hello world!"}
