from fastapi import status, APIRouter, HTTPException, Request
from sqlalchemy import desc

from models.notification import Notification as NotificationDB, NotificationRead as ReadDB
from models.user import User as UserDB
from schemas.notification import NotificationCreateSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

notificationrouter = APIRouter(prefix="/notifications", tags=["Notifications"])


def _current_user_id(request: Request, db) -> int:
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


def _require_admin(request: Request, db) -> int:
    user_id = _current_user_id(request, db)
    user = db.query(UserDB).filter(UserDB.id == user_id).first()
    if not user or not getattr(user, "is_admin", False):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required.")
    return user.id


def serialize(notification, read):
    return {
        "id": notification.id,
        "title": notification.title,
        "message": notification.message,
        "link": notification.link,
        "audience": notification.audience,
        "read": bool(read),
        "created_at": notification.created_at.isoformat() if notification.created_at else None,
    }


@notificationrouter.get("/mine", status_code=status.HTTP_200_OK)
async def my_notifications(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        rows = (
            db.query(NotificationDB)
            .order_by(desc(NotificationDB.id))
            .limit(50)
            .all()
        )
        read_ids = {
            r.notification_id
            for r in db.query(ReadDB).filter(ReadDB.user_id == user_id).all()
        }
        return {
            "message": "Notifications retrieved.",
            "data": [serialize(n, n.id in read_ids) for n in rows],
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load notifications.",
            "error": str(e),
        })


@notificationrouter.get("/unread-count", status_code=status.HTTP_200_OK)
async def unread_count(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        total = db.query(NotificationDB).count()
        read = db.query(ReadDB).filter(ReadDB.user_id == user_id).count()
        return {"unread": max(0, total - read)}

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load unread count.",
            "error": str(e),
        })


@notificationrouter.put("/{notification_id}/read", status_code=status.HTTP_200_OK)
async def mark_read(notification_id: int, db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        notification = (
            db.query(NotificationDB).filter(NotificationDB.id == notification_id).first()
        )
        if not notification:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found.")

        existing = (
            db.query(ReadDB)
            .filter(ReadDB.notification_id == notification_id, ReadDB.user_id == user_id)
            .first()
        )
        if not existing:
            db.add(ReadDB(notification_id=notification_id, user_id=user_id))
            db.commit()
        return {"message": "Marked as read."}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to mark notification.",
            "error": str(e),
        })


@notificationrouter.post("", status_code=status.HTTP_201_CREATED)
async def create_notification(db: db_dependencies, request: Request, body: NotificationCreateSchema):
    try:
        _require_admin(request, db)
        notification = NotificationDB(
            title=body.title,
            message=body.message or "",
            link=body.link,
            audience=body.audience or "all",
        )
        db.add(notification)
        db.commit()
        db.refresh(notification)
        return {"message": "Notification posted.", "data": serialize(notification, False)}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to post notification.",
            "error": str(e),
        })


@notificationrouter.delete("/{notification_id}", status_code=status.HTTP_200_OK)
async def delete_notification(notification_id: int, db: db_dependencies, request: Request):
    try:
        _require_admin(request, db)
        notification = (
            db.query(NotificationDB).filter(NotificationDB.id == notification_id).first()
        )
        if not notification:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found.")

        db.query(ReadDB).filter(ReadDB.notification_id == notification_id).delete()
        db.delete(notification)
        db.commit()
        return {"message": "Notification deleted."}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to delete notification.",
            "error": str(e),
        })
