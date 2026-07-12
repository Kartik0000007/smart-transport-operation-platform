"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { trips, vehicles, drivers } from "@/lib/data"
import AppShell from "@/components/layout/AppShell"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Truck,
  User,
  Clock,
  Package,
  ArrowRight,
  Plus,
  Filter,
  ChevronRight,
} from "lucide-react"

const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  approved: "bg-blue-50 text-blue-700",
  dispatched: "bg-indigo-50 text-indigo-700",
  in_transit: "bg-amber-50 text-amber-700",
  delivered: "bg-green-50 text-green-700",
  completed: "bg-emerald-50 text-emerald-700",
}

const statusLabels: Record<string, string> = {
  draft: "Draft",
  approved: "Approved",
  dispatched: "Dispatched",
  in_transit: "In Transit",
  delivered: "Delivered",
  completed: "Completed",
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
}

function formatRevenue(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`
}

export default function TripsPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredTrips =
    activeTab === "all"
      ? trips
      : trips.filter((trip) => trip.status === activeTab)

  const totalTrips = trips.length
  const inTransitTrips = trips.filter((t) => t.status === "in_transit").length
  const completedTrips = trips.filter((t) => t.status === "completed").length
  const todayTrips = trips.filter(
    (t) => new Date(t.departureDate).toDateString() === new Date().toDateString()
  ).length

  const stats = [
    { label: "Total", value: totalTrips, color: "text-gray-900" },
    { label: "In Transit", value: inTransitTrips, color: "text-amber-600" },
    { label: "Completed", value: completedTrips, color: "text-emerald-600" },
    { label: "Today", value: todayTrips, color: "text-blue-600" },
  ]

  const tabs = [
    { value: "all", label: "All" },
    { value: "draft", label: "Draft" },
    { value: "approved", label: "Approved" },
    { value: "dispatched", label: "Dispatched" },
    { value: "in_transit", label: "In Transit" },
    { value: "delivered", label: "Delivered" },
    { value: "completed", label: "Completed" },
  ]

  return (
    <AppShell>
      <div className="min-h-screen bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                Trip Management
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Monitor and manage all transport operations
              </p>
            </div>
            <Button className="gap-2 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Create Trip
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  {stat.label}
                </p>
                <p className={cn("mt-1 text-2xl font-bold", stat.color)}>
                  {stat.value}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mb-8"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="h-auto gap-1 rounded-xl bg-white p-1 shadow-sm ring-1 ring-gray-200">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Trip Cards Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTrips.map((trip) => {
              const vehicle = vehicles.find((v) => v.id === trip.vehicleId)
              const driver = drivers.find((d) => d.id === trip.driverId)

              return (
                <motion.div key={trip.id} variants={item}>
                  <Card className="group relative overflow-hidden rounded-2xl border-gray-200 shadow-sm transition-shadow hover:shadow-md">
                    <CardContent className="p-6">
                      {/* Status Badge */}
                      <div className="mb-4 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100">
                            <MapPin className="h-4 w-4 text-gray-500" />
                          </div>
                          <span className="text-xs font-medium text-gray-400">
                            {trip.id}
                          </span>
                        </div>
                        <Badge
                          className={cn(
                            "rounded-full border-0 px-2.5 py-0.5 text-xs font-medium",
                            statusColors[trip.status] ?? "bg-gray-100 text-gray-700"
                          )}
                        >
                          {statusLabels[trip.status] ?? trip.status}
                        </Badge>
                      </div>

                      {/* Route */}
                      <div className="mb-5">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-900">
                            {trip.origin.city}
                          </span>
                          <ArrowRight className="h-4 w-4 text-gray-300" />
                          <span className="text-sm font-semibold text-gray-900">
                            {trip.destination.city}
                          </span>
                        </div>
                        {/* Route line */}
                        <div className="relative mt-3 flex items-center">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <div className="mx-1 flex-1 border-t-2 border-dashed border-gray-200" />
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </div>
                      </div>

                      {/* Info Grid */}
                      <div className="mb-5 grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
                          <Truck className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-xs text-gray-600">
                            {vehicle?.registration ?? "N/A"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
                          <User className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-xs text-gray-600">
                            {driver?.name ?? "Unassigned"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
                          <Clock className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-xs text-gray-600">
                            {new Date(trip.departureDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
                          <Package className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-xs text-gray-600">
                            {trip.cargo.type} · {trip.cargo.weight}t
                          </span>
                        </div>
                      </div>

                      {/* Distance & Revenue */}
                      <div className="mb-5 flex items-center justify-between border-t border-gray-100 pt-4">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                            Distance
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-gray-900">
                            {trip.distance.toLocaleString()} km
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                            Revenue
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-gray-900">
                            {formatRevenue(trip.revenue)}
                          </p>
                        </div>
                      </div>

                      {/* View Details */}
                      <Button
                        variant="ghost"
                        className="w-full justify-between rounded-xl bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100"
                      >
                        View Details
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Empty State */}
          {filteredTrips.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-20 flex flex-col items-center justify-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                <Filter className="h-7 w-7 text-gray-400" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                No trips found
              </h3>
              <p className="mt-1 max-w-sm text-sm text-gray-500">
                No trips match the current filter. Try selecting a different status or create a new trip.
              </p>
              <Button className="mt-6 gap-2 bg-emerald-600 text-white hover:bg-emerald-700">
                <Plus className="h-4 w-4" />
                Create Trip
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
