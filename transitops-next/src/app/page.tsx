"use client";

import AppShell from "@/components/layout/AppShell";
import KpiCard from "@/components/dashboard/KpiCard";
import FleetStatusChart from "@/components/dashboard/FleetStatusChart";
import MonthlyRevenueChart from "@/components/dashboard/MonthlyRevenueChart";
import FuelCostChart from "@/components/dashboard/FuelCostChart";
import RecentTrips from "@/components/dashboard/RecentTrips";
import MaintenanceAlerts from "@/components/dashboard/MaintenanceAlerts";
import QuickActions from "@/components/dashboard/QuickActions";
import { dashboardStats } from "@/lib/data";
import {
  Truck,
  MapPin,
  Users,
  Fuel,
  Wrench,
  IndianRupee,
  TrendingUp,
  Activity,
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function DashboardPage() {
  const stats = dashboardStats;

  const kpiCards = [
    {
      title: "Total Vehicles",
      value: stats.totalVehicles,
      change: 2,
      color: "blue" as const,
      icon: Truck,
    },
    {
      title: "Available",
      value: stats.availableVehicles,
      change: 1,
      color: "green" as const,
      icon: Activity,
    },
    {
      title: "On Trip",
      value: stats.vehiclesOnTrip,
      change: -1,
      color: "amber" as const,
      icon: MapPin,
    },
    {
      title: "Maintenance",
      value: stats.maintenanceVehicles,
      change: 0,
      color: "red" as const,
      icon: Wrench,
    },
    {
      title: "Drivers",
      value: stats.totalDrivers,
      change: 1,
      color: "purple" as const,
      icon: Users,
    },
    {
      title: "Trips Today",
      value: stats.tripsToday,
      change: 3,
      color: "blue" as const,
      icon: MapPin,
    },
    {
      title: "Revenue",
      value: stats.monthlyRevenue,
      change: 12,
      color: "green" as const,
      icon: IndianRupee,
    },
    {
      title: "Fleet Utilization",
      value: `${stats.fleetUtilization}%`,
      change: 5,
      color: "amber" as const,
      icon: TrendingUp,
    },
  ];

  return (
    <AppShell>
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, John. Here&apos;s your fleet overview.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((kpi) => (
            <motion.div key={kpi.title} variants={itemVariants}>
              <KpiCard
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                color={kpi.color}
                icon={kpi.icon}
              />
            </motion.div>
          ))}
        </div>

        <motion.div variants={itemVariants}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FleetStatusChart />
            <MonthlyRevenueChart />
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentTrips />
            </div>
            <div className="space-y-6">
              <QuickActions />
              <MaintenanceAlerts />
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <FuelCostChart />
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
