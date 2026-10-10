from fastapi import status, APIRouter, HTTPException, Request, Query
from sqlalchemy import desc, and_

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
    # Single user lookup (was two: _current_user_id + re-query).
    token = get_access_token(request)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")
    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.")
    user = db.query(UserDB).filter(UserDB.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User account not found.")
    if not getattr(user, "is_admin", False):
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
def my_notifications(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=50, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
):
    try:
        user_id = _current_user_id(request, db)
        rows = (
            db.query(NotificationDB)
            .order_by(desc(NotificationDB.id))
            .offset(offset)
            .limit(limit)
            .all()
        )
        if not rows:
            return {"message": "Notifications retrieved.", "data": []}
        ids = [n.id for n in rows]
        read_ids = {
            r.notification_id
            for r in db.query(ReadDB.notification_id)
            .filter(ReadDB.user_id == user_id, ReadDB.notification_id.in_(ids))
            .all()
        }
        return {
            "message": "Notifications retrieved.",
            "data": [serialize(n, n.id in read_ids) for n in rows],
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load notifications.",
        })


@notificationrouter.get("/unread-count", status_code=status.HTTP_200_OK)
def unread_count(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        # Single COUNT with LEFT JOIN instead of two full-table counts.
        unread = (
            db.query(NotificationDB)
            .outerjoin(
                ReadDB,
                and_(
                    ReadDB.notification_id == NotificationDB.id,
                    ReadDB.user_id == user_id,
                ),
            )
            .filter(ReadDB.id.is_(None))
            .count()
        )
        return {"unread": max(0, unread)}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load unread count.",
        })


@notificationrouter.put("/{notification_id}/read", status_code=status.HTTP_200_OK)
def mark_read(notification_id: int, db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        exists = (
            db.query(NotificationDB.id).filter(NotificationDB.id == notification_id).first()
        )
        if not exists:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found.")

        already = (
            db.query(ReadDB)
            .filter(ReadDB.notification_id == notification_id, ReadDB.user_id == user_id)
            .first()
        )
        if not already:
            db.add(ReadDB(notification_id=notification_id, user_id=user_id))
            db.commit()
        return {"message": "Marked as read."}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to mark notification.",
        })


@notificationrouter.post("", status_code=status.HTTP_201_CREATED)
def create_notification(db: db_dependencies, request: Request, body: NotificationCreateSchema):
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

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to post notification.",
        })


@notificationrouter.delete("/{notification_id}", status_code=status.HTTP_200_OK)
def delete_notification(notification_id: int, db: db_dependencies, request: Request):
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

    except Exception:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to delete notification.",
        })
