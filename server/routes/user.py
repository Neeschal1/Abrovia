from fastapi import status, APIRouter, HTTPException, Response, Request
from fastapi.responses import JSONResponse
from models.user import User as UserDB
from models.profile import UserProfile as UserProfileDB
from schemas.user import User as UserSchema
from core.database import db_dependencies
from core.security import create_access_token, verify_access_token
from core.token import get_access_token
from env_config import Config

# Browsers only send cookies cross-site (e.g. Vercel frontend talking to a
# Render backend) when SameSite=None *and* Secure are set. Local HTTP dev
# keeps the lax/insecure cookie. Detection is scheme-based (with
# ProxyHeadersMiddleware applied in main.py, Render's forwarded https is
# visible) so production works even if ENVIRONMENT_STATE is unset there;
# the env flag remains as an explicit override.
IS_PRODUCTION = (Config.ENVIRONMENT_STATE or "").lower() in ("production", "prod")


def _cookie_flags(request: Request) -> dict:
    https = (request.url.scheme or "").lower() == "https"
    cross_site = IS_PRODUCTION or https
    return {
        "secure": cross_site,
        "samesite": "none" if cross_site else "lax",
    }

userrouter = APIRouter(prefix="/user", tags=["Authentications"])

# Continue
@userrouter.post("/authenticate-user/", status_code=status.HTTP_201_CREATED)
def create_user(db: db_dependencies, userSchema: UserSchema, response: Response, request: Request):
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
            **_cookie_flags(request),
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
            response.delete_cookie(key="access_token", path="/", **_cookie_flags(request))
            return {"message": "Logged out successfully :)"}
        return {"message": "No active session found!"}

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": "Exception occurred!", },
        )
