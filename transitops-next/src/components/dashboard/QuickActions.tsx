"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Truck, UserPlus, Map, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

const actions = [
  {
    label: "Add Vehicle",
    icon: Truck,
    color: "text-blue-600",
    hoverBg: "hover:bg-blue-50",
    hoverBorder: "hover:border-blue-200",
    iconBg: "bg-blue-100",
  },
  {
    label: "Assign Driver",
    icon: UserPlus,
    color: "text-green-600",
    hoverBg: "hover:bg-green-50",
    hoverBorder: "hover:border-green-200",
    iconBg: "bg-green-100",
  },
  {
    label: "Create Trip",
    icon: Map,
    color: "text-purple-600",
    hoverBg: "hover:bg-purple-50",
    hoverBorder: "hover:border-purple-200",
    iconBg: "bg-purple-100",
  },
  {
    label: "Schedule Maintenance",
    icon: Wrench,
    color: "text-amber-600",
    hoverBg: "hover:bg-amber-50",
    hoverBorder: "hover:border-amber-200",
    iconBg: "bg-amber-100",
  },
]

export default function QuickActions() {
  return (
    <Card className="rounded-2xl border-0 bg-white shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon

            return (
              <Button
                key={action.label}
                variant="outline"
                className={cn(
                  "group flex h-auto flex-col items-center gap-2.5 rounded-xl border-gray-100 bg-white py-5 transition-all",
                  action.hoverBg,
                  action.hoverBorder
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                    action.iconBg,
                    "group-hover:scale-110 transition-transform duration-200"
                  )}
                >
                  <Icon className={cn("h-5 w-5", action.color)} />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {action.label}
                </span>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
