"""Initial schema — all 10 tables

Revision ID: 001_initial
Revises:
Create Date: 2026-07-12
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision: str = "001_initial"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # --- ENUMS ---
    user_role = postgresql.ENUM("admin", "dispatcher", "driver", "maintenance", name="user_role", create_type=False)
    driver_status = postgresql.ENUM("available", "on_trip", "off_duty", "suspended", name="driver_status", create_type=False)
    vehicle_type = postgresql.ENUM("bus", "minibus", "truck", "van", name="vehicle_type", create_type=False)
    fuel_type_enum = postgresql.ENUM("diesel", "petrol", "electric", "hybrid", name="fuel_type", create_type=False)
    vehicle_status = postgresql.ENUM("available", "in_service", "maintenance", "out_of_service", name="vehicle_status", create_type=False)
    route_status = postgresql.ENUM("active", "inactive", name="route_status", create_type=False)
    trip_status = postgresql.ENUM("scheduled", "in_progress", "completed", "cancelled", "delayed", name="trip_status", create_type=False)
    maintenance_type = postgresql.ENUM("routine", "repair", "emergency", "inspection", name="maintenance_type", create_type=False)
    maintenance_status = postgresql.ENUM("scheduled", "in_progress", "completed", name="maintenance_status", create_type=False)
    alert_type = postgresql.ENUM("speeding", "breakdown", "late_departure", "fuel_low", "maintenance_due", "license_expiry", "insurance_expiry", name="alert_type", create_type=False)
    alert_severity = postgresql.ENUM("low", "medium", "high", "critical", name="alert_severity", create_type=False)

    for e in [user_role, driver_status, vehicle_type, fuel_type_enum, vehicle_status, route_status, trip_status, maintenance_type, maintenance_status, alert_type, alert_severity]:
        e.create(op.get_bind(), checkfirst=True)

    # --- users ---
    op.create_table(
        "users",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("email", sa.String(150), unique=True, nullable=False, index=True),
        sa.Column("hashed_password", sa.String, nullable=False),
        sa.Column("role", user_role, nullable=False, server_default="dispatcher"),
        sa.Column("phone", sa.String(20), nullable=True),
        sa.Column("is_active", sa.Boolean, nullable=False, server_default=sa.text("true")),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- drivers ---
    op.create_table(
        "drivers",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False),
        sa.Column("license_number", sa.String(50), unique=True, nullable=False, index=True),
        sa.Column("license_expiry", sa.Date, nullable=False),
        sa.Column("experience_years", sa.Integer, nullable=False, server_default=sa.text("0")),
        sa.Column("status", driver_status, nullable=False, server_default="available"),
        sa.Column("rating", sa.Float, nullable=False, server_default=sa.text("5.0")),
        sa.Column("total_trips", sa.Integer, nullable=False, server_default=sa.text("0")),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- vehicles ---
    op.create_table(
        "vehicles",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("registration_number", sa.String(20), unique=True, nullable=False, index=True),
        sa.Column("make", sa.String(50), nullable=False),
        sa.Column("model", sa.String(50), nullable=False),
        sa.Column("year", sa.Integer, nullable=False),
        sa.Column("type", vehicle_type, nullable=False),
        sa.Column("capacity", sa.Integer, nullable=False),
        sa.Column("fuel_type", fuel_type_enum, nullable=False),
        sa.Column("status", vehicle_status, nullable=False, server_default="available"),
        sa.Column("current_mileage", sa.Float, nullable=False, server_default=sa.text("0.0")),
        sa.Column("last_service_date", sa.Date, nullable=True),
        sa.Column("next_service_due", sa.Date, nullable=True),
        sa.Column("insurance_expiry", sa.Date, nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- routes ---
    op.create_table(
        "routes",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("code", sa.String(20), unique=True, nullable=False, index=True),
        sa.Column("description", sa.Text, nullable=True),
        sa.Column("origin", sa.String(150), nullable=False),
        sa.Column("destination", sa.String(150), nullable=False),
        sa.Column("distance_km", sa.Float, nullable=False),
        sa.Column("estimated_duration_minutes", sa.Integer, nullable=False),
        sa.Column("status", route_status, nullable=False, server_default="active"),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- route_stops ---
    op.create_table(
        "route_stops",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("route_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("routes.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("sequence_order", sa.Integer, nullable=False),
        sa.Column("latitude", sa.Float, nullable=True),
        sa.Column("longitude", sa.Float, nullable=True),
        sa.Column("estimated_minutes_from_start", sa.Integer, nullable=True),
    )

    # --- trips ---
    op.create_table(
        "trips",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("trip_number", sa.String(20), unique=True, nullable=False, index=True),
        sa.Column("route_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("routes.id", ondelete="SET NULL"), nullable=True),
        sa.Column("vehicle_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("vehicles.id", ondelete="SET NULL"), nullable=True),
        sa.Column("driver_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("drivers.id", ondelete="SET NULL"), nullable=True),
        sa.Column("scheduled_departure", sa.DateTime(timezone=True), nullable=False),
        sa.Column("scheduled_arrival", sa.DateTime(timezone=True), nullable=False),
        sa.Column("actual_departure", sa.DateTime(timezone=True), nullable=True),
        sa.Column("actual_arrival", sa.DateTime(timezone=True), nullable=True),
        sa.Column("status", trip_status, nullable=False, server_default="scheduled"),
        sa.Column("passenger_count", sa.Integer, nullable=True),
        sa.Column("notes", sa.Text, nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- fuel_records ---
    op.create_table(
        "fuel_records",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("vehicle_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("vehicles.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("trip_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("trips.id", ondelete="SET NULL"), nullable=True),
        sa.Column("recorded_by", postgresql.UUID(as_uuid=True), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=False),
        sa.Column("fuel_amount_liters", sa.Float, nullable=False),
        sa.Column("fuel_cost", sa.Float, nullable=False),
        sa.Column("odometer_reading", sa.Float, nullable=False),
        sa.Column("fuel_station", sa.String(100), nullable=True),
        sa.Column("recorded_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- maintenance_records ---
    op.create_table(
        "maintenance_records",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("vehicle_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("vehicles.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("performed_by", postgresql.UUID(as_uuid=True), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("maintenance_type", maintenance_type, nullable=False),
        sa.Column("description", sa.Text, nullable=False),
        sa.Column("cost", sa.Float, nullable=True),
        sa.Column("parts_replaced", sa.Text, nullable=True),
        sa.Column("odometer_reading", sa.Float, nullable=True),
        sa.Column("service_date", sa.Date, nullable=False),
        sa.Column("next_service_date", sa.Date, nullable=True),
        sa.Column("status", maintenance_status, nullable=False, server_default="scheduled"),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- alerts ---
    op.create_table(
        "alerts",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("vehicle_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("vehicles.id", ondelete="SET NULL"), nullable=True, index=True),
        sa.Column("driver_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("drivers.id", ondelete="SET NULL"), nullable=True, index=True),
        sa.Column("trip_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("trips.id", ondelete="SET NULL"), nullable=True),
        sa.Column("alert_type", alert_type, nullable=False),
        sa.Column("severity", alert_severity, nullable=False),
        sa.Column("message", sa.Text, nullable=False),
        sa.Column("is_resolved", sa.Boolean, nullable=False, server_default=sa.text("false")),
        sa.Column("resolved_by", postgresql.UUID(as_uuid=True), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("resolved_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )

    # --- gps_tracking ---
    op.create_table(
        "gps_tracking",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("vehicle_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("vehicles.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("trip_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("trips.id", ondelete="SET NULL"), nullable=True),
        sa.Column("latitude", sa.Float, nullable=False),
        sa.Column("longitude", sa.Float, nullable=False),
        sa.Column("speed_kmh", sa.Float, nullable=True),
        sa.Column("heading", sa.Float, nullable=True),
        sa.Column("recorded_at", sa.DateTime(timezone=True), nullable=False, index=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("gps_tracking")
    op.drop_table("alerts")
    op.drop_table("maintenance_records")
    op.drop_table("fuel_records")
    op.drop_table("trips")
    op.drop_table("route_stops")
    op.drop_table("routes")
    op.drop_table("vehicles")
    op.drop_table("drivers")
    op.drop_table("users")

    for name in [
        "alert_severity", "alert_type", "maintenance_status", "maintenance_type",
        "trip_status", "route_status", "vehicle_status", "fuel_type",
        "vehicle_type", "driver_status", "user_role",
    ]:
        op.execute(f"DROP TYPE IF EXISTS {name}")
