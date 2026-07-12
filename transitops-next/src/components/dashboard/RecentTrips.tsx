"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { trips, vehicles, drivers } from "@/lib/data"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700 border-gray-200",
  approved: "bg-blue-100 text-blue-700 border-blue-200",
  dispatched: "bg-indigo-100 text-indigo-700 border-indigo-200",
  in_transit: "bg-amber-100 text-amber-700 border-amber-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
}

function formatStatus(status: string): string {
  return status
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
}

export default function RecentTrips() {
  const recentTrips = [...trips]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <Card className="rounded-2xl border-0 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Recent Trips
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        >
          View All
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="divide-y divide-gray-100">
          {recentTrips.map((trip) => {
            const vehicle = vehicles.find((v) => v.id === trip.vehicleId)
            const driver = drivers.find((d) => d.id === trip.driverId)

            return (
              <div
                key={trip.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex flex-1 items-center gap-3 min-w-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                      <span className="truncate">{trip.origin}</span>
                      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-gray-400" />
                      <span className="truncate">{trip.destination}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
                      <span>{vehicle?.registration ?? "—"}</span>
                      <span className="text-gray-300">·</span>
                      <span>{driver?.name ?? "—"}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                      statusColors[trip.status] ?? statusColors.draft
                    )}
                  >
                    {formatStatus(trip.status)}
                  </Badge>
                  <span className="w-20 text-right text-sm font-semibold text-gray-900">
                    ₹{trip.revenue.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
