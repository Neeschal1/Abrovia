from fastapi import status, APIRouter, HTTPException, Request
from sqlalchemy import desc

from models.saved import Saved as SavedDB, Note as NoteDB, University as UniversityDB
from models.user import User as UserDB
from schemas.saved import NoteCreateSchema, NoteUpdateSchema, UniversitySaveSchema
from core.database import db_dependencies
from core.security import verify_access_token
from core.token import get_access_token

savedrouter = APIRouter(prefix="/saved", tags=["Saved Items"])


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


def get_or_create_saved(db, user_id) -> SavedDB:
    saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
    if not saved:
        saved = SavedDB(saved_id=user_id)
        db.add(saved)
        db.flush()
    return saved


def serialize_note(note):
    return {
        "id": note.id,
        "heading": note.heading,
        "description": note.description,
        "color": note.color,
        "created_at": note.created_at.isoformat() if note.created_at else None,
        "updated_at": note.updated_at.isoformat() if note.updated_at else None,
    }


def serialize_university(row):
    return {
        "id": row.id,
        "university_id": row.university_id,
        "name": row.name,
        "country": row.country,
        "city": row.city,
        "image": row.image,
        "tuition": row.tuition,
        "payload": row.payload,
        "created_at": row.created_at.isoformat() if row.created_at else None,
    }


@savedrouter.post("/notes", status_code=status.HTTP_201_CREATED)
async def create_note(db: db_dependencies, request: Request, body: NoteCreateSchema):
    try:
        user_id = _current_user_id(request, db)
        saved = get_or_create_saved(db, user_id)
        note = NoteDB(
            noteid=saved.id,
            heading=body.heading or "",
            description=body.description or "",
            color=body.color,
        )
        db.add(note)
        db.commit()
        db.refresh(note)
        return {"message": "Note saved.", "data": serialize_note(note)}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to save note.",
            "error": str(e),
        })


@savedrouter.get("/notes", status_code=status.HTTP_200_OK)
async def list_notes(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
        if not saved:
            return {"message": "Notes retrieved.", "data": []}
        rows = (
            db.query(NoteDB)
            .filter(NoteDB.noteid == saved.id)
            .order_by(desc(NoteDB.id))
            .all()
        )
        return {"message": "Notes retrieved.", "data": [serialize_note(n) for n in rows]}

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load notes.",
            "error": str(e),
        })


@savedrouter.put("/notes/{note_id}", status_code=status.HTTP_200_OK)
async def update_note(note_id: int, db: db_dependencies, request: Request, body: NoteUpdateSchema):
    try:
        user_id = _current_user_id(request, db)
        saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
        note = None
        if saved:
            note = (
                db.query(NoteDB)
                .filter(NoteDB.id == note_id, NoteDB.noteid == saved.id)
                .first()
            )
        if not note:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Note not found.")

        if body.heading is not None:
            note.heading = body.heading
        if body.description is not None:
            note.description = body.description
        if body.color is not None:
            note.color = body.color
        db.commit()
        db.refresh(note)
        return {"message": "Note updated.", "data": serialize_note(note)}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to update note.",
            "error": str(e),
        })


@savedrouter.delete("/notes/{note_id}", status_code=status.HTTP_200_OK)
async def delete_note(note_id: int, db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
        note = None
        if saved:
            note = (
                db.query(NoteDB)
                .filter(NoteDB.id == note_id, NoteDB.noteid == saved.id)
                .first()
            )
        if not note:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Note not found.")

        db.delete(note)
        db.commit()
        return {"message": "Note deleted."}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to delete note.",
            "error": str(e),
        })


@savedrouter.post("/universities", status_code=status.HTTP_201_CREATED)
async def save_university(db: db_dependencies, request: Request, body: UniversitySaveSchema):
    try:
        user_id = _current_user_id(request, db)
        saved = get_or_create_saved(db, user_id)
        existing = (
            db.query(UniversityDB)
            .filter(UniversityDB.uni_id == saved.id, UniversityDB.university_id == body.university_id)
            .first()
        )
        if existing:
            return {"message": "University already saved.", "data": serialize_university(existing)}

        row = UniversityDB(
            uni_id=saved.id,
            university_id=body.university_id or "",
            name=body.name or "",
            country=body.country or "",
            city=body.city or "",
            image=body.image,
            tuition=body.tuition,
            payload=body.payload,
        )
        db.add(row)
        db.commit()
        db.refresh(row)
        return {"message": "University saved.", "data": serialize_university(row)}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to save university.",
            "error": str(e),
        })


@savedrouter.get("/universities", status_code=status.HTTP_200_OK)
async def list_universities(db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
        if not saved:
            return {"message": "Saved universities retrieved.", "data": []}
        rows = (
            db.query(UniversityDB)
            .filter(UniversityDB.uni_id == saved.id)
            .order_by(desc(UniversityDB.id))
            .all()
        )
        return {"message": "Saved universities retrieved.", "data": [serialize_university(r) for r in rows]}

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to load saved universities.",
            "error": str(e),
        })


@savedrouter.delete("/universities/{row_id}", status_code=status.HTTP_200_OK)
async def delete_university(row_id: int, db: db_dependencies, request: Request):
    try:
        user_id = _current_user_id(request, db)
        saved = db.query(SavedDB).filter(SavedDB.saved_id == user_id).first()
        row = None
        if saved:
            row = (
                db.query(UniversityDB)
                .filter(UniversityDB.id == row_id, UniversityDB.uni_id == saved.id)
                .first()
            )
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Saved university not found.")

        db.delete(row)
        db.commit()
        return {"message": "University removed from saved."}

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail={
            "message": "Failed to remove university.",
            "error": str(e),
        })
