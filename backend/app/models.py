import enum
from datetime import datetime, date
from sqlalchemy import (
    Column, Integer, String, Float, Boolean, DateTime, Date,
    Enum, ForeignKey, Text,
)
from sqlalchemy.orm import relationship
from .database import Base


class VehicleStatus(str, enum.Enum):
    AVAILABLE = "available"
    ON_TRIP = "on_trip"
    MAINTENANCE = "maintenance"


class VehicleType(str, enum.Enum):
    TRUCK = "truck"
    VAN = "van"
    SEDAN = "sedan"
    BUS = "bus"


class TripStatus(str, enum.Enum):
    DRAFT = "draft"
    LOADED = "loaded"
    IN_TRANSIT = "in_transit"
    DELAYED = "delayed"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class DriverStatus(str, enum.Enum):
    ACTIVE = "active"
    AVAILABLE = "available"
    OFF_DUTY = "off_duty"
    ON_LEAVE = "on_leave"


class MaintenanceStatus(str, enum.Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class FuelStation(Base):
    __tablename__ = "fuel_stations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    address = Column(String(300))
    fuel_price_per_litre = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)


class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    registration = Column(String(20), unique=True, nullable=False, index=True)
    name = Column(String(100), nullable=False)
    model = Column(String(100))
    vehicle_type = Column(Enum(VehicleType), default=VehicleType.TRUCK)
    capacity_kg = Column(Float, default=0.0)
    odometer_km = Column(Float, default=0.0)
    status = Column(Enum(VehicleStatus), default=VehicleStatus.AVAILABLE)
    fuel_level_percent = Column(Float, default=100.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    trips = relationship("Trip", back_populates="vehicle")
    fuel_logs = relationship("FuelLog", back_populates="vehicle")
    maintenance_logs = relationship("MaintenanceLog", back_populates="vehicle")


class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    license_number = Column(String(30), unique=True, nullable=False)
    phone = Column(String(20))
    email = Column(String(100))
    role = Column(String(50))
    safety_score = Column(Float, default=100.0)
    experience_years = Column(Float, default=0.0)
    status = Column(Enum(DriverStatus), default=DriverStatus.AVAILABLE)
    total_trips = Column(Integer, default=0)
    accidents = Column(Integer, default=0)
    efficiency_percent = Column(Float, default=100.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    trips = relationship("Trip", back_populates="driver")
    fuel_logs = relationship("FuelLog", back_populates="driver")


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    trip_code = Column(String(20), unique=True, nullable=False, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=True)
    driver_id = Column(Integer, ForeignKey("drivers.id"), nullable=True)
    source_location = Column(String(200), nullable=False)
    destination_location = Column(String(200), nullable=False)
    cargo_category = Column(String(100))
    cargo_weight_kg = Column(Float, default=0.0)
    special_instructions = Column(Text)
    pickup_date = Column(Date)
    dropoff_date = Column(Date)
    estimated_distance_km = Column(Float, default=0.0)
    status = Column(Enum(TripStatus), default=TripStatus.DRAFT)
    current_speed_kmh = Column(Float, default=0.0)
    progress_percent = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    vehicle = relationship("Vehicle", back_populates="trips")
    driver = relationship("Driver", back_populates="trips")


class FuelLog(Base):
    __tablename__ = "fuel_logs"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    driver_id = Column(Integer, ForeignKey("drivers.id"), nullable=True)
    station_name = Column(String(200))
    quantity_litres = Column(Float, nullable=False)
    price_total = Column(Float, nullable=False)
    fuel_date = Column(DateTime, default=datetime.utcnow)

    vehicle = relationship("Vehicle", back_populates="fuel_logs")
    driver = relationship("Driver", back_populates="fuel_logs")


class MaintenanceLog(Base):
    __tablename__ = "maintenance_logs"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    service_type = Column(String(100), nullable=False)
    workshop = Column(String(200))
    cost = Column(Float, default=0.0)
    service_date = Column(Date)
    status = Column(Enum(MaintenanceStatus), default=MaintenanceStatus.PENDING)
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    vehicle = relationship("Vehicle", back_populates="maintenance_logs")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(100), unique=True, nullable=False, index=True)
    full_name = Column(String(100))
    hashed_password = Column(String(200), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
