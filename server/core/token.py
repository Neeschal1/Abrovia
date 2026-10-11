from fastapi import Request, HTTPException

def get_access_token(request: Request):
    # Bearer header first: cross-site cookies are blocked outright by some
    # browsers (Safari ITP, Brave), which used to bounce freshly logged-in
    # users back to the landing page. The HttpOnly cookie stays as fallback
    # for browsers that do accept third-party cookies.
    auth = request.headers.get("authorization", "")
    if auth.lower().startswith("bearer "):
        token = auth[7:].strip()
        if token:
            return token

    token = request.cookies.get("access_token")

    if not token:
        raise HTTPException(
            status_code=401,
            detail={"message": "Access token missing", "status": False}
        )

    return token
