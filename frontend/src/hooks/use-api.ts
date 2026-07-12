"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import {
  fleetApi,
  driversApi,
  tripsApi,
  fuelApi,
  maintenanceApi,
  dashboardApi,
  type VehicleResponse,
  type DriverResponse,
  type TripDetailResponse,
  type FuelLogResponse,
  type MaintenanceLogResponse,
  type DashboardStats,
  type FleetStats,
  type DriverStats,
  type TripStats,
  type FuelStats,
  type MaintenanceStats,
} from "@/lib/api";

// ── Generic Fetch Hook ────────────────────────────
function useFetch<T>(
  fetcher: (token?: string) => Promise<T>,
  deps: unknown[] = []
) {
  const { token } = useAuth();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher(token ?? undefined);
      setData(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load";
      setError(msg);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, ...deps]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch, setData };
}

// ── Dashboard ─────────────────────────────────────
export function useDashboardStats() {
  return useFetch<DashboardStats>((t) => dashboardApi.getStats(t));
}

// ── Fleet ─────────────────────────────────────────
export function useVehicles(params?: { vehicle_type?: string; status?: string }) {
  return useFetch<VehicleResponse[]>(
    (t) => fleetApi.list(params, t),
    [params?.vehicle_type, params?.status]
  );
}

export function useFleetStats() {
  return useFetch<FleetStats>((t) => fleetApi.getStats(t));
}

export function useVehicle(id: number | null) {
  const { token } = useAuth();
  const [data, setData] = useState<VehicleResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === null) return;
    setLoading(true);
    fleetApi.get(id, token ?? undefined)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, token]);

  return { data, loading, error };
}

// ── Drivers ───────────────────────────────────────
export function useDrivers(params?: { status?: string }) {
  return useFetch<DriverResponse[]>(
    (t) => driversApi.list(params, t),
    [params?.status]
  );
}

export function useDriverStats() {
  return useFetch<DriverStats>((t) => driversApi.getStats(t));
}

export function useDriver(id: number | null) {
  const { token } = useAuth();
  const [data, setData] = useState<DriverResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === null) return;
    setLoading(true);
    driversApi.get(id, token ?? undefined)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, token]);

  return { data, loading, error };
}

// ── Trips ─────────────────────────────────────────
export function useTrips(params?: { status?: string }) {
  return useFetch<TripDetailResponse[]>(
    (t) => tripsApi.list(params, t),
    [params?.status]
  );
}

export function useTripStats() {
  return useFetch<TripStats>((t) => tripsApi.getStats(t));
}

// ── Fuel ──────────────────────────────────────────
export function useFuelLogs() {
  return useFetch<FuelLogResponse[]>((t) => fuelApi.list(undefined, t));
}

export function useFuelStats() {
  return useFetch<FuelStats>((t) => fuelApi.getStats(t));
}

// ── Maintenance ───────────────────────────────────
export function useMaintenanceLogs(params?: { status?: string }) {
  return useFetch<MaintenanceLogResponse[]>(
    (t) => maintenanceApi.list(params, t),
    [params?.status]
  );
}

export function useMaintenanceStats() {
  return useFetch<MaintenanceStats>((t) => maintenanceApi.getStats(t));
}
