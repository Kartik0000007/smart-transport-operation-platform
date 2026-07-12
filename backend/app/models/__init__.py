from app.models.user import User
from app.models.driver import Driver
from app.models.vehicle import Vehicle
from app.models.route import Route, RouteStop
from app.models.trip import Trip
from app.models.fuel_record import FuelRecord
from app.models.maintenance import MaintenanceRecord
from app.models.alert import Alert
from app.models.gps_tracking import GPSTracking

__all__ = [
    "User",
    "Driver",
    "Vehicle",
    "Route",
    "RouteStop",
    "Trip",
    "FuelRecord",
    "MaintenanceRecord",
    "Alert",
    "GPSTracking",
]
