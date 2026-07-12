import uuid
from datetime import date, datetime

from sqlalchemy import Date, Enum, Float, Integer, String, DateTime, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Vehicle(Base):
    __tablename__ = "vehicles"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    registration_number: Mapped[str] = mapped_column(
        String(20), unique=True, nullable=False, index=True
    )
    make: Mapped[str] = mapped_column(String(50), nullable=False)
    model: Mapped[str] = mapped_column(String(50), nullable=False)
    year: Mapped[int] = mapped_column(Integer, nullable=False)
    type: Mapped[str] = mapped_column(
        Enum("bus", "minibus", "truck", "van", name="vehicle_type"),
        nullable=False,
    )
    capacity: Mapped[int] = mapped_column(Integer, nullable=False)
    fuel_type: Mapped[str] = mapped_column(
        Enum("diesel", "petrol", "electric", "hybrid", name="fuel_type"),
        nullable=False,
    )
    status: Mapped[str] = mapped_column(
        Enum("available", "in_service", "maintenance", "out_of_service", name="vehicle_status"),
        nullable=False,
        default="available",
    )
    current_mileage: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    last_service_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    next_service_due: Mapped[date | None] = mapped_column(Date, nullable=True)
    insurance_expiry: Mapped[date | None] = mapped_column(Date, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    # Relationships
    trips = relationship("Trip", back_populates="vehicle")
    fuel_records = relationship("FuelRecord", back_populates="vehicle")
    maintenance_records = relationship("MaintenanceRecord", back_populates="vehicle")
    gps_tracking = relationship("GPSTracking", back_populates="vehicle")
    alerts = relationship("Alert", back_populates="vehicle")
