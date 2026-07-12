export const vehicles = [
  { id: "VH-001", name: "Mercedes Actros", model: "2024", type: "Heavy Truck", capacity: "40 tons", registration: "MH-12-AB-1234", status: "available" as const, image: "/vehicles/truck1.jpg", odometer: 45230, fuelType: "Diesel", lastService: "2026-06-15" },
  { id: "VH-002", name: "Volvo FH16", model: "2023", type: "Heavy Truck", capacity: "50 tons", registration: "MH-14-CD-5678", status: "on_trip" as const, image: "/vehicles/truck2.jpg", odometer: 78450, fuelType: "Diesel", lastService: "2026-05-20" },
  { id: "VH-003", name: "Tata Prima", model: "2024", type: "Heavy Truck", capacity: "35 tons", registration: "DL-01-EF-9012", status: "maintenance" as const, image: "/vehicles/truck3.jpg", odometer: 123000, fuelType: "Diesel", lastService: "2026-04-10" },
  { id: "VH-004", name: "Ashok Leyland", model: "2023", type: "Medium Truck", capacity: "25 tons", registration: "KA-05-GH-3456", status: "available" as const, image: "/vehicles/truck4.jpg", odometer: 34500, fuelType: "CNG", lastService: "2026-06-01" },
  { id: "VH-005", name: "Eicher Pro 6000", model: "2024", type: "Light Truck", capacity: "15 tons", registration: "TN-07-IJ-7890", status: "on_trip" as const, image: "/vehicles/truck5.jpg", odometer: 23100, fuelType: "Diesel", lastService: "2026-06-10" },
  { id: "VH-006", name: "BharatBenz 3143", model: "2023", type: "Heavy Truck", capacity: "31 tons", registration: "GJ-06-KL-2345", status: "available" as const, image: "/vehicles/truck6.jpg", odometer: 56780, fuelType: "Diesel", lastService: "2026-05-28" },
  { id: "VH-007", name: "Scania R500", model: "2024", type: "Heavy Truck", capacity: "45 tons", registration: "MH-03-MN-6789", status: "offline" as const, image: "/vehicles/truck7.jpg", odometer: 91200, fuelType: "Diesel", lastService: "2026-03-15" },
  { id: "VH-008", name: "Daimler eActros", model: "2025", type: "Electric Truck", capacity: "27 tons", registration: "DL-09-OP-0123", status: "available" as const, image: "/vehicles/truck8.jpg", odometer: 12000, fuelType: "Electric", lastService: "2026-06-20" },
  { id: "VH-009", name: "Volvo FL", model: "2023", type: "Medium Truck", capacity: "18 tons", registration: "RJ-14-QR-4567", status: "on_trip" as const, image: "/vehicles/truck9.jpg", odometer: 67800, fuelType: "Diesel", lastService: "2026-05-05" },
  { id: "VH-010", name: "Tata Ultra", model: "2024", type: "Light Truck", capacity: "10 tons", registration: "UP-32-ST-8901", status: "maintenance" as const, image: "/vehicles/truck10.jpg", odometer: 28900, fuelType: "Diesel", lastService: "2026-04-22" },
];

export const drivers = [
  { id: "DR-001", name: "Rajesh Kumar", phone: "+91 98765 43210", license: "MH-2023-4567", safetyScore: 92, status: "active" as const, tripsCompleted: 234, experience: "8 years", avatar: "/avatars/driver1.jpg", rating: 4.8 },
  { id: "DR-002", name: "Suresh Patel", phone: "+91 87654 32109", license: "DL-2022-7890", safetyScore: 88, status: "active" as const, tripsCompleted: 189, experience: "6 years", avatar: "/avatars/driver2.jpg", rating: 4.6 },
  { id: "DR-003", name: "Anil Sharma", phone: "+91 76543 21098", license: "KA-2023-1234", safetyScore: 95, status: "active" as const, tripsCompleted: 312, experience: "12 years", avatar: "/avatars/driver3.jpg", rating: 4.9 },
  { id: "DR-004", name: "Vikram Singh", phone: "+91 65432 10987", license: "TN-2022-5678", safetyScore: 78, status: "on_leave" as const, tripsCompleted: 156, experience: "4 years", avatar: "/avatars/driver4.jpg", rating: 4.3 },
  { id: "DR-005", name: "Mohammed Ali", phone: "+91 54321 09876", license: "GJ-2023-9012", safetyScore: 91, status: "active" as const, tripsCompleted: 278, experience: "10 years", avatar: "/avatars/driver5.jpg", rating: 4.7 },
  { id: "DR-006", name: "Deepak Verma", phone: "+91 43210 98765", license: "MH-2024-3456", safetyScore: 85, status: "active" as const, tripsCompleted: 98, experience: "3 years", avatar: "/avatars/driver6.jpg", rating: 4.5 },
  { id: "DR-007", name: "Ravi Teja", phone: "+91 32109 87654", license: "RJ-2022-7890", safetyScore: 94, status: "active" as const, tripsCompleted: 345, experience: "15 years", avatar: "/avatars/driver7.jpg", rating: 4.9 },
  { id: "DR-008", name: "Amit Joshi", phone: "+91 21098 76543", license: "UP-2023-1234", safetyScore: 72, status: "offline" as const, tripsCompleted: 67, experience: "2 years", avatar: "/avatars/driver8.jpg", rating: 4.1 },
];

