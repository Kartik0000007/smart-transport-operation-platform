<<<<<<< HEAD
<<<<<<< HEAD
"""Seed the transitops database with sample data."""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from datetime import datetime, date, timedelta
from app.database import SessionLocal, engine, Base
from app.models import Vehicle, Driver, Trip, FuelLog, MaintenanceLog, FuelStation, VehicleType, VehicleStatus, TripStatus, DriverStatus, MaintenanceStatus


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    if db.query(Vehicle).count() > 0:
        print("Database already seeded. Skipping.")
        db.close()
        return

    print("Seeding vehicles...")
    vehicles = [
        Vehicle(registration="TX-990-21", name="Freightliner Cascadia", model="Cascadia 126", vehicle_type=VehicleType.TRUCK, capacity_kg=25000, odometer_km=42120, status=VehicleStatus.ON_TRIP, fuel_level_percent=85),
        Vehicle(registration="VN-102-LC", name="Ford Transit 350", model="Transit 350 HD", vehicle_type=VehicleType.VAN, capacity_kg=3500, odometer_km=89200, status=VehicleStatus.AVAILABLE, fuel_level_percent=72),
        Vehicle(registration="SD-445-XX", name="Toyota Camry Hybrid", model="Camry SE", vehicle_type=VehicleType.SEDAN, capacity_kg=500, odometer_km=15430, status=VehicleStatus.MAINTENANCE, fuel_level_percent=45),
        Vehicle(registration="TX-002-AZ", name="Volvo FH16", model="FH16 750", vehicle_type=VehicleType.TRUCK, capacity_kg=40000, odometer_km=124000, status=VehicleStatus.ON_TRIP, fuel_level_percent=60),
        Vehicle(registration="VN-988-PP", name="Mercedes-Benz Sprinter", model="Sprinter 3500", vehicle_type=VehicleType.VAN, capacity_kg=4200, odometer_km=32500, status=VehicleStatus.AVAILABLE, fuel_level_percent=90),
        Vehicle(registration="TRK-892", name="Peterbilt 579", model="579 UltraLoft", vehicle_type=VehicleType.TRUCK, capacity_kg=30000, odometer_km=67800, status=VehicleStatus.ON_TRIP, fuel_level_percent=55),
        Vehicle(registration="VAN-104", name="Ram ProMaster 2500", model="ProMaster High Roof", vehicle_type=VehicleType.VAN, capacity_kg=2800, odometer_km=41300, status=VehicleStatus.AVAILABLE, fuel_level_percent=80),
        Vehicle(registration="TRK-402", name="Kenworth T680", model="T680 Next Gen", vehicle_type=VehicleType.TRUCK, capacity_kg=35000, odometer_km=198000, status=VehicleStatus.ON_TRIP, fuel_level_percent=42),
        Vehicle(registration="TRK-771", name="Scania R500", model="R500 Highline", vehicle_type=VehicleType.TRUCK, capacity_kg=28000, odometer_km=156000, status=VehicleStatus.AVAILABLE, fuel_level_percent=68),
        Vehicle(registration="VAN-209", name="Isuzu NPR-HD", model="NPR-HD Gas", vehicle_type=VehicleType.VAN, capacity_kg=3200, odometer_km=22100, status=VehicleStatus.AVAILABLE, fuel_level_percent=95),
        Vehicle(registration="BUS-089", name="Mercedes Sprinter", model="Sprinter 4500 Cutaway", vehicle_type=VehicleType.BUS, capacity_kg=5000, odometer_km=87600, status=VehicleStatus.AVAILABLE, fuel_level_percent=70),
        Vehicle(registration="TRK-1042", name="Volvo FH16", model="FH16 540", vehicle_type=VehicleType.TRUCK, capacity_kg=32000, odometer_km=210000, status=VehicleStatus.MAINTENANCE, fuel_level_percent=30),
        Vehicle(registration="TRK-2210", name="Scania R500", model="R500 V8", vehicle_type=VehicleType.TRUCK, capacity_kg=27000, odometer_km=145000, status=VehicleStatus.ON_TRIP, fuel_level_percent=78),
        Vehicle(registration="VAN-402", name="Ford Transit", model="Transit 250 Cargo", vehicle_type=VehicleType.VAN, capacity_kg=2000, odometer_km=53200, status=VehicleStatus.MAINTENANCE, fuel_level_percent=55),
        Vehicle(registration="TX-550-BB", name="Freightliner M2 112", model="M2 112 Plus", vehicle_type=VehicleType.TRUCK, capacity_kg=22000, odometer_km=78900, status=VehicleStatus.AVAILABLE, fuel_level_percent=88),
    ]
    db.add_all(vehicles)
    db.flush()

    print("Seeding drivers...")
    drivers = [
        Driver(first_name="Marcus", last_name="Holloway", license_number="UK-829910-MH", role="HGV Class 1", safety_score=98, experience_years=8.5, status=DriverStatus.ACTIVE, total_trips=1422, accidents=0, efficiency_percent=94, phone="+44-7911-123456", email="marcus.holloway@transitops.com"),
        Driver(first_name="Sarah", last_name="Jenkins", license_number="UK-112034-SJ", role="Van Courier", safety_score=85, experience_years=5.2, status=DriverStatus.AVAILABLE, total_trips=643, accidents=1, efficiency_percent=88, phone="+44-7911-234567", email="sarah.jenkins@transitops.com"),
        Driver(first_name="David", last_name="Vance", license_number="UK-994421-DV", role="Heavy Transport", safety_score=72, experience_years=12.0, status=DriverStatus.ACTIVE, total_trips=2105, accidents=3, efficiency_percent=79, phone="+44-7911-345678", email="david.vance@transitops.com"),
        Driver(first_name="Alex", last_name="Rivera", license_number="US-445211-AR", role="Long Haul", safety_score=91, experience_years=7.0, status=DriverStatus.ACTIVE, total_trips=980, accidents=0, efficiency_percent=92, phone="+1-555-0101", email="alex.rivera@transitops.com"),
        Driver(first_name="Mike", last_name="Thompson", license_number="US-778302-MT", role="Regional Driver", safety_score=88, experience_years=6.5, status=DriverStatus.ACTIVE, total_trips=756, accidents=1, efficiency_percent=86, phone="+1-555-0102", email="mike.thompson@transitops.com"),
        Driver(first_name="Elena", last_name="Rodriguez", license_number="US-556789-ER", role="Heavy Duty", safety_score=95, experience_years=8.0, status=DriverStatus.AVAILABLE, total_trips=1100, accidents=0, efficiency_percent=96, phone="+1-555-0103", email="elena.rodriguez@transitops.com"),
        Driver(first_name="Marcus", last_name="Sterling", license_number="US-334567-MS", role="HAZMAT Certified", safety_score=97, experience_years=12.0, status=DriverStatus.AVAILABLE, total_trips=1850, accidents=0, efficiency_percent=95, phone="+1-555-0104", email="marcus.sterling@transitops.com"),
        Driver(first_name="Alicia", last_name="Smith", license_number="US-223456-AS", role="Van Specialist", safety_score=82, experience_years=3.5, status=DriverStatus.ACTIVE, total_trips=320, accidents=0, efficiency_percent=84, phone="+1-555-0105", email="alicia.smith@transitops.com"),
        Driver(first_name="Robert", last_name="Jones", license_number="US-667890-RJ", role="Long Haul", safety_score=90, experience_years=9.0, status=DriverStatus.ACTIVE, total_trips=1540, accidents=1, efficiency_percent=91, phone="+1-555-0106", email="robert.jones@transitops.com"),
        Driver(first_name="Sarah", last_name="Williams", license_number="US-889012-SW", role="Courier", safety_score=87, experience_years=4.0, status=DriverStatus.AVAILABLE, total_trips=480, accidents=0, efficiency_percent=89, phone="+1-555-0107", email="sarah.williams@transitops.com"),
    ]
    db.add_all(drivers)
    db.flush()

    print("Seeding trips...")
    trips = [
        Trip(trip_code="TRP-9402", vehicle_id=vehicles[0].id, driver_id=drivers[3].id, source_location="San Francisco Port, Terminal 4", destination_location="Chicago, IL", cargo_category="Electronics", cargo_weight_kg=18200, status=TripStatus.IN_TRANSIT, pickup_date=date(2024, 1, 20), dropoff_date=date(2024, 1, 25), estimated_distance_km=2130, current_speed_kmh=68, progress_percent=35),
        Trip(trip_code="TRP-9388", vehicle_id=vehicles[1].id, driver_id=drivers[1].id, source_location="Austin Distribution Center", destination_location="Austin, TX", cargo_category="Perishable Goods", cargo_weight_kg=2800, status=TripStatus.LOADED, pickup_date=date(2024, 1, 24), dropoff_date=date(2024, 1, 24), estimated_distance_km=45, progress_percent=0),
        Trip(trip_code="TRP-9375", vehicle_id=vehicles[3].id, driver_id=drivers[4].id, source_location="Seattle Warehouse", destination_location="Portland, OR", cargo_category="Industrial Equipment", cargo_weight_kg=32000, status=TripStatus.DELAYED, pickup_date=date(2024, 1, 22), dropoff_date=date(2024, 1, 24), estimated_distance_km=280, current_speed_kmh=0, progress_percent=60),
        Trip(trip_code="TRP-9410", vehicle_id=vehicles[5].id, driver_id=drivers[8].id, source_location="Dallas Freight Hub", destination_location="Houston, TX", cargo_category="Medical Supplies", cargo_weight_kg=12400, status=TripStatus.IN_TRANSIT, pickup_date=date(2024, 1, 24), dropoff_date=date(2024, 1, 25), estimated_distance_km=390, current_speed_kmh=95, progress_percent=48),
        Trip(trip_code="TRP-9415", vehicle_id=vehicles[7].id, driver_id=drivers[2].id, source_location="Los Angeles Terminal", destination_location="Phoenix, AZ", cargo_category="General Cargo", cargo_weight_kg=24000, status=TripStatus.IN_TRANSIT, pickup_date=date(2024, 1, 23), dropoff_date=date(2024, 1, 25), estimated_distance_km=600, current_speed_kmh=72, progress_percent=28),
        Trip(trip_code="TRP-9420", vehicle_id=vehicles[11].id, driver_id=drivers[6].id, source_location="Miami Port", destination_location="Atlanta, GA", cargo_category="HAZMAT Materials", cargo_weight_kg=15000, status=TripStatus.DRAFT, pickup_date=date(2024, 1, 26), dropoff_date=date(2024, 1, 28), estimated_distance_km=660),
    ]
    db.add_all(trips)
    db.flush()

    print("Seeding fuel logs...")
    fuel_logs = [
        FuelLog(vehicle_id=vehicles[5].id, driver_id=drivers[8].id, station_name="Loves Travel Stop #24", quantity_litres=345.5, price_total=1209.25, fuel_date=datetime(2024, 1, 24, 8, 45)),
        FuelLog(vehicle_id=vehicles[6].id, driver_id=drivers[7].id, station_name="Shell Hwy 1", quantity_litres=85.0, price_total=314.50, fuel_date=datetime(2024, 1, 24, 6, 12)),
        FuelLog(vehicle_id=vehicles[7].id, driver_id=drivers[2].id, station_name="Pilot Flying J", quantity_litres=410.2, price_total=1456.21, fuel_date=datetime(2024, 1, 23, 23, 30)),
        FuelLog(vehicle_id=vehicles[8].id, driver_id=drivers[8].id, station_name="TA Express", quantity_litres=290.0, price_total=1015.00, fuel_date=datetime(2024, 1, 23, 16, 15)),
        FuelLog(vehicle_id=vehicles[9].id, driver_id=drivers[9].id, station_name="BP Metro", quantity_litres=75.5, price_total=279.35, fuel_date=datetime(2024, 1, 23, 14, 0)),
        FuelLog(vehicle_id=vehicles[0].id, driver_id=drivers[3].id, station_name="Shell I-80", quantity_litres=320.0, price_total=1120.00, fuel_date=datetime(2024, 1, 22, 10, 30)),
        FuelLog(vehicle_id=vehicles[3].id, driver_id=drivers[4].id, station_name="Chevron Downtown", quantity_litres=180.0, price_total=648.00, fuel_date=datetime(2024, 1, 21, 15, 45)),
    ]
    db.add_all(fuel_logs)

    print("Seeding maintenance logs...")
    maintenance_logs = [
        MaintenanceLog(vehicle_id=vehicles[11].id, service_type="Engine Diagnostic", workshop="Internal Bay A", cost=1250, service_date=date(2024, 1, 24), status=MaintenanceStatus.IN_PROGRESS),
        MaintenanceLog(vehicle_id=vehicles[10].id, service_type="Brake Pad Replacement", workshop="External - City Garage", cost=450, service_date=date(2024, 1, 25), status=MaintenanceStatus.PENDING),
        MaintenanceLog(vehicle_id=vehicles[2].id, service_type="Routine 50k Mileage Service", workshop="Internal Bay C", cost=890, service_date=date(2024, 1, 20), status=MaintenanceStatus.COMPLETED),
        MaintenanceLog(vehicle_id=vehicles[12].id, service_type="Transmission Fluid Change", workshop="Internal Bay B", cost=220, service_date=date(2024, 1, 19), status=MaintenanceStatus.COMPLETED),
        MaintenanceLog(vehicle_id=vehicles[13].id, service_type="Oil & Filter Change", workshop="Internal Bay A", cost=180, service_date=date(2024, 1, 28), status=MaintenanceStatus.PENDING),
        MaintenanceLog(vehicle_id=vehicles[0].id, service_type="Engine Service & Oil Change", workshop="Internal Bay A", cost=950, service_date=date(2024, 1, 12), status=MaintenanceStatus.COMPLETED),
        MaintenanceLog(vehicle_id=vehicles[0].id, service_type="Brake Pad Replacement", workshop="External - City Garage", cost=420, service_date=date(2023, 11, 28), status=MaintenanceStatus.COMPLETED),
    ]
    db.add_all(maintenance_logs)

    print("Seeding fuel stations...")
    stations = [
        FuelStation(name="Loves Travel Stop #24", address="I-35 Exit 240, Dallas TX", fuel_price_per_litre=3.50),
        FuelStation(name="Shell Hwy 1", address="1200 Highway 1, Austin TX", fuel_price_per_litre=3.70),
        FuelStation(name="Pilot Flying J", address="I-10 Exit 55, Phoenix AZ", fuel_price_per_litre=3.55),
        FuelStation(name="TA Express", address="I-40 Exit 180, Amarillo TX", fuel_price_per_litre=3.49),
        FuelStation(name="BP Metro", address="500 Main St, Houston TX", fuel_price_per_litre=3.65),
    ]
    db.add_all(stations)

    db.commit()
    db.close()
    print("Database seeded successfully!")


if __name__ == "__main__":
    seed()
=======
=======
>>>>>>> b944a8533938cd847ed056f594ee37b5f49d8f25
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
<<<<<<< HEAD
>>>>>>> 7cca2e5b58475873991b06752fbd26735e668df1
=======
>>>>>>> b944a8533938cd847ed056f594ee37b5f49d8f25
