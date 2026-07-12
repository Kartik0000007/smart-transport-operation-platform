"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { maintenanceLogs, vehicles } from "@/lib/data"
import { cn } from "@/lib/utils"
import { AlertTriangle, Clock, CheckCircle } from "lucide-react"

const statusStyles: Record<string, { icon: React.ReactNode; badge: string; dot: string }> = {
  scheduled: {
    icon: <Clock className="h-4 w-4 text-blue-500" />,
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
  in_progress: {
    icon: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    badge: "bg-amber-100 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  overdue: {
    icon: <AlertTriangle className="h-4 w-4 text-red-500" />,
    badge: "bg-red-100 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
  completed: {
    icon: <CheckCircle className="h-4 w-4 text-emerald-500" />,
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
}

function formatMaintenanceType(type: string): string {
  return type
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export default function MaintenanceAlerts() {
  const activeMaintenance = maintenanceLogs.filter(
    (log) => log.status === "scheduled" || log.status === "in_progress" || log.status === "overdue"
  )

  const licenseAlerts = vehicles
    .filter((v) => {
      if (!v.insuranceExpiry) return false
      const daysUntil = Math.ceil(
        (new Date(v.insuranceExpiry).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )
      return daysUntil <= 90
    })
    .slice(0, 3)

  return (
    <Card className="rounded-2xl border-0 bg-white shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Maintenance Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6 space-y-5">
        {/* Active Maintenance */}
        <div className="space-y-3">
          {activeMaintenance.length === 0 && (
            <p className="text-sm text-gray-400">No active maintenance alerts.</p>
          )}
          {activeMaintenance.map((log) => {
            const vehicle = vehicles.find((v) => v.id === log.vehicleId)
            const style = statusStyles[log.status] ?? statusStyles.scheduled

            return (
              <div
                key={log.id}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/50 p-3 transition-colors hover:bg-gray-50"
              >
                <div className="mt-0.5 flex-shrink-0">{style.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-gray-900">
                      {vehicle?.registration ?? "—"}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "flex-shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        style.badge
                      )}
                    >
                      {formatMaintenanceType(log.status)}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {formatMaintenanceType(log.type)}
                  </p>
                  <p className="text-xs text-gray-400">{formatDate(log.date)}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* License Expiry Alerts */}
        {licenseAlerts.length > 0 && (
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              License / Insurance Expiry
            </h4>
            <div className="space-y-2">
              {licenseAlerts.map((vehicle) => {
                const daysUntil = Math.ceil(
                  (new Date(vehicle.insuranceExpiry).getTime() - Date.now()) /
                    (1000 * 60 * 60 * 24)
                )

                return (
                  <div
                    key={vehicle.id}
                    className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50/50 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                      <span className="text-sm font-medium text-gray-900">
                        {vehicle.registration}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        daysUntil <= 30 ? "text-red-600" : "text-amber-600"
                      )}
                    >
                      {daysUntil <= 0 ? "Expired" : `${daysUntil}d left`}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
