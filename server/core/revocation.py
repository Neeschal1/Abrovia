"""Token revocation helpers. Blacklisted ids live in the database (not just
memory) so a revoked session stays dead across restarts and workers."""

from datetime import datetime, timezone

from jose import jwt, JWTError

from core.database import SessionLocal
from models.revocation import RevokedToken as RevokedTokenDB


def unverified_claims(token: str) -> dict:
    try:
        return jwt.get_unverified_claims(token or "")
    except (JWTError, Exception):
        return {}


def _to_aware(value):
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return datetime.fromtimestamp(value, tz=timezone.utc)
    if getattr(value, "tzinfo", None) is None:
        try:
            return value.replace(tzinfo=timezone.utc)
        except Exception:
            return None
    return value


def revoke_token(db, token: str, kind: str = "access") -> bool:
    """Blacklist one token by its jti. Best-effort: unknown/unparseable
    tokens simply report False instead of breaking the caller."""
    claims = unverified_claims(token)
    jti = claims.get("jti")
    if not jti:
        return False
    exp = _to_aware(claims.get("exp"))
    if exp is None:
        return False
    if db.query(RevokedTokenDB).filter(RevokedTokenDB.jti == str(jti)).first():
        return True
    db.add(RevokedTokenDB(jti=str(jti), kind=kind, expires_at=exp))
    db.commit()
    return True


def is_revoked(db, jti) -> bool:
    if not jti:
        return False
    return (
        db.query(RevokedTokenDB).filter(RevokedTokenDB.jti == str(jti)).first()
        is not None
    )


def prune_expired(db) -> int:
    now = datetime.now(timezone.utc)
    deleted = (
        db.query(RevokedTokenDB)
        .filter(RevokedTokenDB.expires_at < now)
        .delete(synchronize_session=False)
    )
    db.commit()
    return deleted


def revoke_with_fresh_session(token: str, kind: str = "access") -> bool:
    """Standalone variant (no caller session) used by middleware paths."""
    db = SessionLocal()
    try:
        ok = revoke_token(db, token, kind)
        try:
            prune_expired(db)
        except Exception:
            pass
        return ok
    except Exception:
        try:
            db.rollback()
        except Exception:
            pass
        return False
    finally:
        try:
            db.close()
        except Exception:
            pass
