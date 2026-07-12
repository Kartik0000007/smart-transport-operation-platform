from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..database import get_db
from ..models import Vehicle, Driver, Trip, FuelLog, MaintenanceLog, VehicleStatus, TripStatus, DriverStatus, MaintenanceStatus
from ..schemas import DashboardStats

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_vehicles = db.query(func.count(Vehicle.id)).scalar() or 0
    available = db.query(func.count(Vehicle.id)).filter(Vehicle.status == VehicleStatus.AVAILABLE).scalar() or 0
    on_trip = db.query(func.count(Vehicle.id)).filter(Vehicle.status == VehicleStatus.ON_TRIP).scalar() or 0
    maintenance = db.query(func.count(Vehicle.id)).filter(Vehicle.status == VehicleStatus.MAINTENANCE).scalar() or 0
    total_drivers = db.query(func.count(Driver.id)).scalar() or 0
    active_drivers = db.query(func.count(Driver.id)).filter(Driver.status == DriverStatus.ACTIVE).scalar() or 0
    active_trips = db.query(func.count(Trip.id)).filter(Trip.status == TripStatus.IN_TRANSIT).scalar() or 0
    total_fuel = db.query(func.sum(FuelLog.price_total)).scalar() or 0
    upcoming_maint = db.query(func.count(MaintenanceLog.id)).filter(
        MaintenanceLog.status.in_([MaintenanceStatus.PENDING, MaintenanceStatus.IN_PROGRESS])
    ).scalar() or 0

    util = round((on_trip / total_vehicles * 100), 1) if total_vehicles > 0 else 0

    return DashboardStats(
        total_vehicles=total_vehicles,
        available_vehicles=available,
        on_trip_vehicles=on_trip,
        maintenance_vehicles=maintenance,
        total_drivers=total_drivers,
        active_drivers=active_drivers,
        active_trips=active_trips,
        fleet_utilization=util,
        monthly_fuel_cost=round(float(total_fuel), 2),
        avg_fuel_efficiency=4.2,
        upcoming_maintenance=upcoming_maint,
    )