export const trips = [
  { id: "TR-001", source: "Mumbai", destination: "Delhi", vehicle: "VH-002", driver: "DR-001", distance: "1,400 km", eta: "18 hours", cargo: "Electronics", status: "in_transit" as const, startDate: "2026-07-10", weight: "28 tons" },
  { id: "TR-002", source: "Bangalore", destination: "Chennai", vehicle: "VH-005", driver: "DR-003", distance: "350 km", eta: "6 hours", cargo: "Textiles", status: "dispatched" as const, startDate: "2026-07-11", weight: "12 tons" },
  { id: "TR-003", source: "Delhi", destination: "Jaipur", vehicle: "VH-009", driver: "DR-005", distance: "280 km", eta: "5 hours", cargo: "FMCG Goods", status: "approved" as const, startDate: "2026-07-12", weight: "20 tons" },
  { id: "TR-004", source: "Chennai", destination: "Kochi", vehicle: "VH-001", driver: "DR-002", distance: "700 km", eta: "12 hours", cargo: "Automotive Parts", status: "completed" as const, startDate: "2026-07-08", weight: "35 tons" },
  { id: "TR-005", source: "Pune", destination: "Hyderabad", vehicle: "VH-006", driver: "DR-006", distance: "560 km", eta: "9 hours", cargo: "Pharmaceuticals", status: "delivered" as const, startDate: "2026-07-09", weight: "18 tons" },
  { id: "TR-006", source: "Ahmedabad", destination: "Mumbai", vehicle: "VH-004", driver: "DR-007", distance: "530 km", eta: "8 hours", cargo: "Chemicals", status: "draft" as const, startDate: "2026-07-13", weight: "22 tons" },
  { id: "TR-007", source: "Kolkata", destination: "Patna", vehicle: "VH-003", driver: "DR-008", distance: "600 km", eta: "10 hours", cargo: "Steel Products", status: "in_transit" as const, startDate: "2026-07-10", weight: "40 tons" },
  { id: "TR-008", source: "Lucknow", destination: "Varanasi", vehicle: "VH-010", driver: "DR-004", distance: "320 km", eta: "5 hours", cargo: "Agricultural Products", status: "approved" as const, startDate: "2026-07-12", weight: "15 tons" },
];

export const maintenanceRecords = [
  { id: "MT-001", vehicle: "VH-003", type: "Engine Overhaul", status: "pending" as const, scheduledDate: "2026-07-15", estimatedCost: 45000, priority: "high", description: "Complete engine overhaul due to excessive wear" },
  { id: "MT-002", vehicle: "VH-010", type: "Brake Service", status: "pending" as const, scheduledDate: "2026-07-18", estimatedCost: 12000, priority: "medium", description: "Brake pad replacement and rotor resurfacing" },
  { id: "MT-003", vehicle: "VH-001", type: "Oil Change", status: "completed" as const, scheduledDate: "2026-07-05", estimatedCost: 3500, priority: "low", description: "Regular oil change and filter replacement" },
  { id: "MT-004", vehicle: "VH-006", type: "Tire Rotation", status: "completed" as const, scheduledDate: "2026-07-02", estimatedCost: 8000, priority: "medium", description: "Tire rotation and alignment check" },
  { id: "MT-005", vehicle: "VH-007", type: "Electrical Repair", status: "upcoming" as const, scheduledDate: "2026-07-22", estimatedCost: 22000, priority: "high", description: "Dashboard electrical system repair" },
  { id: "MT-006", vehicle: "VH-009", type: "AC Service", status: "upcoming" as const, scheduledDate: "2026-07-25", estimatedCost: 6000, priority: "low", description: "Annual AC system service and gas refill" },
];

