from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker
from fastapi import Depends
from sqlalchemy.orm import declarative_base
from typing import Annotated
from sqlalchemy.orm import Session
from env_config import Config

def _require_db_setting(name: str, value) -> str:
    if value is None or str(value).strip() == "":
        raise RuntimeError(
            f"Missing required environment variable {name}. "
            "Set DB_USERNAME, DB_PASSWORD, DB_HOST, DB_PORT and DB_NAME "
            "on your host (e.g. the Render dashboard > Environment)."
        )
    return str(value).strip()


def _db_port() -> int:
    raw = Config.DB_PORT
    if raw is None or str(raw).strip() == "":
        return 5432
    try:
        return int(str(raw).strip())
    except (TypeError, ValueError):
        raise RuntimeError(
            f"Invalid DB_PORT={raw!r}. It must be a number (e.g. 5432)."
        )


DATABASE_URL = URL.create(
    drivername="postgresql+psycopg2",
    username=_require_db_setting("DB_USERNAME", Config.DB_USERNAME),
    password=_require_db_setting("DB_PASSWORD", Config.DB_PASSWORD),
    host=_require_db_setting("DB_HOST", Config.DB_HOST),
    port=_db_port(),
    database=_require_db_setting("DB_NAME", Config.DB_NAME),
)

# Tuned for parallel users behind a pooled PG (Neon pooler):
# pre_ping drops stale pooled conns, recycle avoids server-side timeouts,
# modest pool keeps connection count bounded under burst traffic.
# Sync engine + sync (def) endpoints => FastAPI runs DB work in its
# threadpool instead of blocking the event loop.
engine = create_engine(
    DATABASE_URL,
    pool_size=10,
    max_overflow=20,
    pool_timeout=30,
    pool_recycle=1800,
    pool_pre_ping=True,
    connect_args={"sslmode": "require", "connect_timeout": 10},
)

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
    expire_on_commit=False,
)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
db_dependencies = Annotated[Session, Depends(get_db)]