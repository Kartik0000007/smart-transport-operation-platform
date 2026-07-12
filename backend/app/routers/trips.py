from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func

from ..database import get_db
from ..models import Trip, TripStatus, Vehicle, Driver
from ..schemas import TripCreate, TripUpdate, TripResponse, TripDetailResponse

router = APIRouter(prefix="/api/trips", tags=["trips"])


@router.get("/stats")
def get_trip_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Trip.id)).scalar() or 0
    active = db.query(func.count(Trip.id)).filter(Trip.status == TripStatus.IN_TRANSIT).scalar() or 0
    completed = db.query(func.count(Trip.id)).filter(Trip.status == TripStatus.COMPLETED).scalar() or 0
    delayed = db.query(func.count(Trip.id)).filter(Trip.status == TripStatus.DELAYED).scalar() or 0
    return {"total_trips": total, "active_trips": active, "completed_trips": completed, "delayed_trips": delayed}


@router.get("/", response_model=list[TripDetailResponse])
def list_trips(
    status: str = Query(None),
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    q = db.query(Trip).options(joinedload(Trip.vehicle), joinedload(Trip.driver))
    if status:
        q = q.filter(Trip.status == status)
    trips = q.order_by(Trip.id.desc()).offset(skip).limit(limit).all()
    result = []
    for t in trips:
        result.append(TripDetailResponse(
            id=t.id,
            trip_code=t.trip_code,
            vehicle_id=t.vehicle_id,
            driver_id=t.driver_id,
            source_location=t.source_location,
            destination_location=t.destination_location,
            cargo_category=t.cargo_category,
            cargo_weight_kg=t.cargo_weight_kg,
            special_instructions=t.special_instructions,
            pickup_date=t.pickup_date,
            dropoff_date=t.dropoff_date,
            estimated_distance_km=t.estimated_distance_km,
            status=t.status.value if isinstance(t.status, TripStatus) else t.status,
            current_speed_kmh=t.current_speed_kmh,
            progress_percent=t.progress_percent,
            created_at=t.created_at,
            vehicle_name=t.vehicle.name if t.vehicle else None,
            vehicle_registration=t.vehicle.registration if t.vehicle else None,
            driver_name=f"{t.driver.first_name} {t.driver.last_name}" if t.driver else None,
        ))
    return result


@router.get("/{trip_id}", response_model=TripDetailResponse)
def get_trip(trip_id: int, db: Session = Depends(get_db)):
    t = db.query(Trip).options(joinedload(Trip.vehicle), joinedload(Trip.driver)).filter(Trip.id == trip_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Trip not found")
    return TripDetailResponse(
        id=t.id, trip_code=t.trip_code, vehicle_id=t.vehicle_id, driver_id=t.driver_id,
        source_location=t.source_location, destination_location=t.destination_location,
        cargo_category=t.cargo_category, cargo_weight_kg=t.cargo_weight_kg,
        special_instructions=t.special_instructions, pickup_date=t.pickup_date,
        dropoff_date=t.dropoff_date, estimated_distance_km=t.estimated_distance_km,
        status=t.status.value if isinstance(t.status, TripStatus) else t.status,
        current_speed_kmh=t.current_speed_kmh, progress_percent=t.progress_percent,
        created_at=t.created_at,
        vehicle_name=t.vehicle.name if t.vehicle else None,
        vehicle_registration=t.vehicle.registration if t.vehicle else None,
        driver_name=f"{t.driver.first_name} {t.driver.last_name}" if t.driver else None,
    )


@router.post("/", response_model=TripResponse, status_code=201)
def create_trip(payload: TripCreate, db: Session = Depends(get_db)):
    if db.query(Trip).filter(Trip.trip_code == payload.trip_code).first():
        raise HTTPException(status_code=400, detail="Trip code already exists")
    t = Trip(**payload.model_dump())
    db.add(t)
    db.commit()
    db.refresh(t)
    return t


@router.put("/{trip_id}", response_model=TripResponse)
def update_trip(trip_id: int, payload: TripUpdate, db: Session = Depends(get_db)):
    t = db.query(Trip).filter(Trip.id == trip_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Trip not found")
    for k, val in payload.model_dump(exclude_unset=True).items():
        setattr(t, k, val)
    db.commit()
    db.refresh(t)
    return t


@router.delete("/{trip_id}", status_code=204)
def delete_trip(trip_id: int, db: Session = Depends(get_db)):
    t = db.query(Trip).filter(Trip.id == trip_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Trip not found")
    db.delete(t)
    db.commit()
