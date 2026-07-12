from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..database import get_db
from ..models import Driver, DriverStatus
from ..schemas import DriverCreate, DriverUpdate, DriverResponse

router = APIRouter(prefix="/api/drivers", tags=["drivers"])


@router.get("/stats")
def get_driver_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Driver.id)).scalar() or 0
    active = db.query(func.count(Driver.id)).filter(Driver.status == DriverStatus.ACTIVE).scalar() or 0
    avg_safety = db.query(func.avg(Driver.safety_score)).scalar() or 0
    return {
        "total_drivers": total,
        "active_drivers": active,
        "avg_safety_score": round(float(avg_safety), 1),
    }


@router.get("/", response_model=list[DriverResponse])
def list_drivers(
    status: str = Query(None),
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    q = db.query(Driver)
    if status:
        q = q.filter(Driver.status == status)
    return q.order_by(Driver.id).offset(skip).limit(limit).all()


@router.get("/{driver_id}", response_model=DriverResponse)
def get_driver(driver_id: int, db: Session = Depends(get_db)):
    d = db.query(Driver).filter(Driver.id == driver_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Driver not found")
    return d


@router.post("/", response_model=DriverResponse, status_code=201)
def create_driver(payload: DriverCreate, db: Session = Depends(get_db)):
    if db.query(Driver).filter(Driver.license_number == payload.license_number).first():
        raise HTTPException(status_code=400, detail="License number already exists")
    d = Driver(**payload.model_dump())
    db.add(d)
    db.commit()
    db.refresh(d)
    return d


@router.put("/{driver_id}", response_model=DriverResponse)
def update_driver(driver_id: int, payload: DriverUpdate, db: Session = Depends(get_db)):
    d = db.query(Driver).filter(Driver.id == driver_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Driver not found")
    for k, val in payload.model_dump(exclude_unset=True).items():
        setattr(d, k, val)
    db.commit()
    db.refresh(d)
    return d


@router.delete("/{driver_id}", status_code=204)
def delete_driver(driver_id: int, db: Session = Depends(get_db)):
    d = db.query(Driver).filter(Driver.id == driver_id).first()
    if not d:
        raise HTTPException(status_code=404, detail="Driver not found")
    db.delete(d)
    db.commit()
