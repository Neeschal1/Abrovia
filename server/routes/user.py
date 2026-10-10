from fastapi import status, APIRouter, HTTPException, Response, Request
from fastapi.responses import JSONResponse
from models.user import User as UserDB
from models.profile import UserProfile as UserProfileDB
from schemas.user import User as UserSchema
from core.database import db_dependencies
from core.security import create_access_token, verify_access_token
from core.token import get_access_token

userrouter = APIRouter(prefix="/user", tags=["Authentications"])

# Continue
@userrouter.post("/authenticate-user/", status_code=status.HTTP_201_CREATED)
async def create_user(db: db_dependencies, userSchema: UserSchema, response: Response):
    try:
        existing_user = (db.query(UserDB).filter(UserDB.email == userSchema.email).first())
        if existing_user:
            user = existing_user
            message = "Login successful :)"
            access_token = create_access_token(user.id)
            response.status_code = status.HTTP_200_OK
            
        else:
            user = UserDB(fullname=userSchema.fullname, email=userSchema.email)
            db.add(user)
            db.flush()
            profile = UserProfileDB(user_id=user.id)
            db.add(profile)
            message = "User signed up successfully :)"
            access_token = create_access_token(user.id)
            db.commit()
            db.refresh(user)

        response.set_cookie(
            key="access_token",
            value=access_token,
            httponly=True,
            secure=False,  # set True for production in both http and https
            samesite="lax",
            max_age=1800,
        )

        return {
            "message": message,
            "data": {
                "id": user.id,
                "fullname": user.fullname,
                "email": user.email,
            },
            "token": access_token
        }

    except HTTPException:
        raise

    except Exception as e:
        db.rollback()
        return HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": "Exception occurred!", "detail": str(e)},
        )


# Checks whether the token is available in cookie or not
@userrouter.get("/me/", status_code=status.HTTP_200_OK)
async def get_current_user(request: Request):
    token = get_access_token(request)
    payload = verify_access_token(token)
    if payload["status"] == False:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"message": payload["message"]},
        )
    return {
        "message": "Authenticated",
        "data": payload,
    }


# logout an existing account
@userrouter.post("/logout/")
async def logout(response: Response, request: Request):
    try:
        access_token = request.cookies.get("access_token")
        if access_token:
            response.delete_cookie(key="access_token", path="/")
            return {"message": "Logged out successfully :)"}
        return {"message": "No active session found!"}

    except HTTPException:
        raise

    except Exception as e:
        return HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": "Exception occurred!", "detail": str(e)},
        )
