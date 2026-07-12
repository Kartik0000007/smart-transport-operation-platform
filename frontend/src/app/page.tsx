"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { FuelCostChart } from "@/components/dashboard/fuel-cost-chart";
import { FleetStatusChart } from "@/components/dashboard/fleet-status-chart";
import { RecentTrips } from "@/components/dashboard/recent-trips";
import { MaintenanceAlerts } from "@/components/dashboard/maintenance-alerts";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { TripsOverviewChart } from "@/components/dashboard/trips-overview-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { useAuth } from "@/lib/auth-context";
import { useDashboardStats } from "@/hooks/use-api";
import { motion } from "framer-motion";
import {
  Truck,
  Car,
  Navigation,
  Wrench,
  Users,
  Route,
  DollarSign,
  BarChart3,
} from "lucide-react";
import { Loader2 } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, loading } = useDashboardStats();

  const kpiData = [
    {
      title: "Total Vehicles",
      value: String(stats?.total_vehicles ?? "–"),
      trend: 8.2,
      icon: <Truck className="h-5 w-5" />,
      color: "#2563EB",
      miniData: [{ value: 4 }, { value: 5 }, { value: 6 }, { value: 7 }, { value: 8 }, { value: 9 }, { value: stats?.total_vehicles ?? 10 }],
    },
    {
      title: "Available",
      value: String(stats?.available_vehicles ?? "–"),
      trend: 5.1,
      icon: <Car className="h-5 w-5" />,
      color: "#22C55E",
      miniData: [{ value: 2 }, { value: 3 }, { value: 3 }, { value: 4 }, { value: 3 }, { value: 4 }, { value: stats?.available_vehicles ?? 4 }],
    },
    {
      title: "On Trip",
      value: String(stats?.on_trip_vehicles ?? "–"),
      trend: 12.5,
      icon: <Navigation className="h-5 w-5" />,
      color: "#3B82F6",
      miniData: [{ value: 2 }, { value: 3 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 3 }, { value: stats?.on_trip_vehicles ?? 3 }],
    },
    {
      title: "Maintenance",
      value: String(stats?.maintenance_vehicles ?? "–"),
      trend: -15.0,
      icon: <Wrench className="h-5 w-5" />,
      color: "#F59E0B",
      miniData: [{ value: 3 }, { value: 4 }, { value: 3 }, { value: 2 }, { value: 3 }, { value: 2 }, { value: stats?.maintenance_vehicles ?? 2 }],
    },
    {
      title: "Drivers",
      value: String(stats?.total_drivers ?? "–"),
      trend: 4.0,
      icon: <Users className="h-5 w-5" />,
      color: "#22C55E",
      miniData: [{ value: 5 }, { value: 6 }, { value: 6 }, { value: 7 }, { value: 7 }, { value: 8 }, { value: stats?.total_drivers ?? 8 }],
    },
    {
      title: "Trips Today",
      value: String(stats?.active_trips ?? "–"),
      trend: 22.0,
      icon: <Route className="h-5 w-5" />,
      color: "#3B82F6",
      miniData: [{ value: 8 }, { value: 10 }, { value: 12 }, { value: 11 }, { value: 13 }, { value: 12 }, { value: stats?.active_trips ?? 14 }],
    },
    {
      title: "Revenue",
      value: stats?.monthly_fuel_cost ? `$${(stats.monthly_fuel_cost / 1000).toFixed(0)}K` : "–",
      trend: 10.5,
      icon: <DollarSign className="h-5 w-5" />,
      color: "#22C55E",
      miniData: [{ value: 245 }, { value: 310 }, { value: 280 }, { value: 350 }, { value: 290 }, { value: 380 }, { value: 420 }],
    },
    {
      title: "Fleet Utilization",
      value: stats?.fleet_utilization ? `${stats.fleet_utilization}%` : "–",
      trend: 3.2,
      icon: <BarChart3 className="h-5 w-5" />,
      color: "#3B82F6",
      miniData: [{ value: 65 }, { value: 68 }, { value: 72 }, { value: 70 }, { value: 74 }, { value: 76 }, { value: stats?.fleet_utilization ?? 78 }],
    },
  ];

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="page-header"
        >
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">
              Welcome back{user?.full_name ? `, ${user.full_name}` : ""}! Here&apos;s your fleet overview.
            </p>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-8"
        >
          {kpiData.map((kpi, index) => (
            <KPICard key={kpi.title} {...kpi} delay={index * 0.05} />
          ))}
        </motion.div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">
          <div className="xl:col-span-2">
            <RevenueChart />
          </div>
          <FleetStatusChart />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">
          <div className="xl:col-span-2">
            <FuelCostChart />
          </div>
          <QuickActions />
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">
          <div className="xl:col-span-2">
            <TripsOverviewChart />
          </div>
          <ActivityFeed />
        </div>

        {/* Recent & Alerts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-8">
          <RecentTrips />
          <MaintenanceAlerts />
        </div>
      </div>
    </MainLayout>
  );
}
