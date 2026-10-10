import os
from dotenv import load_dotenv

load_dotenv()


def _as_bool(value, default):
    if value is None or str(value).strip() == "":
        return default
    return str(value).strip().lower() not in ("0", "false", "no", "off")


def _as_int(value, default):
    try:
        if value is None or str(value).strip() == "":
            return default
        return int(str(value).strip())
    except (TypeError, ValueError):
        return default


def _as_float(value, default):
    try:
        if value is None or str(value).strip() == "":
            return default
        return float(str(value).strip())
    except (TypeError, ValueError):
        return default


class Config:
    SECRET_KEY=os.getenv('SECRET_KEY')
    ENVIRONMENT_STATE=os.getenv("ENVIRONMENT_STATE")
    ALLOWED_ORIGINS=os.getenv('ALLOWED_ORIGINS')
    
    DB_USERNAME=os.getenv('DB_USERNAME')
    DB_PASSWORD=os.getenv('DB_PASSWORD')
    DB_HOST=os.getenv('DB_HOST')
    DB_PORT=os.getenv('DB_PORT')
    DB_NAME=os.getenv('DB_NAME')
    
    HASH_ALGORITHM=os.getenv('HASH_ALGORITHM')
    REFRESH_TOKEN_EXPIRY=os.getenv('REFRESH_TOKEN_EXPIRY')
    ACCESS_TOKEN_EXPIRY=os.getenv('ACCESS_TOKEN_EXPIRY')
    ENCRYPTION_KEY=os.getenv('ENCRYPTION_KEY')
    
    CSV_DATA_URL=os.getenv('CSV_DATA_URL')

    # Single-URL alternative to the split DB_* settings. Hosts like Render /
    # Neon often inject DATABASE_URL directly (e.g. postgres://... or
    # postgresql://...?sslmode=require). When set, it wins over DB_*.
    DATABASE_URL=os.getenv('DATABASE_URL')

    # Rate limiting — override in .env while testing, e.g.
    # RATE_LIMIT_ENABLED=false, RATE_LIMIT_ANONYMOUS_DAILY=1000.
    RATE_LIMIT_ENABLED=_as_bool(os.getenv("RATE_LIMIT_ENABLED"), True)
    RATE_LIMIT_ANONYMOUS_DAILY=_as_int(os.getenv("RATE_LIMIT_ANONYMOUS_DAILY"), 15)
    RATE_LIMIT_AUTHENTICATED_DAILY=_as_int(os.getenv("RATE_LIMIT_AUTHENTICATED_DAILY"), 200)
    RATE_LIMIT_INTERVAL_SECONDS=_as_float(os.getenv("RATE_LIMIT_INTERVAL_SECONDS"), 1.0)
    RATE_LIMIT_EXCLUDED_PATHS=[
        path.strip()
        for path in (os.getenv("RATE_LIMIT_EXCLUDED_PATHS") or "/docs,/redoc,/openapi.json").split(",")
        if path.strip()
    ]