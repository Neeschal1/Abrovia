from fastapi import Request, HTTPException

def get_access_token(request: Request):
    token = request.cookies.get("access_token")

    if not token:
        raise HTTPException(
            status_code=401,
            detail={"message": "Access token missing", "status": False}
        )

    return token