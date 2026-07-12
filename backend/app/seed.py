"""Seed the database with a default admin user and sample fleet data."""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import uuid
from datetime import date, datetime, timedelta, timezone

from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.database import SessionLocal, engine, Base
from app.models import (
    User, Driver, Vehicle, Route, RouteStop, Trip,
    FuelRecord, MaintenanceRecord, Alert,
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def seed(db: Session) -> None:
    # ── Admin user ──
    admin = db.query(User).filter(User.email == "admin@transitops.com").first()
    if not admin:
        admin = User(
            name="System Admin",
            email="admin@transitops.com",
            hashed_password=hash_password("admin123"),
            role="admin",
            phone="+254700000000",
            is_active=True,
        )
        db.add(admin)
        db.flush()
        print("[+] Admin user created  — admin@transitops.com / admin123")

    # ── Dispatcher user ──
    dispatcher = db.query(User).filter(User.email == "dispatch@transitops.com").first()
    if not dispatcher:
        dispatcher = User(
            name="Main Dispatcher",
            email="dispatch@transitops.com",
            hashed_password=hash_password("dispatch123"),
            role="dispatcher",
            phone="+254700000001",
            is_active=True,
        )
        db.add(dispatcher)
        db.flush()
        print("[+] Dispatcher user created — dispatch@transitops.com / dispatch123")

    # ── Maintenance user ──
    maint_user = db.query(User).filter(User.email == "maint@transitops.com").first()
    if not maint_user:
        maint_user = User(
            name="Maintenance Lead",
            email="maint@transitops.com",
            hashed_password=hash_password("maint123"),
            role="maintenance",
            phone="+254700000002",
            is_active=True,
        )
        db.add(maint_user)
        db.flush()
        print("[+] Maintenance user created — maint@transitops.com / maint123")

    # ── Driver users + profiles ──
    drivers_data = [
        {
            "user": {"name": "James Mwangi", "email": "james@transitops.com", "phone": "+254710000001"},
            "license": "DL-2026-001", "expiry": date(2028, 6, 30), "experience": 8,
        },
        {
            "user": {"name": "Amina Osman", "email": "amina@transitops.com", "phone": "+254710000002"},
            "license": "DL-2026-002", "expiry": date(2027, 12, 31), "experience": 5,
        },
        {
            "user": {"name": "Peter Njoroge", "email": "peter@transitops.com", "phone": "+254710000003"},
            "license": "DL-2026-003", "expiry": date(2029, 3, 15), "experience": 12,
        },
    ]

    driver_profiles = []
    for d in drivers_data:
        existing_user = db.query(User).filter(User.email == d["user"]["email"]).first()
        if not existing_user:
            user = User(
                name=d["user"]["name"],
                email=d["user"]["email"],
                hashed_password=hash_password("driver123"),
                role="driver",
                phone=d["user"]["phone"],
                is_active=True,
            )
            db.add(user)
            db.flush()
        else:
            user = existing_user

        profile = db.query(Driver).filter(Driver.user_id == user.id).first()
        if not profile:
            profile = Driver(
                user_id=user.id,
                license_number=d["license"],
                license_expiry=d["expiry"],
                experience_years=d["experience"],
                status="available",
                rating=5.0,
                total_trips=0,
            )
            db.add(profile)
            db.flush()
            driver_profiles.append(profile)
            print(f"[+] Driver profile created — {d['user']['name']}")

    # ── Vehicles ──
    vehicles_data = [
        {"reg": "KBA-100A", "make": "Toyota", "model": "Coaster", "year": 2023, "type": "bus", "capacity": 52, "fuel": "diesel", "mileage": 45200},
        {"reg": "KBB-200B", "make": "Hyundai", "model": "County", "year": 2024, "type": "minibus", "capacity": 30, "fuel": "diesel", "mileage": 12800},
        {"reg": "KBC-300C", "make": "Nissan", "model": "NV350", "year": 2022, "type": "van", "capacity": 14, "fuel": "petrol", "mileage": 67300},
        {"reg": "KBD-400D", "make": "Isuzu", "model": "NQR", "year": 2021, "type": "truck", "capacity": 40, "fuel": "diesel", "mileage": 98500},
        {"reg": "KBE-500E", "make": "BYD", "model": "eBus-12", "year": 2025, "type": "bus", "capacity": 45, "fuel": "electric", "mileage": 5200},
    ]

    vehicles = []
    for v in vehicles_data:
        existing = db.query(Vehicle).filter(Vehicle.registration_number == v["reg"]).first()
        if not existing:
            veh = Vehicle(
                registration_number=v["reg"],
                make=v["make"],
                model=v["model"],
                year=v["year"],
                type=v["type"],
                capacity=v["capacity"],
                fuel_type=v["fuel"],
                status="available",
                current_mileage=v["mileage"],
                last_service_date=date(2026, 6, 1),
                next_service_due=date(2026, 9, 1),
                insurance_expiry=date(2027, 1, 31),
            )
            db.add(veh)
            db.flush()
            vehicles.append(veh)
            print(f"[+] Vehicle created — {v['reg']}")
        else:
            vehicles.append(existing)

    # ── Routes ──
    routes_data = [
        {
            "name": "Nairobi — Mombasa Highway",
            "code": "RT-001",
            "origin": "Nairobi",
            "destination": "Mombasa",
            "distance": 485.0,
            "duration": 360,
            "stops": [
                ("Nairobi Terminus", 0, -1.2921, 36.8219, 0),
                ("Athi River", 1, -1.4557, 36.9783, 40),
                ("Machakos Junction", 2, -1.5177, 37.2634, 90),
                ("Emali", 3, -1.9536, 37.4528, 150),
                ("Mtito Andei", 4, -2.6833, 37.9833, 260),
                ("Mombasa Terminus", 5, -4.0435, 39.6682, 360),
            ],
        },
        {
            "name": "Nairobi — Kisumu Express",
            "code": "RT-002",
            "origin": "Nairobi",
            "destination": "Kisumu",
            "distance": 340.0,
            "duration": 300,
            "stops": [
                ("Nairobi Terminus", 0, -1.2921, 36.8219, 0),
                ("Nakuru", 1, -0.3031, 36.0800, 160),
                ("Kericho", 2, -0.3676, 35.2831, 220),
                ("Kisumu Terminus", 3, -0.1022, 34.7617, 300),
            ],
        },
        {
            "name": "Mombasa — Malindi Coastal",
            "code": "RT-003",
            "origin": "Mombasa",
            "destination": "Malindi",
            "distance": 120.0,
            "duration": 120,
            "stops": [
                ("Mombasa Terminus", 0, -4.0435, 39.6682, 0),
                ("Kilifi", 1, -3.6333, 39.8500, 60),
                ("Malindi Terminus", 2, -3.2174, 40.1169, 120),
            ],
        },
    ]

    routes = []
    for r in routes_data:
        existing = db.query(Route).filter(Route.code == r["code"]).first()
        if not existing:
            route = Route(
                name=r["name"],
                code=r["code"],
                origin=r["origin"],
                destination=r["destination"],
                distance_km=r["distance"],
                estimated_duration_minutes=r["duration"],
                status="active",
            )
            db.add(route)
            db.flush()
            for s in r["stops"]:
                stop = RouteStop(
                    route_id=route.id,
                    name=s[0],
                    sequence_order=s[1],
                    latitude=s[2],
                    longitude=s[3],
                    estimated_minutes_from_start=s[4],
                )
                db.add(stop)
            routes.append(route)
            print(f"[+] Route created — {r['code']}")
        else:
            routes.append(existing)

    # ── Sample Trips ──
    now = datetime.now(timezone.utc)
    trips_data = [
        {
            "number": "TRP-20260712-001",
            "route_idx": 0, "vehicle_idx": 0, "driver_idx": 0,
            "sched_dep": now + timedelta(hours=2),
            "sched_arr": now + timedelta(hours=8),
            "status": "scheduled",
            "pax": None,
        },
        {
            "number": "TRP-20260712-002",
            "route_idx": 1, "vehicle_idx": 1, "driver_idx": 1,
            "sched_dep": now - timedelta(hours=3),
            "sched_arr": now + timedelta(hours=2),
            "actual_dep": now - timedelta(hours=2, minutes=45),
            "status": "in_progress",
            "pax": 24,
        },
        {
            "number": "TRP-20260712-003",
            "route_idx": 2, "vehicle_idx": 2, "driver_idx": 2,
            "sched_dep": now - timedelta(days=1, hours=5),
            "sched_arr": now - timedelta(days=1, hours=3),
            "actual_dep": now - timedelta(days=1, hours=4, minutes=50),
            "actual_arr": now - timedelta(days=1, hours=2, minutes=40),
            "status": "completed",
            "pax": 12,
        },
    ]

    trips = []
    for t in trips_data:
        existing = db.query(Trip).filter(Trip.trip_number == t["number"]).first()
        if not existing:
            trip = Trip(
                trip_number=t["number"],
                route_id=routes[t["route_idx"]].id,
                vehicle_id=vehicles[t["vehicle_idx"]].id,
                driver_id=driver_profiles[t["driver_idx"]].id,
                scheduled_departure=t["sched_dep"],
                scheduled_arrival=t["sched_arr"],
                actual_departure=t.get("actual_dep"),
                actual_arrival=t.get("actual_arr"),
                status=t["status"],
                passenger_count=t["pax"],
            )
            db.add(trip)
            db.flush()
            trips.append(trip)
            print(f"[+] Trip created — {t['number']}")
        else:
            trips.append(existing)

    # ── Fuel Records ──
    if not db.query(FuelRecord).first():
        fr1 = FuelRecord(
            vehicle_id=vehicles[0].id,
            trip_id=trips[0].id,
            recorded_by=admin.id,
            fuel_amount_liters=85.0,
            fuel_cost=12750.0,
            odometer_reading=45200.0,
            fuel_station="Kenol Mombasa Road",
            recorded_at=now - timedelta(hours=1),
        )
        fr2 = FuelRecord(
            vehicle_id=vehicles[1].id,
            trip_id=trips[1].id,
            recorded_by=dispatcher.id,
            fuel_amount_liters=52.0,
            fuel_cost=7800.0,
            odometer_reading=12800.0,
            fuel_station="Rubis Nakuru",
            recorded_at=now - timedelta(days=1),
        )
        db.add_all([fr1, fr2])
        db.flush()
        print("[+] Fuel records created")

    # ── Maintenance Records ──
    if not db.query(MaintenanceRecord).first():
        mr1 = MaintenanceRecord(
            vehicle_id=vehicles[0].id,
            performed_by=maint_user.id,
            maintenance_type="routine",
            description="50,000 km service — oil change, filter replacement, brake inspection",
            cost=18500.0,
            parts_replaced='["oil_filter", "air_filter", "brake_pads_front"]',
            odometer_reading=45000.0,
            service_date=date(2026, 6, 1),
            next_service_date=date(2026, 9, 1),
            status="completed",
        )
        mr2 = MaintenanceRecord(
            vehicle_id=vehicles[3].id,
            performed_by=maint_user.id,
            maintenance_type="repair",
            description="Alternator replacement",
            cost=32000.0,
            parts_replaced='["alternator"]',
            odometer_reading=98000.0,
            service_date=date(2026, 7, 5),
            next_service_date=None,
            status="completed",
        )
        db.add_all([mr1, mr2])
        db.flush()
        print("[+] Maintenance records created")

    # ── Alerts ──
    if not db.query(Alert).first():
        a1 = Alert(
            vehicle_id=vehicles[3].id,
            driver_id=driver_profiles[2].id,
            trip_id=trips[2].id,
            alert_type="maintenance_due",
            severity="medium",
            message="Vehicle Isuzu NQR (KBD-400D) is due for 100,000 km service.",
            is_resolved=False,
        )
        a2 = Alert(
            vehicle_id=vehicles[4].id,
            alert_type="insurance_expiry",
            severity="low",
            message="Insurance for BYD eBus-12 (KBE-500E) expires on 2027-01-31.",
            is_resolved=False,
        )
        a3 = Alert(
            driver_id=driver_profiles[0].id,
            alert_type="license_expiry",
            severity="high",
            message="Driver license DL-2026-001 for James Mwangi expires on 2028-06-30.",
            is_resolved=True,
            resolved_by=admin.id,
            resolved_at=now - timedelta(days=5),
        )
        db.add_all([a1, a2, a3])
        db.flush()
        print("[+] Alerts created")

    db.commit()
    print("\n[OK] Seed complete.")


def main() -> None:
    print("Creating tables if they don't exist ...")
    Base.metadata.create_all(bind=engine)
    print("Seeding data ...")
    db = SessionLocal()
    try:
        seed(db)
    finally:
        db.close()


if __name__ == "__main__":
    main()
