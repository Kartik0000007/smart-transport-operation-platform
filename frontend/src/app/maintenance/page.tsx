"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { useMaintenanceLogs, useMaintenanceStats } from "@/hooks/use-api";
import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/utils";
import {
  Plus,
  AlertTriangle,
  Clock,
  CheckCircle2,
  DollarSign,
  Calendar,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

export default function MaintenancePage() {
  const { data: records, loading } = useMaintenanceLogs();
  const { data: stats } = useMaintenanceStats();

  const allRecords = records || [];
  const pendingCount = stats?.upcoming_services ?? allRecords.filter((r) => r.status === "pending" || r.status === "upcoming").length;
  const completedCount = stats?.completed_services ?? allRecords.filter((r) => r.status === "completed").length;
  const totalCost = stats?.total_cost_mtd ?? allRecords.reduce((sum, r) => sum + r.cost, 0);

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Maintenance</h1>
            <p className="page-subtitle">Schedule and track vehicle maintenance</p>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Schedule Maintenance
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Pending", value: pendingCount, icon: <AlertTriangle className="h-5 w-5 text-warning" />, color: "bg-warning/10" },
            { label: "Upcoming", value: allRecords.filter((r) => r.status === "upcoming").length, icon: <Clock className="h-5 w-5 text-primary" />, color: "bg-primary/10" },
            { label: "Completed", value: completedCount, icon: <CheckCircle2 className="h-5 w-5 text-success" />, color: "bg-success/10" },
            { label: "Total Cost", value: `$${(totalCost / 1000).toFixed(0)}K`, icon: <DollarSign className="h-5 w-5 text-primary" />, color: "bg-primary/10" },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-5">
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-dark">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        )}

        {/* Timeline */}
        {!loading && (
        <AnimatedCard delay={0.2} className="p-6 mb-8">
          <h3 className="section-title">Maintenance Timeline</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-6">
              {allRecords.map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="relative flex gap-4"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 z-10 ${
                    record.status === "pending" ? "bg-warning/10" :
                    record.status === "upcoming" ? "bg-primary/10" : "bg-success/10"
                  }`}>
                    {record.status === "pending" ? (
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    ) : record.status === "upcoming" ? (
                      <Clock className="h-5 w-5 text-primary" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                  <div className="flex-1 p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-dark">{record.service_type}</p>
                        <p className="text-xs text-muted">{record.vehicle_name || `Vehicle #${record.vehicle_id}`} · {record.notes || record.workshop || "No details"}</p>
                      </div>
                      <StatusBadge status={record.status} />
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted">
                        <Calendar className="h-3.5 w-3.5" />
                        {record.service_date || "TBD"}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted">
                        <DollarSign className="h-3.5 w-3.5" />
                        {formatCurrency(record.cost)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedCard>
        )}

        {/* Maintenance Table */}
        {!loading && (
        <AnimatedCard delay={0.3} className="overflow-hidden p-0">
          <div className="p-6 border-b border-border/50 flex items-center justify-between">
            <h3 className="section-title mb-0">All Maintenance Records</h3>
            <Button variant="outline" size="sm">
              <ArrowUpRight className="h-4 w-4" />
              Export
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Vehicle</th>
                  <th>Workshop</th>
                  <th>Scheduled</th>
                  <th>Cost</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {allRecords.map((record, index) => (
                  <motion.tr
                    key={record.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="font-mono text-xs text-muted">MT-{String(record.id).padStart(3, "0")}</td>
                    <td className="font-semibold text-dark">{record.service_type}</td>
                    <td className="text-muted">{record.vehicle_name || `Vehicle #${record.vehicle_id}`}</td>
                    <td className="text-muted text-xs">{record.workshop || "–"}</td>
                    <td className="text-muted text-xs">{record.service_date || "TBD"}</td>
                    <td className="font-semibold">{formatCurrency(record.cost)}</td>
                    <td><StatusBadge status={record.status} /></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedCard>
        )}
      </div>
    </MainLayout>
  );
}
