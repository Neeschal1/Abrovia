from fastapi import status, APIRouter, HTTPException, Request, Query
from sqlalchemy import desc, func

from models.services import Service as ServiceDB
from core.database import db_dependencies
from routes.admin import _require_panel_admin

servicesrouter = APIRouter(prefix="/services", tags=["Services"])


def serialize(service):
    return {
        "id": service.id,
        "provider_name": service.provider_name,
        "address": service.address,
        "image_url": service.image_url,
        "whatsapp_url": service.whatsapp_url,
        "availability": service.availability,
        "service_tag": service.service_tag,
        "created_at": service.created_at.isoformat() if service.created_at else None,
    }


def _payload(body: dict) -> dict:
    name = ((body.get("provider_name") if isinstance(body, dict) else None) or "").strip()
    if not name:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="provider_name is required.")
    get = lambda k: (((body.get(k) if isinstance(body, dict) else None) or "").strip())
    return {
        "provider_name": name,
        "address": get("address"),
        "image_url": get("image_url"),
        "whatsapp_url": get("whatsapp_url"),
        "availability": get("availability"),
        "service_tag": get("service_tag"),
    }


@servicesrouter.get("", status_code=status.HTTP_200_OK)
def list_services(
    db: db_dependencies,
    request: Request,
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
):
    total = db.query(func.count(ServiceDB.id)).scalar() or 0
    rows = (
        db.query(ServiceDB)
        .order_by(desc(ServiceDB.id))
        .offset(offset)
        .limit(limit)
        .all()
    )
    return {"message": "Services retrieved.", "total": total, "data": [serialize(s) for s in rows]}


@servicesrouter.get("/{service_id}", status_code=status.HTTP_200_OK)
def get_service(service_id: int, db: db_dependencies, request: Request):
    service = db.query(ServiceDB).filter(ServiceDB.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found.")
    return {"message": "Service retrieved.", "data": serialize(service)}


@servicesrouter.post("", status_code=status.HTTP_201_CREATED)
def create_service(db: db_dependencies, request: Request, body: dict):
    _require_panel_admin(request, db)
    service = ServiceDB(**_payload(body))
    db.add(service)
    db.commit()
    db.refresh(service)
    return {"message": "Service added.", "data": serialize(service)}


@servicesrouter.put("/{service_id}", status_code=status.HTTP_200_OK)
def update_service(service_id: int, db: db_dependencies, request: Request, body: dict):
    _require_panel_admin(request, db)
    service = db.query(ServiceDB).filter(ServiceDB.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found.")
    for key, value in _payload(body).items():
        setattr(service, key, value)
    db.commit()
    db.refresh(service)
    return {"message": "Service updated.", "data": serialize(service)}


@servicesrouter.delete("/{service_id}", status_code=status.HTTP_200_OK)
def delete_service(service_id: int, db: db_dependencies, request: Request):
    _require_panel_admin(request, db)
    service = db.query(ServiceDB).filter(ServiceDB.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found.")
    db.delete(service)
    db.commit()
    return {"message": "Service deleted."}
