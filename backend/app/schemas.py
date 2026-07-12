from datetime import datetime, date
from typing import Optional
from pydantic import BaseModel, EmailStr


# ── Auth ──────────────────────────────────────────────
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    email: str
    full_name: Optional[str] = None
    is_active: bool
    model_config = {"from_attributes": True}


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# ── Vehicle ───────────────────────────────────────────
class VehicleBase(BaseModel):
    registration: str
    name: str
    model: Optional[str] = None
    vehicle_type: str = "truck"
    capacity_kg: float = 0.0
    odometer_km: float = 0.0
    status: str = "available"
    fuel_level_percent: float = 100.0


class VehicleCreate(VehicleBase):
    pass


class VehicleUpdate(BaseModel):
    name: Optional[str] = None
    model: Optional[str] = None
    vehicle_type: Optional[str] = None
    capacity_kg: Optional[float] = None
    odometer_km: Optional[float] = None
    status: Optional[str] = None
    fuel_level_percent: Optional[float] = None


class VehicleResponse(VehicleBase):
    id: int
    created_at: datetime
    model_config = {"from_attributes": True}


# ── Driver ────────────────────────────────────────────
class DriverBase(BaseModel):
    first_name: str
    last_name: str
    license_number: str
    phone: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    safety_score: float = 100.0
    experience_years: float = 0.0
    status: str = "available"
    total_trips: int = 0
    accidents: int = 0
    efficiency_percent: float = 100.0


class DriverCreate(DriverBase):
    pass


class DriverUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    safety_score: Optional[float] = None
    experience_years: Optional[float] = None
    status: Optional[str] = None


class DriverResponse(DriverBase):
    id: int
    created_at: datetime
    model_config = {"from_attributes": True}


# ── Trip ──────────────────────────────────────────────
class TripBase(BaseModel):
    trip_code: str
    source_location: str
    destination_location: str
    cargo_category: Optional[str] = None
    cargo_weight_kg: float = 0.0
    special_instructions: Optional[str] = None
    pickup_date: Optional[date] = None
    dropoff_date: Optional[date] = None
    estimated_distance_km: float = 0.0
    status: str = "draft"


class TripCreate(TripBase):
    vehicle_id: Optional[int] = None
    driver_id: Optional[int] = None


class TripUpdate(BaseModel):
    vehicle_id: Optional[int] = None
    driver_id: Optional[int] = None
    source_location: Optional[str] = None
    destination_location: Optional[str] = None
    cargo_category: Optional[str] = None
    cargo_weight_kg: Optional[float] = None
    special_instructions: Optional[str] = None
    pickup_date: Optional[date] = None
    dropoff_date: Optional[date] = None
    estimated_distance_km: Optional[float] = None
    status: Optional[str] = None
    current_speed_kmh: Optional[float] = None
    progress_percent: Optional[float] = None


class TripResponse(TripBase):
    id: int
    vehicle_id: Optional[int] = None
    driver_id: Optional[int] = None
    current_speed_kmh: float = 0.0
    progress_percent: float = 0.0
    created_at: datetime
    model_config = {"from_attributes": True}


class TripDetailResponse(TripResponse):
    vehicle_name: Optional[str] = None
    vehicle_registration: Optional[str] = None
    driver_name: Optional[str] = None


# ── Fuel Log ──────────────────────────────────────────
class FuelLogBase(BaseModel):
    vehicle_id: int
    driver_id: Optional[int] = None
    station_name: Optional[str] = None
    quantity_litres: float
    price_total: float
    fuel_date: Optional[datetime] = None


class FuelLogCreate(FuelLogBase):
    pass


class FuelLogResponse(FuelLogBase):
    id: int
    vehicle_registration: Optional[str] = None
    driver_name: Optional[str] = None
    model_config = {"from_attributes": True}


# ── Maintenance Log ───────────────────────────────────
class MaintenanceLogBase(BaseModel):
    vehicle_id: int
    service_type: str
    workshop: Optional[str] = None
    cost: float = 0.0
    service_date: Optional[date] = None
    status: str = "pending"
    notes: Optional[str] = None


class MaintenanceLogCreate(MaintenanceLogBase):
    pass


class MaintenanceLogUpdate(BaseModel):
    service_type: Optional[str] = None
    workshop: Optional[str] = None
    cost: Optional[float] = None
    service_date: Optional[date] = None
    status: Optional[str] = None
    notes: Optional[str] = None


class MaintenanceLogResponse(MaintenanceLogBase):
    id: int
    vehicle_name: Optional[str] = None
    vehicle_model: Optional[str] = None
    created_at: datetime
    model_config = {"from_attributes": True}


# ── Dashboard Stats ───────────────────────────────────
class DashboardStats(BaseModel):
    total_vehicles: int = 0
    available_vehicles: int = 0
    on_trip_vehicles: int = 0
    maintenance_vehicles: int = 0
    total_drivers: int = 0
    active_drivers: int = 0
    active_trips: int = 0
    fleet_utilization: float = 0.0
    monthly_fuel_cost: float = 0.0
    avg_fuel_efficiency: float = 0.0
    upcoming_maintenance: int = 0


class FleetStats(BaseModel):
    total_fleet: int = 0
    active_trucks: int = 0
    in_maintenance: int = 0
    on_road_trips: int = 0


class FuelStats(BaseModel):
    monthly_fuel_cost: float = 0.0
    avg_efficiency: float = 0.0
    total_volume: float = 0.0


class MaintenanceStats(BaseModel):
    upcoming_services: int = 0
    completed_services: int = 0
    total_cost_mtd: float = 0.0
