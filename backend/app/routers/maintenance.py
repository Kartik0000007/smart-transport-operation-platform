from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func

from ..database import get_db
from ..models import MaintenanceLog, MaintenanceStatus, Vehicle
from ..schemas import MaintenanceLogCreate, MaintenanceLogUpdate, MaintenanceLogResponse, MaintenanceStats

router = APIRouter(prefix="/api/maintenance", tags=["maintenance"])


@router.get("/stats", response_model=MaintenanceStats)
def get_maintenance_stats(db: Session = Depends(get_db)):
    upcoming = db.query(func.count(MaintenanceLog.id)).filter(
        MaintenanceLog.status.in_([MaintenanceStatus.PENDING, MaintenanceStatus.IN_PROGRESS])
    ).scalar() or 0
    completed = db.query(func.count(MaintenanceLog.id)).filter(
        MaintenanceLog.status == MaintenanceStatus.COMPLETED
    ).scalar() or 0
    total_cost = db.query(func.sum(MaintenanceLog.cost)).scalar() or 0
    return MaintenanceStats(
        upcoming_services=upcoming,
        completed_services=completed,
        total_cost_mtd=round(float(total_cost), 2),
    )


@router.get("/", response_model=list[MaintenanceLogResponse])
def list_maintenance_logs(
    status: str = Query(None),
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    q = db.query(MaintenanceLog).options(joinedload(MaintenanceLog.vehicle))
    if status:
        q = q.filter(MaintenanceLog.status == status)
    logs = q.order_by(MaintenanceLog.id.desc()).offset(skip).limit(limit).all()
    result = []
    for ml in logs:
        result.append(MaintenanceLogResponse(
            id=ml.id,
            vehicle_id=ml.vehicle_id,
            service_type=ml.service_type,
            workshop=ml.workshop,
            cost=ml.cost,
            service_date=ml.service_date,
            status=ml.status.value if isinstance(ml.status, MaintenanceStatus) else ml.status,
            notes=ml.notes,
            vehicle_name=ml.vehicle.name if ml.vehicle else None,
            vehicle_model=ml.vehicle.model if ml.vehicle else None,
            created_at=ml.created_at,
        ))
    return result


@router.get("/{log_id}", response_model=MaintenanceLogResponse)
def get_maintenance_log(log_id: int, db: Session = Depends(get_db)):
    ml = db.query(MaintenanceLog).options(joinedload(MaintenanceLog.vehicle)).filter(MaintenanceLog.id == log_id).first()
    if not ml:
        raise HTTPException(status_code=404, detail="Maintenance log not found")
    return MaintenanceLogResponse(
        id=ml.id, vehicle_id=ml.vehicle_id, service_type=ml.service_type,
        workshop=ml.workshop, cost=ml.cost, service_date=ml.service_date,
        status=ml.status.value if isinstance(ml.status, MaintenanceStatus) else ml.status,
        notes=ml.notes, vehicle_name=ml.vehicle.name if ml.vehicle else None,
        vehicle_model=ml.vehicle.model if ml.vehicle else None, created_at=ml.created_at,
    )


@router.post("/", response_model=MaintenanceLogResponse, status_code=201)
def create_maintenance_log(payload: MaintenanceLogCreate, db: Session = Depends(get_db)):
    ml = MaintenanceLog(**payload.model_dump())
    db.add(ml)
    db.commit()
    db.refresh(ml)
    return MaintenanceLogResponse(
        id=ml.id, vehicle_id=ml.vehicle_id, service_type=ml.service_type,
        workshop=ml.workshop, cost=ml.cost, service_date=ml.service_date,
        status=ml.status.value if isinstance(ml.status, MaintenanceStatus) else ml.status,
        notes=ml.notes, created_at=ml.created_at,
    )


@router.put("/{log_id}", response_model=MaintenanceLogResponse)
def update_maintenance_log(log_id: int, payload: MaintenanceLogUpdate, db: Session = Depends(get_db)):
    ml = db.query(MaintenanceLog).filter(MaintenanceLog.id == log_id).first()
    if not ml:
        raise HTTPException(status_code=404, detail="Maintenance log not found")
    for k, val in payload.model_dump(exclude_unset=True).items():
        setattr(ml, k, val)
    db.commit()
    db.refresh(ml)
    return MaintenanceLogResponse(
        id=ml.id, vehicle_id=ml.vehicle_id, service_type=ml.service_type,
        workshop=ml.workshop, cost=ml.cost, service_date=ml.service_date,
        status=ml.status.value if isinstance(ml.status, MaintenanceStatus) else ml.status,
        notes=ml.notes, created_at=ml.created_at,
    )


@router.delete("/{log_id}", status_code=204)
def delete_maintenance_log(log_id: int, db: Session = Depends(get_db)):
    ml = db.query(MaintenanceLog).filter(MaintenanceLog.id == log_id).first()
    if not ml:
        raise HTTPException(status_code=404, detail="Maintenance log not found")
    db.delete(ml)
    db.commit()
