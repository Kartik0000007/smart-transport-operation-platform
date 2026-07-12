"""Seed the transitops database with sample data."""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from datetime import datetime, date, timedelta
from passlib.context import CryptContext
from app.database import SessionLocal, engine, Base
from app.models import User, Vehicle, Driver, Trip, FuelLog, MaintenanceLog, FuelStation, VehicleType, VehicleStatus, TripStatus, DriverStatus, MaintenanceStatus

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # ── Seed admin user ──────────────────────────────
    if db.query(User).count() == 0:
        print("Seeding admin user...")
        admin = User(
            email="admin@transitops.com",
            full_name="Admin User",
            hashed_password=pwd_context.hash("Admin@123"),
            is_active=True,
        )
        db.add(admin)
        db.commit()
        print("  → admin@transitops.com / Admin@123")
    else:
        print("Users already exist. Skipping user seed.")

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
