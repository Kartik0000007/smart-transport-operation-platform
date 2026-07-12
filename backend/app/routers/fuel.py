from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func

from ..database import get_db
from ..models import FuelLog, Vehicle, Driver
from ..schemas import FuelLogCreate, FuelLogResponse, FuelStats

router = APIRouter(prefix="/api/fuel", tags=["fuel"])


@router.get("/stats", response_model=FuelStats)
def get_fuel_stats(db: Session = Depends(get_db)):
    total_cost = db.query(func.sum(FuelLog.price_total)).scalar() or 0
    total_qty = db.query(func.sum(FuelLog.quantity_litres)).scalar() or 0
    return FuelStats(
        monthly_fuel_cost=round(float(total_cost), 2),
        avg_efficiency=4.2,
        total_volume=round(float(total_qty), 1),
    )


@router.get("/", response_model=list[FuelLogResponse])
def list_fuel_logs(
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    logs = (
        db.query(FuelLog)
        .options(joinedload(FuelLog.vehicle), joinedload(FuelLog.driver))
        .order_by(FuelLog.id.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    result = []
    for fl in logs:
        result.append(FuelLogResponse(
            id=fl.id,
            vehicle_id=fl.vehicle_id,
            driver_id=fl.driver_id,
            station_name=fl.station_name,
            quantity_litres=fl.quantity_litres,
            price_total=fl.price_total,
            fuel_date=fl.fuel_date,
            vehicle_registration=fl.vehicle.registration if fl.vehicle else None,
            driver_name=f"{fl.driver.first_name} {fl.driver.last_name}" if fl.driver else None,
        ))
    return result


@router.post("/", response_model=FuelLogResponse, status_code=201)
def create_fuel_log(payload: FuelLogCreate, db: Session = Depends(get_db)):
    fl = FuelLog(**payload.model_dump())
    db.add(fl)
    db.commit()
    db.refresh(fl)
    return fl


@router.delete("/{log_id}", status_code=204)
def delete_fuel_log(log_id: int, db: Session = Depends(get_db)):
    fl = db.query(FuelLog).filter(FuelLog.id == log_id).first()
    if not fl:
        raise HTTPException(status_code=404, detail="Fuel log not found")
    db.delete(fl)
    db.commit()
