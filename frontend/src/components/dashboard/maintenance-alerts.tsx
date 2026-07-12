"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import { Badge } from "@/components/ui/badge";
import { maintenanceRecords } from "@/data/mock-data";
import { Wrench, AlertTriangle, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  pending: <AlertTriangle className="h-4 w-4 text-warning" />,
  upcoming: <Clock className="h-4 w-4 text-primary" />,
  completed: <CheckCircle2 className="h-4 w-4 text-success" />,
};

export function MaintenanceAlerts() {
  return (
    <AnimatedCard delay={0.35} className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-dark mb-0">Maintenance Alerts</h3>
        <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
          View All
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
      <div className="space-y-1">
        {maintenanceRecords.map((record) => (
          <div
            key={record.id}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 shrink-0 transition-transform duration-200 group-hover:scale-105">
              {iconMap[record.status] || <Wrench className="h-4 w-4 text-muted" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-dark truncate">{record.type}</p>
              <p className="text-xs text-muted">
                {record.vehicle} · {record.scheduledDate}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant={record.status === "pending" ? "warning" : record.status === "upcoming" ? "primary" : "success"}>
                {record.status}
              </Badge>
              <span className="text-[11px] text-muted font-medium">{formatCurrency(record.estimatedCost)}</span>
            </div>
          </div>
        ))}
      </div>
    </AnimatedCard>
  );
}
