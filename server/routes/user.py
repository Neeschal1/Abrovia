from fastapi import status, APIRouter, HTTPException, Response, Request
from fastapi.responses import JSONResponse
from models.user import User as UserDB
from schemas.user import User as UserSchema
from core.database import db_dependencies
from core.security import create_access_token, verify_access_token
from core.token import get_access_token

userrouter = APIRouter(prefix="/user", tags=["Authentications"])

# Sign up a fresh account
@userrouter.post('/register-new-user/', status_code=status.HTTP_201_CREATED)
async def create_user(db: db_dependencies, userSchema: UserSchema, response: Response):
    try:
        existing_email = db.query(UserDB).filter(UserDB.email == userSchema.email).first()
        if existing_email:
            return HTTPException(status_code=status.HTTP_409_CONFLICT, content={"message": "Email already exists."})
        
        new_user = UserDB(
            fullname = userSchema.fullname,
            email = userSchema.email
        )
        
        db.add(new_user)
        db.flush()
        access_token = create_access_token(new_user.id)
        db.commit()
        db.refresh(new_user)
        
        response.set_cookie(
            key="access_token",
            value=access_token,
            httponly=True, 
            secure=False, # for production in both http and https
            samesite="lax",
            max_age=1800
        )
        
        return {
            "message": "User added successfully :)",
            "data": {
                "id": new_user.id,
                "fullname": new_user.fullname,
                "email": new_user.email,
            },
        }
        
    except HTTPException:
        raise
        
    except Exception as e:
        db.rollback()
        return HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={"message": "Exception occurred!", "detail": str(e)})
    

# Log in an existing account
@userrouter.post('/sign-in/', status_code=status.HTTP_200_OK)
async def account_login(db: db_dependencies, userSchema: UserSchema, response: Response):
    try:
        existing_user = db.query(UserDB).filter(userSchema.email == UserDB.email).first()
        if not existing_user:
            return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"message": "Email not found!"})
        
        access_token = create_access_token(existing_user.id)
        
        response.set_cookie(
            key="access_token",
            value=access_token,
            httponly=True, 
            secure=False, # for production in both http and https
            samesite="lax",
            max_age=1800
        )
        
        return {
            "message": "Login Successful :)",
            "user": {
                "fullName": existing_user.fullname,
                "email": existing_user.email,
            },
        }
        
    except HTTPException:
        raise
    
    except Exception as e:
            db.rollback()
            return HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={"message": "Exception occurred!", "detail": str(e)})
        
        
# Checks whether the token is available in cookie or not
@userrouter.get("/me/", status_code=status.HTTP_200_OK)
async def get_current_user(request: Request):
    token = get_access_token(request)
    user_id = verify_access_token(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail={"message": "Invalid or expired token"})
    return {"message": "Authenticated", "data": {"user_id": user_id,}}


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
            return HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={"message": "Exception occurred!", "detail": str(e)})