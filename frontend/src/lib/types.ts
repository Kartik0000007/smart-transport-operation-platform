export type VehicleStatus = "available" | "on_trip" | "maintenance" | "offline";
export type DriverStatus = "active" | "on_leave" | "offline";
export type TripStatus = "draft" | "approved" | "dispatched" | "in_transit" | "delivered" | "completed";
export type MaintenanceStatus = "pending" | "upcoming" | "completed";
export type Priority = "high" | "medium" | "low";

export interface Vehicle {
  id: string;
  name: string;
  model: string;
  type: string;
  capacity: string;
  registration: string;
  status: VehicleStatus;
  image: string;
  odometer: number;
  fuelType: string;
  lastService: string;
  year?: number;
  engine?: string;
  transmission?: string;
  fuelCapacity?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  license: string;
  safetyScore: number;
  status: DriverStatus;
  tripsCompleted: number;
  experience: string;
  avatar: string;
  rating: number;
  email?: string;
  joinDate?: string;
  address?: string;
}

export interface Trip {
  id: string;
  source: string;
  destination: string;
  vehicle: string;
  driver: string;
  distance: string;
  eta: string;
  cargo: string;
  status: TripStatus;
  startDate: string;
  weight: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicle: string;
  type: string;
  status: MaintenanceStatus;
  scheduledDate: string;
  estimatedCost: number;
  priority: Priority;
  description: string;
}

export interface FuelRecord {
  id: string;
  vehicle: string;
  date: string;
  liters: number;
  cost: number;
  station: string;
  mileage: number;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  vehicle: string;
  description: string;
}

export interface Notification {
  id: number;
  title: string;
  type: string;
  time: string;
  read: boolean;
}
