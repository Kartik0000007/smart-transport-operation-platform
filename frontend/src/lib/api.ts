const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

interface ApiOptions {
  method?: string;
  body?: unknown;
  token?: string;
}

export class ApiError extends Error {
  status: number;
  detail: string;
  constructor(status: number, detail: string) {
    super(detail);
    this.status = status;
    this.detail = detail;
  }
}

export async function apiFetch<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const { method = "GET", body, token } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const data = await res.json();

  if (!res.ok) {
    throw new ApiError(res.status, data.detail || "Something went wrong");
  }

  return data as T;
}

// ── Auth ──────────────────────────────────────────
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  full_name?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface UserResponse {
  id: number;
  email: string;
  full_name: string | null;
  is_active: boolean;
}

export const authApi = {
  login: (payload: LoginPayload) =>
    apiFetch<TokenResponse>("/api/auth/login", { method: "POST", body: payload }),
  register: (payload: RegisterPayload) =>
    apiFetch<UserResponse>("/api/auth/register", { method: "POST", body: payload }),
};

// ── Dashboard ─────────────────────────────────────
export interface DashboardStats {
  total_vehicles: number;
  available_vehicles: number;
  on_trip_vehicles: number;
  maintenance_vehicles: number;
  total_drivers: number;
  active_drivers: number;
  active_trips: number;
  fleet_utilization: number;
  monthly_fuel_cost: number;
  avg_fuel_efficiency: number;
  upcoming_maintenance: number;
}

export const dashboardApi = {
  getStats: (token?: string) =>
    apiFetch<DashboardStats>("/api/dashboard/stats", { token }),
};

// ── Fleet ─────────────────────────────────────────
export interface VehicleResponse {
  id: number;
  registration: string;
  name: string;
  model: string | null;
  vehicle_type: string;
  capacity_kg: number;
  odometer_km: number;
  status: string;
  fuel_level_percent: number;
  created_at: string;
}

export interface FleetStats {
  total_fleet: number;
  active_trucks: number;
  in_maintenance: number;
  on_road_trips: number;
}

export const fleetApi = {
  list: (params?: { vehicle_type?: string; status?: string; skip?: number; limit?: number }, token?: string) => {
    const query = new URLSearchParams();
    if (params?.vehicle_type) query.set("vehicle_type", params.vehicle_type);
    if (params?.status) query.set("status", params.status);
    if (params?.skip !== undefined) query.set("skip", String(params.skip));
    if (params?.limit !== undefined) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<VehicleResponse[]>(`/api/fleet/${qs ? `?${qs}` : ""}`, { token });
  },
  get: (id: number, token?: string) =>
    apiFetch<VehicleResponse>(`/api/fleet/${id}`, { token }),
  create: (payload: Omit<VehicleResponse, "id" | "created_at">, token?: string) =>
    apiFetch<VehicleResponse>("/api/fleet/", { method: "POST", body: payload, token }),
  update: (id: number, payload: Partial<VehicleResponse>, token?: string) =>
    apiFetch<VehicleResponse>(`/api/fleet/${id}`, { method: "PUT", body: payload, token }),
  delete: (id: number, token?: string) =>
    apiFetch<void>(`/api/fleet/${id}`, { method: "DELETE", token }),
  getStats: (token?: string) =>
    apiFetch<FleetStats>("/api/fleet/stats", { token }),
};

// ── Drivers ───────────────────────────────────────
export interface DriverResponse {
  id: number;
  first_name: string;
  last_name: string;
  license_number: string;
  phone: string | null;
  email: string | null;
  role: string | null;
  safety_score: number;
  experience_years: number;
  status: string;
  total_trips: number;
  accidents: number;
  efficiency_percent: number;
  created_at: string;
}

export interface DriverStats {
  total_drivers: number;
  active_drivers: number;
  avg_safety_score: number;
}

export const driversApi = {
  list: (params?: { status?: string; skip?: number; limit?: number }, token?: string) => {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.skip !== undefined) query.set("skip", String(params.skip));
    if (params?.limit !== undefined) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<DriverResponse[]>(`/api/drivers/${qs ? `?${qs}` : ""}`, { token });
  },
  get: (id: number, token?: string) =>
    apiFetch<DriverResponse>(`/api/drivers/${id}`, { token }),
  create: (payload: Omit<DriverResponse, "id" | "created_at">, token?: string) =>
    apiFetch<DriverResponse>("/api/drivers/", { method: "POST", body: payload, token }),
  update: (id: number, payload: Partial<DriverResponse>, token?: string) =>
    apiFetch<DriverResponse>(`/api/drivers/${id}`, { method: "PUT", body: payload, token }),
  delete: (id: number, token?: string) =>
    apiFetch<void>(`/api/drivers/${id}`, { method: "DELETE", token }),
  getStats: (token?: string) =>
    apiFetch<DriverStats>("/api/drivers/stats", { token }),
};

// ── Trips ─────────────────────────────────────────
export interface TripResponse {
  id: number;
  trip_code: string;
  vehicle_id: number | null;
  driver_id: number | null;
  source_location: string;
  destination_location: string;
  cargo_category: string | null;
  cargo_weight_kg: number;
  special_instructions: string | null;
  pickup_date: string | null;
  dropoff_date: string | null;
  estimated_distance_km: number;
  status: string;
  current_speed_kmh: number;
  progress_percent: number;
  created_at: string;
}

