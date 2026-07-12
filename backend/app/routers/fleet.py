from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..database import get_db
from ..models import Vehicle, VehicleStatus, VehicleType, Trip, TripStatus
from ..schemas import VehicleCreate, VehicleUpdate, VehicleResponse, FleetStats

router = APIRouter(prefix="/api/fleet", tags=["fleet"])


@router.get("/stats", response_model=FleetStats)
def get_fleet_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Vehicle.id)).scalar() or 0
    active = db.query(func.count(Vehicle.id)).filter(Vehicle.status == VehicleStatus.ON_TRIP).scalar() or 0
    maintenance = db.query(func.count(Vehicle.id)).filter(Vehicle.status == VehicleStatus.MAINTENANCE).scalar() or 0
    on_road = db.query(func.count(Trip.id)).filter(Trip.status == TripStatus.IN_TRANSIT).scalar() or 0
    return FleetStats(total_fleet=total, active_trucks=active, in_maintenance=maintenance, on_road_trips=on_road)


@router.get("/", response_model=list[VehicleResponse])
def list_vehicles(
    vehicle_type: str = Query(None),
    status: str = Query(None),
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    q = db.query(Vehicle)
    if vehicle_type:
        q = q.filter(Vehicle.vehicle_type == vehicle_type)
    if status:
        q = q.filter(Vehicle.status == status)
    return q.order_by(Vehicle.id).offset(skip).limit(limit).all()


@router.get("/{vehicle_id}", response_model=VehicleResponse)
def get_vehicle(vehicle_id: int, db: Session = Depends(get_db)):
    v = db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()
    if not v:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return v


@router.post("/", response_model=VehicleResponse, status_code=201)
def create_vehicle(payload: VehicleCreate, db: Session = Depends(get_db)):
    if db.query(Vehicle).filter(Vehicle.registration == payload.registration).first():
        raise HTTPException(status_code=400, detail="Registration already exists")
    v = Vehicle(**payload.model_dump())
    db.add(v)
    db.commit()
    db.refresh(v)
    return v


@router.put("/{vehicle_id}", response_model=VehicleResponse)
def update_vehicle(vehicle_id: int, payload: VehicleUpdate, db: Session = Depends(get_db)):
    v = db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()
    if not v:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    for k, val in payload.model_dump(exclude_unset=True).items():
        setattr(v, k, val)
    db.commit()
    db.refresh(v)
    return v


@router.delete("/{vehicle_id}", status_code=204)
def delete_vehicle(vehicle_id: int, db: Session = Depends(get_db)):
    v = db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()
    if not v:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    db.delete(v)
    db.commit()
