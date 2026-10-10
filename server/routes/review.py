from fastapi import status, APIRouter, HTTPException, Request
from sqlalchemy import desc

from models.review import Review as ReviewDB
from models.profile import UserProfile as UserProfileDB, UsersBasicInfo as BasicInfoDB
from models.user import User as UserDB
from schemas.review import ReviewCreateSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

reviewrouter = APIRouter(prefix="/reviews", tags=["Reviews"])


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


def serialize(review, author=None):
    return {
        "id": review.id,
        "stars": review.stars,
        "description": review.description,
        "author": author,
        "created_at": review.created_at.isoformat() if review.created_at else None,
    }


def author_name(db, profile_id):
    basic = (
        db.query(BasicInfoDB)
        .filter(BasicInfoDB.profile_id == profile_id)
        .first()
    )
    if basic and basic.fullname:
        return basic.fullname
    return "Abrovia Student"


def profile_with_basic(db, user_id):
    profile = (
        db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
    )
    if not profile:
        return None, None
    basic = (
        db.query(BasicInfoDB).filter(BasicInfoDB.profile_id == profile.id).first()
    )
    if not basic or not (basic.fullname or "").strip() or not (basic.email or "").strip():
        return None, None
    return profile, basic


@reviewrouter.post("", status_code=status.HTTP_201_CREATED)
async def create_review(db: db_dependencies, request: Request, body: ReviewCreateSchema):
    try:
        user_id = _current_user_id(request, db)
        profile, _ = profile_with_basic(db, user_id)
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Complete your basic profile info before submitting a review.",
            )

        existing = (
            db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
        )
        if existing:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="You have already submitted a review.")

        review = ReviewDB(
            userid=profile.id,
            stars=body.stars,
            description=body.description or "",
        )
        db.add(review)
        db.commit()
        db.refresh(review)
        return {"message": "Review submitted. Thank you!", "data": serialize(review)}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to submit review.",
            "error": str(e),
        })


@reviewrouter.get("/mine", status_code=status.HTTP_200_OK)
async def my_review(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        profile = (
            db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
        )
        review = None
        if profile:
            review = (
                db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
            )
        if not review:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No review submitted yet.")
        return {"message": "Review retrieved.", "data": serialize(review)}

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load review.",
            "error": str(e),
        })


@reviewrouter.get("/recent", status_code=status.HTTP_200_OK)
async def recent_reviews(db: db_dependencies, request: Request, limit: int = 10):
    try:
        rows = (
            db.query(ReviewDB)
            .order_by(desc(ReviewDB.id))
            .limit(max(1, min(limit, 50)))
            .all()
        )
        return {
            "message": "Reviews retrieved.",
            "data": [serialize(r, author=author_name(db, r.userid)) for r in rows],
        }

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load reviews.",
            "error": str(e),
        })


@reviewrouter.delete("/mine", status_code=status.HTTP_200_OK)
async def delete_review(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        profile = (
            db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first()
        )
        review = None
        if profile:
            review = (
                db.query(ReviewDB).filter(ReviewDB.userid == profile.id).first()
            )
        if not review:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No review to delete.")

        db.delete(review)
        db.commit()
        return {"message": "Review deleted."}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to delete review.",
            "error": str(e),
        })
