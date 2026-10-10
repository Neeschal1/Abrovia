from fastapi import Request, status, HTTPException

from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token
from models.user import User as UserDB


def get_current_user_id(request: Request, db) -> int:
    token = get_access_token(request)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")

    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.")

    user = db.query(UserDB).filter(UserDB.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User account not found.")

    return user.id


def require_admin(request: Request, db: db_dependencies) -> int:
    user_id = get_current_user_id(request, db)
    user = db.query(UserDB).filter(UserDB.id == user_id).first()
    if not user or not getattr(user, "is_admin", False):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required.")
    return user.id
