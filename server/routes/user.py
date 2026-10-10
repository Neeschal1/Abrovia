from fastapi import status, APIRouter, HTTPException, Response, Request
from fastapi.responses import JSONResponse
from datetime import datetime, timezone
from models.user import User as UserDB
from models.profile import UserProfile as UserProfileDB
from schemas.user import User as UserSchema
from core.database import db_dependencies
from core.security import create_access_token, verify_access_token
from core.token import get_access_token

# The session cookie must survive cross-site use (Vercel frontend talking to
# the Render backend), which requires SameSite=None *and* Secure — set
# unconditionally. `Secure` cookies are still accepted over plain HTTP on
# localhost (a trustworthy origin), so local dev keeps working unchanged.
# Deliberately NOT gated on ENVIRONMENT_STATE or request scheme: both proved
# unreliable (unset env vars, proxies hiding the scheme), silently breaking
# auth with a dropped cookie.
def _cookie_flags() -> dict:
    return {
        "secure": True,
        "samesite": "none",
    }

userrouter = APIRouter(prefix="/user", tags=["Authentications"])

# Continue
@userrouter.post("/authenticate-user/", status_code=status.HTTP_201_CREATED)
def create_user(db: db_dependencies, userSchema: UserSchema, response: Response):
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
            max_age=1800,
            path="/",
            **_cookie_flags(),
        )

        # Activity stamp powers the admin panel's "active users" metric.
        try:
            user.last_login = datetime.now(timezone.utc)
            db.commit()
        except Exception:
            db.rollback()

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

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": "Exception occurred!", },
        )


# Checks whether the token is available in cookie or not
@userrouter.get("/me/", status_code=status.HTTP_200_OK)
def get_current_user(request: Request):
    token = get_access_token(request)
    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail={"message": "Invalid or expired token"})
    return {
        "message": "Authenticated",
        "data": {"user_id": user_id,},
    }


# logout an existing account
@userrouter.post("/logout/")
def logout(response: Response, request: Request):
    try:
        access_token = request.cookies.get("access_token")
        if access_token:
            # Deletion needs the same path + Secure/SameSite attributes,
            # otherwise browsers keep the cross-site cookie.
            response.delete_cookie(key="access_token", path="/", **_cookie_flags())
            return {"message": "Logged out successfully :)"}
        return {"message": "No active session found!"}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": "Exception occurred!", },
        )
