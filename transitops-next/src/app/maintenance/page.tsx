"use client";

import { useState, useMemo } from "react";
import { maintenanceLogs, vehicles } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Wrench,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  DollarSign,
  Filter,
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

const maintenanceTypeMap: Record<string, string> = {
  oil_change: "Oil Change",
  tire_replacement: "Tire Replacement",
  engine_repair: "Engine Repair",
  brake_service: "Brake Service",
  inspection: "Inspection",
};

const statusConfig: Record<string, { label: string; className: string; dot: string }> = {
  scheduled: {
    label: "Scheduled",
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
    dot: "bg-blue-500",
  },
  in_progress: {
    label: "In Progress",
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
    dot: "bg-amber-500",
  },
  completed: {
    label: "Completed",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
    dot: "bg-emerald-500",
  },
};

function getVehicleRegistration(vehicleId: string): string {
  const vehicle = vehicles.find((v) => v.id === vehicleId);
  return vehicle ? vehicle.registration : "Unknown";
}

function formatCurrency(amount: number): string {
  return "$" + amount.toLocaleString("en-IN");
}

export default function MaintenancePage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredLogs = useMemo(() => {
    if (activeTab === "all") return maintenanceLogs;
    return maintenanceLogs.filter((log) => log.status === activeTab);
  }, [activeTab]);

  const stats = useMemo(() => {
    const scheduled = maintenanceLogs.filter((l) => l.status === "scheduled").length;
    const inProgress = maintenanceLogs.filter((l) => l.status === "in_progress").length;
    const completed = maintenanceLogs.filter((l) => l.status === "completed").length;
    const totalCost = maintenanceLogs.reduce((sum, l) => sum + l.cost, 0);
    return { scheduled, inProgress, completed, totalCost, total: maintenanceLogs.length };
  }, []);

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
                Maintenance Management
              </h1>
              <p className="text-muted-foreground">
                Track vehicle maintenance schedules, costs, and service history.
              </p>
            </div>
            <Button>
              <Plus className="h-4 w-4" />
              Schedule Maintenance
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-950">
                  <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-2xl font-bold">{stats.scheduled}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground">Scheduled</p>
              <Progress
                value={stats.total > 0 ? (stats.scheduled / stats.total) * 100 : 0}
                className="mt-2 h-1.5"
              />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950">
                  <Wrench className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <span className="text-2xl font-bold">{stats.inProgress}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground">In Progress</p>
              <Progress
                value={stats.total > 0 ? (stats.inProgress / stats.total) * 100 : 0}
                className="mt-2 h-1.5"
              />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950">
                  <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-2xl font-bold">{stats.completed}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground">Completed</p>
              <Progress
                value={stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}
                className="mt-2 h-1.5"
              />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950">
                  <DollarSign className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                </div>
                <span className="text-2xl font-bold">{formatCurrency(stats.totalCost)}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground">Total Cost</p>
              <Progress
                value={100}
                className="mt-2 h-1.5"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={itemVariants}>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Maintenance Table */}
        <motion.div variants={itemVariants}>
          <Card className="rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Vehicle
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Type
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Date
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Cost
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Status
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log) => {
                    const config = statusConfig[log.status];
                    return (
                      <tr
                        key={log.id}
                        className="border-b transition-colors hover:bg-muted/30 last:border-0"
                      >
                        <td className="h-14 px-4 align-middle">
                          <span className="font-mono text-sm font-semibold tracking-wide text-foreground">
                            {getVehicleRegistration(log.vehicleId)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-foreground">
                            {maintenanceTypeMap[log.type] ?? log.type}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-muted-foreground">{log.date}</span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-medium text-foreground">
                            {formatCurrency(log.cost)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <Badge
                            variant="outline"
                            className={cn("font-medium", config.className)}
                          >
                            {config.label}
                          </Badge>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="max-w-xs truncate text-sm text-muted-foreground">
                            {log.description}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan={6} className="h-24 text-center text-muted-foreground">
                        No maintenance logs found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Maintenance Timeline */}
        <motion.div variants={itemVariants}>
          <h2 className="mb-4 text-lg font-semibold tracking-tight">
            Maintenance Timeline
          </h2>
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="relative space-y-0">
                {maintenanceLogs
                  .slice()
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((log, index) => {
                    const config = statusConfig[log.status];
                    const isLast = index === maintenanceLogs.length - 1;
                    return (
                      <motion.div
                        key={log.id}
                        variants={itemVariants}
                        className="relative flex gap-4 pb-6"
                      >
                        {/* Timeline line */}
                        {!isLast && (
                          <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
                        )}
                        {/* Timeline dot */}
                        <div className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
                          <div
                            className={cn(
                              "h-3 w-3 rounded-full ring-4 ring-background",
                              config.dot
                            )}
                          />
                        </div>
                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-semibold text-foreground">
                                {getVehicleRegistration(log.vehicleId)}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                &middot;
                              </span>
                              <span className="text-sm font-medium text-foreground">
                                {maintenanceTypeMap[log.type] ?? log.type}
                              </span>
                            </div>
                            <Badge
                              variant="outline"
                              className={cn("text-xs font-medium", config.className)}
                            >
                              {config.label}
                            </Badge>
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {log.date}
                            </span>
                            <span>{formatCurrency(log.cost)}</span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {log.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
