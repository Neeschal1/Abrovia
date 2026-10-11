from fastapi import status, APIRouter, HTTPException, Request
from models.profile import (
    UserProfile as UserProfileDB,
    UsersBasicInfo as BasicInfoDB,
    UserAcademics as AcademicsDB,
    UserStudyGoals as StudyGoalsDB,
    UserOthers as OthersDB,
)
from models.user import User as UserDB
from schemas.profile import ProfileCreateSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

userprofile = APIRouter(prefix="/profile", tags=["Profile Details"])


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


def save_detail(db, model, profile_id, values):
    record = db.query(model).filter(model.profile_id == profile_id).first()
    if record is None:
        record = model(profile_id=profile_id, **values,)
        db.add(record)
    else:
        for key, value in values.items():
            setattr(record, key, value)

    return record


def upsert_profile(db, user_id, profile_data: ProfileCreateSchema):
    profile = (db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first())
    if not profile:
        profile = UserProfileDB(user_id=user_id)
        db.add(profile)
        db.flush()

    save_detail(db, BasicInfoDB, profile.id, profile_data.basic.model_dump())
    save_detail(db, AcademicsDB, profile.id, profile_data.academics.model_dump())
    save_detail(db, StudyGoalsDB, profile.id, profile_data.goals.model_dump())
    save_detail(db, OthersDB, profile.id, profile_data.other.model_dump())

    db.commit()
    db.refresh(profile)
    refresh_profile_description(db, profile.id)
    return profile


def refresh_profile_description(db, profile_id: int):
    """(Re)build the templated description row + refresh its cached vector."""
    from models.profiledesc import ProfileDescription as ProfileDescriptionDB
    from core.matching import build_profile_description, invalidate_profile, profile_vector

    def one(model):
        record = db.query(model).filter(model.profile_id == profile_id).first()
        if not record:
            return {}
        return {column.name: getattr(record, column.name) for column in record.__table__.columns}

    text = build_profile_description(
        one(AcademicsDB), one(StudyGoalsDB), one(OthersDB)
    )
    row = db.query(ProfileDescriptionDB).filter(ProfileDescriptionDB.profile_id == profile_id).first()
    if row is None:
        row = ProfileDescriptionDB(profile_id=profile_id, profile_description=text)
        db.add(row)
    else:
        row.profile_description = text
    db.commit()
    invalidate_profile(profile_id)
    profile_vector(profile_id, text)
    return text


def serialize_profile(db, profile):
    def one(model):
        record = db.query(model).filter(model.profile_id == profile.id).first()
        if not record:
            return None
        return {
            column.name: getattr(record, column.name)
            for column in record.__table__.columns
            if column.name not in ("id", "profile_id", "createdat")
        }

    return {
        "profile_id": profile.id,
        "user_id": profile.user_id,
        "basic": one(BasicInfoDB),
        "academics": one(AcademicsDB),
        "goals": one(StudyGoalsDB),
        "other": one(OthersDB),
    }


@userprofile.post("/create-new-profile", status_code=status.HTTP_201_CREATED)
def create_new_profile(db: db_dependencies, request: Request, profile_data: ProfileCreateSchema,):
    try:
        user_id = get_current_user_id(request, db)
        user = db.query(UserDB).filter(UserDB.id == user_id).first()
        profile = upsert_profile(db, user_id, profile_data)

        return {
            "message": "Profile saved successfully!",
            "data": {
                "profile_id": profile.id,
                "user_id": user.id,
                "fullname": user.fullname,
                "email": user.email,
            },
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()

        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
                "message": "Failed to save profile.",
                
            },
        )


@userprofile.get("/my-profile", status_code=status.HTTP_200_OK)
def get_my_profile(db: db_dependencies, request: Request):
    try:
        user_id = get_current_user_id(request, db)
        profile = (db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first())
        if not profile:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found. Create one first.")

        return {
            "message": "Profile retrieved successfully!",
            "data": serialize_profile(db, profile),
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
                "message": "Failed to retrieve profile.",
                
            },
        )


@userprofile.put("/update-profile", status_code=status.HTTP_200_OK)
def update_profile(db: db_dependencies, request: Request, profile_data: ProfileCreateSchema,):
    try:
        user_id = get_current_user_id(request, db)
        profile = upsert_profile(db, user_id, profile_data)

        return {
            "message": "Profile updated successfully!",
            "data": serialize_profile(db, profile),
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()

        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
                "message": "Failed to update profile.",
                
            },
        )


@userprofile.delete("/delete-profile", status_code=status.HTTP_200_OK)
def delete_profile(db: db_dependencies, request: Request):
    try:
        user_id = get_current_user_id(request, db)
        profile = (db.query(UserProfileDB).filter(UserProfileDB.user_id == user_id).first())
        if not profile:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found. Nothing to delete.")

        for model in (BasicInfoDB, AcademicsDB, StudyGoalsDB, OthersDB):
            db.query(model).filter(model.profile_id == profile.id).delete()
        from models.profiledesc import ProfileDescription as ProfileDescriptionDB
        from core.matching import invalidate_profile
        db.query(ProfileDescriptionDB).filter(ProfileDescriptionDB.profile_id == profile.id).delete()
        invalidate_profile(profile.id)
        db.delete(profile)
        db.commit()

        return {"message": "Profile deleted successfully!"}

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()

        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
                "message": "Failed to delete profile.",
                
            },
        )
