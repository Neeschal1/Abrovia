from fastapi import status, APIRouter, HTTPException, Response, Request
from fastapi.responses import JSONResponse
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

@userprofile.post("/create-new-profile", status_code=status.HTTP_201_CREATED)
async def create_new_profile(db: db_dependencies, request: Request, profile_data: ProfileCreateSchema,):
    try:
        token = get_access_token(request)
        if not token:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")

        payload = int(verify_access_token(token))
        print("Payload:", payload)
        print("Payload type:", type(payload))
        if not payload or payload.get("status") is False:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.",)

        user_id = payload.get("user_id") or payload.get("sub") or payload.get("id")
        if user_id is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User ID not found in access token.",)

        user = db.query(UserDB).filter(UserDB.id == int(user_id)).first()
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User account not found.",)

        profile = (db.query(UserProfileDB).filter(UserProfileDB.user_id == user.id).first())
        if not profile:
            profile = UserProfileDB(user_id=user.id)
            db.add(profile)
            db.flush()

        def save_detail(model, profile_id, values):
            record = db.query(model).filter(model.profile_id == profile_id).first()
            if record is None:
                record = model(profile_id=profile_id, **values,)
                db.add(record)
            else:
                for key, value in values.items():
                    setattr(record, key, value)

            return record

        save_detail(BasicInfoDB, profile.id, profile_data.basic.model_dump())
        save_detail(AcademicsDB, profile.id, profile_data.academics.model_dump())
        save_detail(StudyGoalsDB, profile.id, profile_data.goals.model_dump())
        save_detail(OthersDB, profile.id, profile_data.other.model_dump())

        db.commit()
        db.refresh(profile)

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

    except Exception as e:
        db.rollback()

        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
                "message": "Failed to save profile.",
                "error": str(e),
            },
        )