export const fuelRecords = [
  { id: "FL-001", vehicle: "VH-002", date: "2026-07-11", liters: 250, cost: 22500, station: "IOCL Mumbai", mileage: 4.2 },
  { id: "FL-002", vehicle: "VH-005", date: "2026-07-10", liters: 120, cost: 10800, station: "BPCL Chennai", mileage: 5.1 },
  { id: "FL-003", vehicle: "VH-001", date: "2026-07-09", liters: 300, cost: 27000, station: "HPCL Pune", mileage: 3.8 },
  { id: "FL-004", vehicle: "VH-006", date: "2026-07-08", liters: 200, cost: 18000, station: "Reliance Delhi", mileage: 4.5 },
  { id: "FL-005", vehicle: "VH-009", date: "2026-07-07", liters: 180, cost: 16200, station: "IOCL Kolkata", mileage: 4.8 },
  { id: "FL-006", vehicle: "VH-004", date: "2026-07-06", liters: 90, cost: 8100, station: "HPCL Bangalore", mileage: 5.5 },
];

export const expenses = [
  { id: "EX-001", category: "Fuel", amount: 22500, date: "2026-07-11", vehicle: "VH-002", description: "Diesel fill-up" },
  { id: "EX-002", category: "Maintenance", amount: 3500, date: "2026-07-05", vehicle: "VH-001", description: "Oil change service" },
  { id: "EX-003", category: "Tolls", amount: 4200, date: "2026-07-10", vehicle: "VH-005", description: "Highway toll charges" },
  { id: "EX-004", category: "Insurance", amount: 45000, date: "2026-07-01", vehicle: "All", description: "Annual insurance premium" },
  { id: "EX-005", category: "Fuel", amount: 10800, date: "2026-07-10", vehicle: "VH-005", description: "Diesel fill-up" },
  { id: "EX-006", category: "Parking", amount: 1200, date: "2026-07-09", vehicle: "VH-001", description: "Overnight parking fee" },
  { id: "EX-007", category: "Maintenance", amount: 12000, date: "2026-07-08", vehicle: "VH-003", description: "Brake service" },
  { id: "EX-008", category: "Salary", amount: 180000, date: "2026-07-01", vehicle: "All", description: "Driver monthly salary" },
];

export const revenueData = [
  { month: "Jan", revenue: 245000, expenses: 180000, profit: 65000 },
  { month: "Feb", revenue: 310000, expenses: 210000, profit: 100000 },
  { month: "Mar", revenue: 280000, expenses: 195000, profit: 85000 },
  { month: "Apr", revenue: 350000, expenses: 230000, profit: 120000 },
  { month: "May", revenue: 290000, expenses: 200000, profit: 90000 },
  { month: "Jun", revenue: 380000, expenses: 250000, profit: 130000 },
  { month: "Jul", revenue: 420000, expenses: 270000, profit: 150000 },
];

export const fuelCostData = [
  { month: "Jan", cost: 85000, efficiency: 4.2 },
  { month: "Feb", cost: 92000, efficiency: 4.1 },
  { month: "Mar", cost: 78000, efficiency: 4.4 },
  { month: "Apr", cost: 95000, efficiency: 4.0 },
  { month: "May", cost: 88000, efficiency: 4.3 },
  { month: "Jun", cost: 102000, efficiency: 3.9 },
  { month: "Jul", cost: 110000, efficiency: 4.1 },
];

export const tripsOverviewData = [
  { month: "Jan", completed: 45, ongoing: 8, failed: 2 },
  { month: "Feb", completed: 52, ongoing: 10, failed: 1 },
  { month: "Mar", completed: 48, ongoing: 7, failed: 3 },
  { month: "Apr", completed: 61, ongoing: 12, failed: 2 },
  { month: "May", completed: 55, ongoing: 9, failed: 1 },
  { month: "Jun", completed: 68, ongoing: 11, failed: 2 },
  { month: "Jul", completed: 72, ongoing: 14, failed: 1 },
];

export const notifications = [
  { id: 1, title: "Vehicle VH-003 needs maintenance", type: "warning", time: "2 hours ago", read: false },
  { id: 2, title: "Trip TR-001 arrived at destination", type: "success", time: "3 hours ago", read: false },
  { id: 3, title: "New driver application received", type: "info", time: "5 hours ago", read: true },
  { id: 4, title: "Fuel alert: VH-002 low fuel level", type: "warning", time: "6 hours ago", read: true },
  { id: 5, title: "License expiry: DR-004 in 30 days", type: "danger", time: "1 day ago", read: true },
];
