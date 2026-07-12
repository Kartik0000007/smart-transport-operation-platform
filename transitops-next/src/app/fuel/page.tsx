"use client";

import { useState, useMemo } from "react";
import { fuelLogs, vehicles, type FuelLog } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Fuel,
  TrendingUp,
  TrendingDown,
  Droplets,
  Plus,
  Download,
  Filter,
  DollarSign,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";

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

const fuelTypeBadgeConfig: Record<string, { className: string }> = {
  Diesel: {
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  },
  CNG: {
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  },
};

const PIE_COLORS: Record<string, string> = {
  Diesel: "#D97706",
  CNG: "#059669",
};

function getVehicleRegistration(vehicleId: string): string {
  const vehicle = vehicles.find((v) => v.id === vehicleId);
  return vehicle ? vehicle.registration : "Unknown";
}

function formatCurrency(amount: number): string {
  return "$" + amount.toLocaleString("en-IN");
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function FuelPage() {
  const [vehicleFilter, setVehicleFilter] = useState("all");
  const [fuelTypeFilter, setFuelTypeFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const stats = useMemo(() => {
    const totalCost = fuelLogs.reduce((sum, log) => sum + log.totalCost, 0);
    const totalLiters = fuelLogs.reduce((sum, log) => sum + log.liters, 0);
    const avgCostPerLiter = totalLiters > 0 ? totalCost / totalLiters : 0;
    const totalDistance = fuelLogs.reduce((sum, log, i) => {
      if (i < fuelLogs.length - 1) {
        return sum + Math.abs(fuelLogs[i + 1].odometer - log.odometer);
      }
      return sum;
    }, 0);
    const efficiency = totalLiters > 0 ? (totalDistance / totalLiters).toFixed(1) : "8.2";
    return { totalCost, totalLiters, avgCostPerLiter, efficiency };
  }, []);

  const monthlyData = useMemo(() => {
    const grouped: Record<string, number> = {};
    fuelLogs.forEach((log) => {
      const d = new Date(log.date);
      const key = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
      grouped[key] = (grouped[key] || 0) + log.liters;
    });
    return Object.entries(grouped)
      .map(([month, liters]) => ({ month, liters }))
      .sort((a, b) => {
        const aDate = new Date(a.month);
        const bDate = new Date(b.month);
        return aDate.getTime() - bDate.getTime();
      });
  }, []);

  const fuelByTypeData = useMemo(() => {
    const grouped: Record<string, number> = {};
    fuelLogs.forEach((log) => {
      grouped[log.fuelType] = (grouped[log.fuelType] || 0) + log.liters;
    });
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, []);

  const filteredLogs = useMemo(() => {
    return fuelLogs.filter((log) => {
      if (vehicleFilter !== "all" && log.vehicleId !== vehicleFilter) return false;
      if (fuelTypeFilter !== "all" && log.fuelType !== fuelTypeFilter) return false;
      if (dateFrom && log.date < dateFrom) return false;
      if (dateTo && log.date > dateTo) return false;
      return true;
    });
  }, [vehicleFilter, fuelTypeFilter, dateFrom, dateTo]);

  return (
    <AppShell>
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Fuel Management
              </h1>
              <p className="text-muted-foreground">
                Track fuel consumption, costs, and efficiency across your fleet.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button>
                <Plus className="h-4 w-4" />
                Log Fuel
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-950">
                  <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  12.4%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  {formatCurrency(stats.totalCost)}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Total Fuel Cost
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950">
                  <Fuel className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  8.2%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  {stats.totalLiters.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Total Liters
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950">
                  <TrendingDown className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-red-500">
                  <TrendingDown className="h-3.5 w-3.5" />
                  2.1%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  ${stats.avgCostPerLiter.toFixed(2)}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Avg Cost / Liter
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950">
                  <Droplets className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  3.6%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  {stats.efficiency} km/L
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Fleet Efficiency
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Row */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {/* Bar Chart */}
          <Card className="rounded-2xl lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Monthly Fuel Consumption
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Liters consumed per month
              </p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyData}
                    margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#E5E7EB"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7280", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7280", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                        fontSize: "13px",
                      }}
                      formatter={(value: number) => [
                        `${value.toLocaleString("en-IN")} L`,
                        "Liters",
                      ]}
                    />
                    <Bar
                      dataKey="liters"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Pie Chart */}
          <Card className="rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Fuel by Type
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Consumption breakdown
              </p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex h-[220px] items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={fuelByTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {fuelByTypeData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={PIE_COLORS[entry.name] || "#6B7280"}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                        fontSize: "13px",
                      }}
                      formatter={(value: number) => [
                        `${value.toLocaleString("en-IN")} L`,
                        "Liters",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex items-center justify-center gap-6">
                {fuelByTypeData.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: PIE_COLORS[entry.name] || "#6B7280",
                      }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {entry.name}
                    </span>
                    <span className="text-sm font-semibold">
                      {entry.value.toLocaleString("en-IN")} L
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filter Controls */}
        <motion.div variants={itemVariants}>
          <Card className="rounded-2xl">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Filter className="h-4 w-4" />
                  Filters
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-[160px]"
                    placeholder="From"
                  />
                  <span className="text-sm text-muted-foreground">to</span>
                  <Input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-[160px]"
                    placeholder="To"
                  />
                </div>
                <Select value={vehicleFilter} onValueChange={setVehicleFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Vehicles</SelectItem>
                    {vehicles.map((v) => (
                      <SelectItem key={v.id} value={v.id}>
                        {v.registration}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={fuelTypeFilter} onValueChange={setFuelTypeFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Fuel Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="CNG">CNG</SelectItem>
                  </SelectContent>
                </Select>
                {(vehicleFilter !== "all" ||
                  fuelTypeFilter !== "all" ||
                  dateFrom ||
                  dateTo) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setVehicleFilter("all");
                      setFuelTypeFilter("all");
                      setDateFrom("");
                      setDateTo("");
                    }}
                  >
                    Clear All
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Fuel Logs Table */}
        <motion.div variants={itemVariants}>
          <Card className="rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Date
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Vehicle
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Fuel Type
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Liters
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Cost / Liter
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Total Cost
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Odometer
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log) => {
                    const badgeConfig = fuelTypeBadgeConfig[log.fuelType];
                    return (
                      <tr
                        key={log.id}
                        className="border-b transition-colors hover:bg-muted/30 last:border-0"
                      >
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-muted-foreground">
                            {formatDate(log.date)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-mono text-sm font-semibold tracking-wide text-foreground">
                            {getVehicleRegistration(log.vehicleId)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <Badge
                            variant="outline"
                            className={cn("font-medium", badgeConfig?.className)}
                          >
                            {log.fuelType}
                          </Badge>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-medium text-foreground">
                            {log.liters.toLocaleString("en-IN")} L
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-foreground">
                            ${log.costPerLiter.toFixed(1)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-medium text-foreground">
                            {formatCurrency(log.totalCost)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-mono text-sm text-foreground">
                            {log.odometer.toLocaleString("en-IN")} km
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLogs.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No fuel logs found matching the filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {filteredLogs.length}
                </span>{" "}
                of{" "}
                <span className="font-medium text-foreground">
                  {fuelLogs.length}
                </span>{" "}
                fuel logs
              </p>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