export interface TripDetailResponse extends TripResponse {
  vehicle_name: string | null;
  vehicle_registration: string | null;
  driver_name: string | null;
}

export interface TripStats {
  total_trips: number;
  active_trips: number;
  completed_trips: number;
  delayed_trips: number;
}

export interface TripCreatePayload {
  trip_code: string;
  source_location: string;
  destination_location: string;
  cargo_category?: string;
  cargo_weight_kg?: number;
  special_instructions?: string;
  pickup_date?: string;
  dropoff_date?: string;
  estimated_distance_km?: number;
  status?: string;
  vehicle_id?: number;
  driver_id?: number;
}

export const tripsApi = {
  list: (params?: { status?: string; skip?: number; limit?: number }, token?: string) => {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.skip !== undefined) query.set("skip", String(params.skip));
    if (params?.limit !== undefined) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<TripDetailResponse[]>(`/api/trips/${qs ? `?${qs}` : ""}`, { token });
  },
  get: (id: number, token?: string) =>
    apiFetch<TripDetailResponse>(`/api/trips/${id}`, { token }),
  create: (payload: TripCreatePayload, token?: string) =>
    apiFetch<TripResponse>("/api/trips/", { method: "POST", body: payload, token }),
  update: (id: number, payload: Partial<TripCreatePayload>, token?: string) =>
    apiFetch<TripResponse>(`/api/trips/${id}`, { method: "PUT", body: payload, token }),
  delete: (id: number, token?: string) =>
    apiFetch<void>(`/api/trips/${id}`, { method: "DELETE", token }),
  getStats: (token?: string) =>
    apiFetch<TripStats>("/api/trips/stats", { token }),
};

// ── Fuel ──────────────────────────────────────────
export interface FuelLogResponse {
  id: number;
  vehicle_id: number;
  driver_id: number | null;
  station_name: string | null;
  quantity_litres: number;
  price_total: number;
  fuel_date: string | null;
  vehicle_registration: string | null;
  driver_name: string | null;
}

export interface FuelStats {
  monthly_fuel_cost: number;
  avg_efficiency: number;
  total_volume: number;
}

export interface FuelLogCreatePayload {
  vehicle_id: number;
  driver_id?: number;
  station_name?: string;
  quantity_litres: number;
  price_total: number;
  fuel_date?: string;
}

export const fuelApi = {
  list: (params?: { skip?: number; limit?: number }, token?: string) => {
    const query = new URLSearchParams();
    if (params?.skip !== undefined) query.set("skip", String(params.skip));
    if (params?.limit !== undefined) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<FuelLogResponse[]>(`/api/fuel/${qs ? `?${qs}` : ""}`, { token });
  },
  create: (payload: FuelLogCreatePayload, token?: string) =>
    apiFetch<FuelLogResponse>("/api/fuel/", { method: "POST", body: payload, token }),
  delete: (id: number, token?: string) =>
    apiFetch<void>(`/api/fuel/${id}`, { method: "DELETE", token }),
  getStats: (token?: string) =>
    apiFetch<FuelStats>("/api/fuel/stats", { token }),
};

// ── Maintenance ───────────────────────────────────
export interface MaintenanceLogResponse {
  id: number;
  vehicle_id: number;
  service_type: string;
  workshop: string | null;
  cost: number;
  service_date: string | null;
  status: string;
  notes: string | null;
  vehicle_name: string | null;
  vehicle_model: string | null;
  created_at: string;
}

export interface MaintenanceStats {
  upcoming_services: number;
  completed_services: number;
  total_cost_mtd: number;
}

export interface MaintenanceCreatePayload {
  vehicle_id: number;
  service_type: string;
  workshop?: string;
  cost?: number;
  service_date?: string;
  status?: string;
  notes?: string;
}

export const maintenanceApi = {
  list: (params?: { status?: string; skip?: number; limit?: number }, token?: string) => {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.skip !== undefined) query.set("skip", String(params.skip));
    if (params?.limit !== undefined) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<MaintenanceLogResponse[]>(`/api/maintenance/${qs ? `?${qs}` : ""}`, { token });
  },
  get: (id: number, token?: string) =>
    apiFetch<MaintenanceLogResponse>(`/api/maintenance/${id}`, { token }),
  create: (payload: MaintenanceCreatePayload, token?: string) =>
    apiFetch<MaintenanceLogResponse>("/api/maintenance/", { method: "POST", body: payload, token }),
  update: (id: number, payload: Partial<MaintenanceCreatePayload>, token?: string) =>
    apiFetch<MaintenanceLogResponse>(`/api/maintenance/${id}`, { method: "PUT", body: payload, token }),
  delete: (id: number, token?: string) =>
    apiFetch<void>(`/api/maintenance/${id}`, { method: "DELETE", token }),
  getStats: (token?: string) =>
    apiFetch<MaintenanceStats>("/api/maintenance/stats", { token }),
};
