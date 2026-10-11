from fastapi.middleware.cors import CORSMiddleware
from env_config import Config

def setup_cors(app):
    raw_origins = Config.ALLOWED_ORIGINS
    if raw_origins:
        origins = [
            origin.strip()
            for origin in raw_origins.split(",")
            if origin.strip()
        ]
    else:
        origins = [
            "http://localhost:5173",
            "http://localhost:3000",
            "http://127.0.0.1:5173",
            "http://localhost:5174",
            "http://127.0.0.1:5174",
            "https://abrovia-brown.vercel.app",
            "https://abrovia-dofy.vercel.app",
        ]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_origin_regex=r"https://.*\.vercel\.app|http://localhost:\d+|http://127\.0\.0\.1:\d+",
        allow_credentials=True,
        allow_methods=["*"],
        # Explicit (not "*"): browsers reject wildcard allow-headers on
        # credentialed requests, which would break preflights carrying the
        # Authorization bearer header used for auth.
        allow_headers=["Authorization", "Content-Type", "Accept", "Origin", "X-Requested-With"],
    )