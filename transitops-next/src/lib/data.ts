export type FuelType = "Diesel" | "CNG" | "Electric";

export type VehicleStatus = "available" | "on_trip" | "maintenance" | "idle";

export type VehicleType = "Truck" | "Bus" | "Van" | "Tanker";

export type DriverStatus = "active" | "on_leave" | "suspended";

export type TripStatus =
  | "draft"
  | "approved"
  | "dispatched"
  | "in_transit"
  | "delivered"
  | "completed";

export type MaintenanceType =
  | "oil_change"
  | "tire_replacement"
  | "engine_repair"
  | "brake_service"
  | "inspection";

export type MaintenanceStatus = "scheduled" | "in_progress" | "completed";

export type ExpenseCategory =
  | "fuel"
  | "maintenance"
  | "insurance"
  | "tolls"
  | "salaries"
  | "permits"
  | "repairs";

export interface Vehicle {
  id: string;
  registration: string;
  make: string;
  model: string;
  year: number;
  capacity: number;
  odometer: number;
  fuelType: FuelType;
  status: VehicleStatus;
  type: VehicleType;
  imageUrl: string;
  licensePlate: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  licenseExpiry: string;
  experience: number;
  safetyScore: number;
  totalTrips: number;
  status: DriverStatus;
  avatar: string;
  rating: number;
}

export interface Trip {
  id: string;
  vehicleId: string;
  driverId: string;
  origin: string;
  destination: string;
  distance: number;
  status: TripStatus;
  departureDate: string;
  arrivalDate: string | null;
  cargo: string;
  cargoWeight: number;
  revenue: number;
  cost: number;
}

export interface MaintenanceLog {
  id: string;
  vehicleId: string;
  type: MaintenanceType;
  date: string;
  cost: number;
  status: MaintenanceStatus;
  description: string;
}

export interface FuelLog {
  id: string;
  vehicleId: string;
  date: string;
  liters: number;
  costPerLiter: number;
  totalCost: number;
  odometer: number;
  fuelType: "Diesel" | "CNG";
}

export interface Expense {
  id: string;
  vehicleId: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  description: string;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface DashboardStats {
  totalVehicles: number;
  availableVehicles: number;
  vehiclesOnTrip: number;
  maintenanceVehicles: number;
  totalDrivers: number;
  tripsToday: number;
  monthlyRevenue: string;
  fleetUtilization: number;
}

export const vehicles: Vehicle[] = [
  {
    id: "v001",
    registration: "MH-01-AB-1234",
    make: "Tata",
    model: "Prima 4038.S",
    year: 2022,
    capacity: 40,
    odometer: 87450,
    fuelType: "Diesel",
    status: "on_trip",
    type: "Truck",
    imageUrl: "/placeholder.svg",
    licensePlate: "MH01AB1234",
  },
  {
    id: "v002",
    registration: "MH-02-CD-5678",
    make: "Ashok Leyland",
    model: "Viking 1613",
    year: 2021,
    capacity: 16,
    odometer: 112300,
    fuelType: "Diesel",
    status: "available",
    type: "Truck",
    imageUrl: "/placeholder.svg",
    licensePlate: "MH02CD5678",
  },
  {
    id: "v003",
    registration: "GJ-03-EF-9012",
    make: "Eicher",
    model: "Pro 2049",
    year: 2023,
    capacity: 5,
    odometer: 34200,
    fuelType: "Diesel",
    status: "on_trip",
    type: "Van",
    imageUrl: "/placeholder.svg",
    licensePlate: "GJ03EF9012",
  },
  {
    id: "v004",
    registration: "KA-04-GH-3456",
    make: "Tata",
    model: "Signa 4825",
    year: 2022,
    capacity: 48,
    odometer: 65800,
    fuelType: "Diesel",
    status: "maintenance",
    type: "Truck",
    imageUrl: "/placeholder.svg",
    licensePlate: "KA04GH3456",
  },
  {
    id: "v005",
    registration: "TN-05-IJ-7890",
    make: "Ashok Leyland",
    model: "Viking 12Mileage",
    year: 2020,
    capacity: 12,
    odometer: 145600,
    fuelType: "CNG",
    status: "idle",
    type: "Bus",
    imageUrl: "/placeholder.svg",
    licensePlate: "TN05IJ7890",
  },
  {
    id: "v006",
    registration: "DL-06-KL-2345",
    make: "Tata",
    model: "Starbus ULTRA",
    year: 2023,
    capacity: 30,
    odometer: 22100,
    fuelType: "CNG",
    status: "available",
    type: "Bus",
    imageUrl: "/placeholder.svg",
    licensePlate: "DL06KL2345",
  },
  {
    id: "v007",
    registration: "RJ-07-MN-6789",
    make: "Eicher",
    model: "Skyline Pro 3012",
    year: 2022,
    capacity: 40,
    odometer: 51300,
    fuelType: "Diesel",
    status: "on_trip",
    type: "Bus",
    imageUrl: "/placeholder.svg",
    licensePlate: "RJ07MN6789",
  },
  {
    id: "v008",
    registration: "UP-08-OP-0123",
    make: "Ashok Leyland",
    model: "Viking 1615",
    year: 2021,
    capacity: 16,
    odometer: 98700,
    fuelType: "Diesel",
    status: "available",
    type: "Tanker",
    imageUrl: "/placeholder.svg",
    licensePlate: "UP08OP0123",
  },
  {
    id: "v009",
    registration: "MH-09-QR-4567",
    make: "Tata",
    model: "Prima 4040.S",
    year: 2023,
    capacity: 40,
    odometer: 42500,
    fuelType: "Diesel",
    status: "on_trip",
    type: "Truck",
    imageUrl: "/placeholder.svg",
    licensePlate: "MH09QR4567",
  },
  {
    id: "v010",
    registration: "AP-10-ST-8901",
    make: "Eicher",
    model: "Pro 2080",
    year: 2022,
    capacity: 8,
    odometer: 73400,
    fuelType: "Diesel",
    status: "maintenance",
    type: "Van",
    imageUrl: "/placeholder.svg",
    licensePlate: "AP10ST8901",
  },
  {
    id: "v011",
    registration: "MH-11-UV-2345",
    make: "Tata",
    model: "Ace EV",
    year: 2024,
    capacity: 2.5,
    odometer: 8900,
    fuelType: "Electric",
    status: "available",
    type: "Van",
    imageUrl: "/placeholder.svg",
    licensePlate: "MH11UV2345",
  },
  {
    id: "v012",
    registration: "GJ-12-WX-6789",
    make: "Ashok Leyland",
    model: "Novo 1615 HRT",
    year: 2021,
    capacity: 16,
    odometer: 129400,
    fuelType: "Diesel",
    status: "idle",
    type: "Truck",
    imageUrl: "/placeholder.svg",
    licensePlate: "GJ12WX6789",
  },
  {
    id: "v013",
    registration: "KA-13-YZ-0123",
    make: "Tata",
    model: "Signa 2825",
    year: 2022,
    capacity: 28,
    odometer: 67200,
    fuelType: "Diesel",
    status: "available",
    type: "Tanker",
    imageUrl: "/placeholder.svg",
    licensePlate: "KA13YZ0123",
  },
  {
    id: "v014",
    registration: "TN-14-AB-4567",
    make: "Eicher",
    model: "Pro 2049",
    year: 2023,
    capacity: 5,
    odometer: 19800,
    fuelType: "Diesel",
    status: "on_trip",
    type: "Van",
    imageUrl: "/placeholder.svg",
    licensePlate: "TN14AB4567",
  },
  {
    id: "v015",
    registration: "DL-15-CD-8901",
    make: "Tata",
    model: "Starbus Electric",
    year: 2024,
    capacity: 35,
    odometer: 5400,
    fuelType: "Electric",
    status: "available",
    type: "Bus",
    imageUrl: "/placeholder.svg",
    licensePlate: "DL15CD8901",
  },
];

export const drivers: Driver[] = [
  {
    id: "d001",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@transitops.in",
    licenseNumber: "MH-20190045231",
    licenseExpiry: "2028-06-15",
    experience: 12,
    safetyScore: 94,
    totalTrips: 1280,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.8,
  },
  {
    id: "d002",
    name: "Suresh Patil",
    phone: "+91 87654 32109",
    email: "suresh.patil@transitops.in",
    licenseNumber: "GJ-20210067892",
    licenseExpiry: "2029-11-20",
    experience: 8,
    safetyScore: 88,
    totalTrips: 645,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.5,
  },
  {
    id: "d003",
    name: "Mohammed Irfan",
    phone: "+91 76543 21098",
    email: "m.irfan@transitops.in",
    licenseNumber: "KA-20200098765",
    licenseExpiry: "2027-03-10",
    experience: 15,
    safetyScore: 97,
    totalTrips: 2100,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.9,
  },
  {
    id: "d004",
    name: "Anand Sharma",
    phone: "+91 65432 10987",
    email: "anand.sharma@transitops.in",
    licenseNumber: "TN-20180034567",
    licenseExpiry: "2026-09-25",
    experience: 20,
    safetyScore: 91,
    totalTrips: 3400,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.7,
  },
  {
    id: "d005",
    name: "Vikram Singh",
    phone: "+91 54321 09876",
    email: "vikram.singh@transitops.in",
    licenseNumber: "DL-20220078912",
    licenseExpiry: "2030-01-05",
    experience: 6,
    safetyScore: 82,
    totalTrips: 320,
    status: "on_leave",
    avatar: "/placeholder.svg",
    rating: 4.2,
  },
  {
    id: "d006",
    name: "Deepak Nair",
    phone: "+91 43210 98765",
    email: "deepak.nair@transitops.in",
    licenseNumber: "MH-20210056789",
    licenseExpiry: "2028-04-18",
    experience: 10,
    safetyScore: 90,
    totalTrips: 890,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.6,
  },
  {
    id: "d007",
    name: "Arjun Reddy",
    phone: "+91 32109 87654",
    email: "arjun.reddy@transitops.in",
    licenseNumber: "AP-20190012345",
    licenseExpiry: "2027-12-30",
    experience: 14,
    safetyScore: 85,
    totalTrips: 1560,
    status: "suspended",
    avatar: "/placeholder.svg",
    rating: 3.9,
  },
  {
    id: "d008",
    name: "Karthik Menon",
    phone: "+91 21098 76543",
    email: "karthik.menon@transitops.in",
    licenseNumber: "RJ-20200045678",
    licenseExpiry: "2029-07-12",
    experience: 9,
    safetyScore: 93,
    totalTrips: 710,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.7,
  },
  {
    id: "d009",
    name: "Prakash Joshi",
    phone: "+91 10987 65432",
    email: "prakash.joshi@transitops.in",
    licenseNumber: "UP-20220089012",
    licenseExpiry: "2030-02-28",
    experience: 5,
    safetyScore: 78,
    totalTrips: 190,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.1,
  },
  {
    id: "d010",
    name: "Sanjay Gupta",
    phone: "+91 09876 54321",
    email: "sanjay.gupta@transitops.in",
    licenseNumber: "GJ-20180023456",
    licenseExpiry: "2026-08-20",
    experience: 18,
    safetyScore: 96,
    totalTrips: 2800,
    status: "active",
    avatar: "/placeholder.svg",
    rating: 4.9,
  },
];

export const trips: Trip[] = [
  {
    id: "t001",
    vehicleId: "v001",
    driverId: "d001",
    origin: "Mumbai, Maharashtra",
    destination: "Pune, Maharashtra",
    distance: 150,
    status: "in_transit",
    departureDate: "2024-09-15T06:00:00Z",
    arrivalDate: null,
    cargo: "Automotive Components",
    cargoWeight: 32,
    revenue: 45000,
    cost: 28000,
  },
  {
    id: "t002",
    vehicleId: "v003",
    driverId: "d002",
    origin: "Ahmedabad, Gujarat",
    destination: "Rajkot, Gujarat",
    distance: 220,
    status: "delivered",
    departureDate: "2024-09-14T04:30:00Z",
    arrivalDate: "2024-09-14T10:15:00Z",
    cargo: "Textile Goods",
    cargoWeight: 4.2,
    revenue: 12000,
    cost: 7500,
  },
  {
    id: "t003",
    vehicleId: "v009",
    driverId: "d003",
    origin: "Bangalore, Karnataka",
    destination: "Chennai, Tamil Nadu",
    distance: 350,
    status: "in_transit",
    departureDate: "2024-09-15T03:00:00Z",
    arrivalDate: null,
    cargo: "Electronics",
    cargoWeight: 18,
    revenue: 62000,
    cost: 41000,
  },
  {
    id: "t004",
    vehicleId: "v007",
    driverId: "d004",
    origin: "Jaipur, Rajasthan",
    destination: "Delhi",
    distance: 280,
    status: "dispatched",
    departureDate: "2024-09-16T05:00:00Z",
    arrivalDate: null,
    cargo: "Construction Materials",
    cargoWeight: 35,
    revenue: 55000,
    cost: 33000,
  },
  {
    id: "t005",
    vehicleId: "v002",
    driverId: "d006",
    origin: "Mumbai, Maharashtra",
    destination: "Nagpur, Maharashtra",
    distance: 800,
    status: "completed",
    departureDate: "2024-09-10T06:00:00Z",
    arrivalDate: "2024-09-11T02:30:00Z",
    cargo: "FMCG Products",
    cargoWeight: 14,
    revenue: 78000,
    cost: 52000,
  },
  {
    id: "t006",
    vehicleId: "v014",
    driverId: "d008",
    origin: "Coimbatore, Tamil Nadu",
    destination: "Hyderabad, Telangana",
    distance: 520,
    status: "approved",
    departureDate: "2024-09-17T04:00:00Z",
    arrivalDate: null,
    cargo: "Auto Parts",
    cargoWeight: 3.8,
    revenue: 22000,
    cost: 14000,
  },
  {
    id: "t007",
    vehicleId: "v006",
    driverId: "d009",
    origin: "Delhi",
    destination: "Lucknow, Uttar Pradesh",
    distance: 550,
    status: "draft",
    departureDate: "2024-09-18T05:00:00Z",
    arrivalDate: null,
    cargo: "Passenger Transport",
    cargoWeight: 0,
    revenue: 35000,
    cost: 21000,
  },
  {
    id: "t008",
    vehicleId: "v013",
    driverId: "d010",
    origin: "Hubli, Karnataka",
    destination: "Goa",
    distance: 180,
    status: "in_transit",
    departureDate: "2024-09-15T07:00:00Z",
    arrivalDate: null,
    cargo: "Liquids - Industrial Chemicals",
    cargoWeight: 25,
    revenue: 38000,
    cost: 22000,
  },
  {
    id: "t009",
    vehicleId: "v001",
    driverId: "d001",
    origin: "Pune, Maharashtra",
    destination: "Indore, Madhya Pradesh",
    distance: 620,
    status: "approved",
    departureDate: "2024-09-17T06:00:00Z",
    arrivalDate: null,
    cargo: "Pharmaceutical Goods",
    cargoWeight: 28,
    revenue: 92000,
    cost: 58000,
  },
  {
    id: "t010",
    vehicleId: "v012",
    driverId: "d002",
    origin: "Vadodara, Gujarat",
    destination: "Surat, Gujarat",
    distance: 130,
    status: "completed",
    departureDate: "2024-09-08T08:00:00Z",
    arrivalDate: "2024-09-08T11:45:00Z",
    cargo: "Ceramic Tiles",
    cargoWeight: 15,
    revenue: 18000,
    cost: 10500,
  },
  {
    id: "t011",
    vehicleId: "v005",
    driverId: "d004",
    origin: "Chennai, Tamil Nadu",
    destination: "Bangalore, Karnataka",
    distance: 350,
    status: "completed",
    departureDate: "2024-09-07T06:30:00Z",
    arrivalDate: "2024-09-07T14:00:00Z",
    cargo: "Passenger Transport",
    cargoWeight: 0,
    revenue: 28000,
    cost: 16000,
  },
  {
    id: "t012",
    vehicleId: "v008",
    driverId: "d006",
    origin: "Lucknow, Uttar Pradesh",
    destination: "Kanpur, Uttar Pradesh",
    distance: 90,
    status: "dispatched",
    departureDate: "2024-09-16T09:00:00Z",
    arrivalDate: null,
    cargo: "Water Tanker",
    cargoWeight: 12,
    revenue: 8500,
    cost: 4200,
  },
];

export const maintenanceLogs: MaintenanceLog[] = [
  {
    id: "ml001",
    vehicleId: "v004",
    type: "engine_repair",
    date: "2024-09-15",
    cost: 45000,
    status: "in_progress",
    description: "Engine overheating issue. Turbocharger inspection and replacement of worn gaskets.",
  },
  {
    id: "ml002",
    vehicleId: "v010",
    type: "brake_service",
    date: "2024-09-14",
    cost: 12500,
    status: "scheduled",
    description: "Front and rear brake pad replacement. Brake fluid flush required.",
  },
  {
    id: "ml003",
    vehicleId: "v001",
    type: "oil_change",
    date: "2024-09-10",
    cost: 3800,
    status: "completed",
    description: "Routine 10,000 km oil change. Replaced engine oil and oil filter.",
  },
  {
    id: "ml004",
    vehicleId: "v002",
    type: "tire_replacement",
    date: "2024-09-05",
    cost: 36000,
    status: "completed",
    description: "Replaced 6 worn tires with new MRF radial tires. Wheel alignment done.",
  },
  {
    id: "ml005",
    vehicleId: "v009",
    type: "inspection",
    date: "2024-09-12",
    cost: 1500,
    status: "completed",
    description: "Annual fitness inspection. All systems checked. Passed with no major issues.",
  },
  {
    id: "ml006",
    vehicleId: "v005",
    type: "oil_change",
    date: "2024-09-08",
    cost: 4200,
    status: "completed",
    description: "CNG-specific oil change. Replaced engine oil and checked CNG kit seals.",
  },
  {
    id: "ml007",
    vehicleId: "v007",
    type: "tire_replacement",
    date: "2024-09-20",
    cost: 42000,
    status: "scheduled",
    description: "Scheduled replacement of 8 bus tires. Budget approval pending.",
  },
  {
    id: "ml008",
    vehicleId: "v003",
    type: "brake_service",
    date: "2024-09-03",
    cost: 8500,
    status: "completed",
    description: "Rear brake drum machining and shoe replacement. Handbrake adjustment.",
  },
  {
    id: "ml009",
    vehicleId: "v008",
    type: "inspection",
    date: "2024-09-16",
    cost: 2000,
    status: "in_progress",
    description: "Petroleum transport tank certification inspection. Pressure testing in progress.",
  },
  {
    id: "ml010",
    vehicleId: "v004",
    type: "oil_change",
    date: "2024-08-25",
    cost: 4000,
    status: "completed",
    description: "Routine 15,000 km service. Oil change, filter replacement, belt inspection.",
  },
];

export const fuelLogs: FuelLog[] = [
  {
    id: "fl001",
    vehicleId: "v001",
    date: "2024-09-15",
    liters: 180,
    costPerLiter: 95.5,
    totalCost: 17190,
    odometer: 87420,
    fuelType: "Diesel",
  },
  {
    id: "fl002",
    vehicleId: "v002",
    date: "2024-09-14",
    liters: 120,
    costPerLiter: 94.8,
    totalCost: 11376,
    odometer: 112250,
    fuelType: "Diesel",
  },
  {
    id: "fl003",
    vehicleId: "v003",
    date: "2024-09-14",
    liters: 45,
    costPerLiter: 94.2,
    totalCost: 4239,
    odometer: 34180,
    fuelType: "Diesel",
  },
  {
    id: "fl004",
    vehicleId: "v005",
    date: "2024-09-13",
    liters: 42,
    costPerLiter: 68.5,
    totalCost: 2877,
    odometer: 145550,
    fuelType: "CNG",
  },
  {
    id: "fl005",
    vehicleId: "v007",
    date: "2024-09-14",
    liters: 200,
    costPerLiter: 95.1,
    totalCost: 19020,
    odometer: 51250,
    fuelType: "Diesel",
  },
  {
    id: "fl006",
    vehicleId: "v009",
    date: "2024-09-15",
    liters: 170,
    costPerLiter: 95.3,
    totalCost: 16201,
    odometer: 42460,
    fuelType: "Diesel",
  },
  {
    id: "fl007",
    vehicleId: "v012",
    date: "2024-09-08",
    liters: 95,
    costPerLiter: 94.6,
    totalCost: 8987,
    odometer: 129350,
    fuelType: "Diesel",
  },
  {
    id: "fl008",
    vehicleId: "v013",
    date: "2024-09-15",
    liters: 155,
    costPerLiter: 94.9,
    totalCost: 14710,
    odometer: 67150,
    fuelType: "Diesel",
  },
  {
    id: "fl009",
    vehicleId: "v014",
    date: "2024-09-14",
    liters: 38,
    costPerLiter: 93.8,
    totalCost: 3564,
    odometer: 19780,
    fuelType: "Diesel",
  },
  {
    id: "fl010",
    vehicleId: "v006",
    date: "2024-09-12",
    liters: 35,
    costPerLiter: 69.0,
    totalCost: 2415,
    odometer: 22080,
    fuelType: "CNG",
  },
  {
    id: "fl011",
    vehicleId: "v008",
    date: "2024-09-10",
    liters: 110,
    costPerLiter: 94.4,
    totalCost: 10384,
    odometer: 98650,
    fuelType: "Diesel",
  },
  {
    id: "fl012",
    vehicleId: "v001",
    date: "2024-09-10",
    liters: 175,
    costPerLiter: 95.2,
    totalCost: 16660,
    odometer: 87200,
    fuelType: "Diesel",
  },
  {
    id: "fl013",
    vehicleId: "v002",
    date: "2024-09-05",
    liters: 130,
    costPerLiter: 94.5,
    totalCost: 12285,
    odometer: 112100,
    fuelType: "Diesel",
  },
  {
    id: "fl014",
    vehicleId: "v009",
    date: "2024-09-10",
    liters: 165,
    costPerLiter: 95.0,
    totalCost: 15675,
    odometer: 42300,
    fuelType: "Diesel",
  },
  {
    id: "fl015",
    vehicleId: "v007",
    date: "2024-09-08",
    liters: 190,
    costPerLiter: 95.4,
    totalCost: 18126,
    odometer: 51050,
    fuelType: "Diesel",
  },
];

export const expenses: Expense[] = [
  { id: "e001", vehicleId: "v001", category: "fuel", amount: 17190, date: "2024-09-15", description: "Diesel refuel at HP Petrol Pump, Mumbai-Pune Expressway" },
  { id: "e002", vehicleId: "v001", category: "tolls", amount: 680, date: "2024-09-15", description: "Mumbai-Pune Expressway toll charges" },
  { id: "e003", vehicleId: "v002", category: "fuel", amount: 11376, date: "2024-09-14", description: "Diesel refuel at Indian Oil, Ahmedabad" },
  { id: "e004", vehicleId: "v004", category: "maintenance", amount: 45000, date: "2024-09-15", description: "Engine repair - turbocharger replacement at Ashok Leyland Service Center" },
  { id: "e005", vehicleId: "v002", category: "maintenance", amount: 36000, date: "2024-09-05", description: "6x MRF radial tires replacement" },
  { id: "e006", vehicleId: "v001", category: "insurance", amount: 8500, date: "2024-09-01", description: "Monthly comprehensive insurance premium" },
  { id: "e007", vehicleId: "v003", category: "fuel", amount: 4239, date: "2024-09-14", description: "Diesel refuel at Shell, Rajkot" },
  { id: "e008", vehicleId: "v007", category: "salaries", amount: 35000, date: "2024-09-10", description: "Driver salary - Vikram Singh" },
  { id: "e009", vehicleId: "v005", category: "fuel", amount: 2877, date: "2024-09-13", description: "CNG refill at Mahanagar Gas Station, Chennai" },
  { id: "e010", vehicleId: "v009", category: "tolls", amount: 1250, date: "2024-09-15", description: "Bangalore-Chennai highway toll charges" },
  { id: "e011", vehicleId: "v008", category: "permits", amount: 12000, date: "2024-09-01", description: "State transport permit renewal - Uttar Pradesh" },
  { id: "e012", vehicleId: "v013", category: "fuel", amount: 14710, date: "2024-09-15", description: "Diesel refuel at Bharat Petroleum, Hubli" },
  { id: "e013", vehicleId: "v002", category: "repairs", amount: 8500, date: "2024-09-12", description: "Hydraulic system leak repair" },
  { id: "e014", vehicleId: "v007", category: "tolls", amount: 980, date: "2024-09-14", description: "Jaipur-Delhi NH-48 toll charges" },
  { id: "e015", vehicleId: "v012", category: "fuel", amount: 8987, date: "2024-09-08", description: "Diesel refuel at BPCL, Surat" },
  { id: "e016", vehicleId: "v010", category: "maintenance", amount: 12500, date: "2024-09-14", description: "Brake service - pads and fluid" },
  { id: "e017", vehicleId: "v006", category: "fuel", amount: 2415, date: "2024-09-12", description: "CNG refill at Indane Station, Delhi" },
  { id: "e018", vehicleId: "v009", category: "fuel", amount: 16201, date: "2024-09-15", description: "Diesel refuel at HP Petrol Pump, Bangalore" },
  { id: "e019", vehicleId: "v005", category: "insurance", amount: 5200, date: "2024-09-01", description: "Monthly insurance premium" },
  { id: "e020", vehicleId: "v014", category: "tolls", amount: 420, date: "2024-09-14", description: "Coimbatore-Hyderabad highway toll" },
];

export const monthlyRevenue: MonthlyRevenue[] = [
  { month: "Jan 2024", revenue: 245000, expenses: 178000, profit: 67000 },
  { month: "Feb 2024", revenue: 232000, expenses: 169000, profit: 63000 },
  { month: "Mar 2024", revenue: 268000, expenses: 192000, profit: 76000 },
  { month: "Apr 2024", revenue: 251000, expenses: 183000, profit: 68000 },
  { month: "May 2024", revenue: 275000, expenses: 201000, profit: 74000 },
  { month: "Jun 2024", revenue: 260000, expenses: 188000, profit: 72000 },
  { month: "Jul 2024", revenue: 289000, expenses: 210000, profit: 79000 },
  { month: "Aug 2024", revenue: 302000, expenses: 218000, profit: 84000 },
  { month: "Sep 2024", revenue: 284500, expenses: 205000, profit: 79500 },
  { month: "Oct 2024", revenue: 295000, expenses: 215000, profit: 80000 },
  { month: "Nov 2024", revenue: 310000, expenses: 225000, profit: 85000 },
  { month: "Dec 2024", revenue: 325000, expenses: 234000, profit: 91000 },
];

export const dashboardStats: DashboardStats = {
  totalVehicles: 15,
  availableVehicles: 6,
  vehiclesOnTrip: 5,
  maintenanceVehicles: 2,
  totalDrivers: 10,
  tripsToday: 8,
  monthlyRevenue: "$284,500",
  fleetUtilization: 73,
};
