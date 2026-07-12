"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { ProgressBar } from "@/components/ui/progress-bar";
import { motion, AnimatePresence } from "framer-motion";
import { vehicles } from "@/data/mock-data";
import {
  Plus,
  Download,
  Eye,
  Edit,
  MoreHorizontal,
  Truck,
  ChevronLeft,
  ChevronRight,
  X,
  Gauge,
  Fuel,
  Calendar,
  FileText,
  Route,
  Wrench,
} from "lucide-react";
import { useState } from "react";

const statusFilters = ["All", "Available", "On Trip", "Maintenance", "Offline"];

const statusColors: Record<string, string> = {
  available: "text-success",
  on_trip: "text-primary",
  maintenance: "text-warning",
  offline: "text-danger",
};

export default function FleetPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<typeof vehicles[0] | null>(null);

  const filteredVehicles = vehicles.filter((v) => {
    const matchesFilter =
      activeFilter === "All" ||
      v.status.replace("_", " ").toUpperCase() === activeFilter.toUpperCase();
    const matchesSearch =
      searchQuery === "" ||
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.registration.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Fleet Management</h1>
            <p className="page-subtitle">Manage and monitor your entire vehicle fleet</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Add Vehicle
            </Button>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Fleet", value: "10", color: "text-primary", icon: <Truck className="h-5 w-5 text-primary" /> },
            { label: "Available", value: "4", color: "text-success", icon: <Gauge className="h-5 w-5 text-success" /> },
            { label: "On Trip", value: "3", color: "text-primary", icon: <Route className="h-5 w-5 text-primary" /> },
            { label: "In Service", value: "3", color: "text-warning", icon: <Wrench className="h-5 w-5 text-warning" /> },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Filters */}
        <AnimatedCard delay={0.2} className="p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1 w-full sm:w-auto">
              <SearchInput
                placeholder="Search by name or registration..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {statusFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`filter-pill ${activeFilter === filter ? "filter-pill-active" : "filter-pill-inactive"}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Table */}
        <AnimatedCard delay={0.25} className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th className="hidden md:table-cell">Registration</th>
                  <th className="hidden lg:table-cell">Type</th>
                  <th>Capacity</th>
                  <th className="hidden lg:table-cell">Odometer</th>
                  <th>Status</th>
                  <th className="hidden sm:table-cell">Last Service</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVehicles.map((vehicle, index) => (
                  <motion.tr
                    key={vehicle.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.3 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedVehicle(vehicle)}
                  >
                    <td>
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${statusColors[vehicle.status] || ""}`} style={{ backgroundColor: `${vehicle.status === "available" ? "#22C55E" : vehicle.status === "on_trip" ? "#2563EB" : vehicle.status === "maintenance" ? "#F59E0B" : "#EF4444"}10` }}>
                          <Truck className="h-5 w-5" style={{ color: vehicle.status === "available" ? "#22C55E" : vehicle.status === "on_trip" ? "#2563EB" : vehicle.status === "maintenance" ? "#F59E0B" : "#EF4444" }} />
                        </div>
                        <div>
                          <p className="font-semibold text-dark">{vehicle.name}</p>
                          <p className="text-xs text-muted">{vehicle.model} · {vehicle.fuelType}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className="font-mono text-xs bg-gray-100 px-2.5 py-1 rounded-lg">
                        {vehicle.registration}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell text-muted text-sm">{vehicle.type}</td>
                    <td className="font-semibold text-sm">{vehicle.capacity}</td>
                    <td className="hidden lg:table-cell text-muted font-mono text-xs">
                      {vehicle.odometer.toLocaleString()} km
                    </td>
                    <td>
                      <StatusBadge status={vehicle.status} />
                    </td>
                    <td className="hidden sm:table-cell text-muted text-xs">{vehicle.lastService}</td>
                    <td>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedVehicle(vehicle); }}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-muted hover:text-dark transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-muted hover:text-dark transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-muted hover:text-dark transition-colors">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-border/50">
            <p className="text-xs text-muted">
              Showing {filteredVehicles.length} of {vehicles.length} vehicles
            </p>
            <div className="flex items-center gap-1">
              <button className="p-2 rounded-lg hover:bg-gray-100 text-muted disabled:opacity-50" disabled>
                <ChevronLeft className="h-4 w-4" />
              </button>
              {[1].map((page) => (
                <button
                  key={page}
                  className="w-8 h-8 rounded-lg bg-primary text-white text-xs font-semibold"
                >
                  {page}
                </button>
              ))}
              <button className="p-2 rounded-lg hover:bg-gray-100 text-muted disabled:opacity-50" disabled>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </AnimatedCard>

        {/* Vehicle Detail Modal */}
        <AnimatePresence>
          {selectedVehicle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => setSelectedVehicle(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Truck className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-dark">{selectedVehicle.name}</h2>
                      <p className="text-sm text-muted">{selectedVehicle.id} · {selectedVehicle.model}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedVehicle(null)}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <X className="h-5 w-5 text-muted" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6">
                  {/* Status & Quick Info */}
                  <div className="flex items-center gap-3 mb-6">
                    <StatusBadge status={selectedVehicle.status} />
                    <span className="text-sm text-muted">·</span>
                    <span className="text-sm text-muted">{selectedVehicle.type}</span>
                    <span className="text-sm text-muted">·</span>
                    <span className="text-sm text-muted">{selectedVehicle.registration}</span>
                  </div>

                  {/* Vehicle Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                      { icon: <Gauge className="h-4 w-4" />, label: "Odometer", value: `${selectedVehicle.odometer.toLocaleString()} km` },
                      { icon: <Fuel className="h-4 w-4" />, label: "Fuel Type", value: selectedVehicle.fuelType },
                      { icon: <FileText className="h-4 w-4" />, label: "Capacity", value: selectedVehicle.capacity },
                      { icon: <Calendar className="h-4 w-4" />, label: "Last Service", value: selectedVehicle.lastService },
                    ].map((item) => (
                      <div key={item.label} className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-2 text-muted mb-2">
                          {item.icon}
                          <span className="text-xs font-medium">{item.label}</span>
                        </div>
                        <p className="text-sm font-semibold text-dark">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Maintenance Progress */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-dark mb-3">Maintenance Health</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs text-muted">Overall Health</span>
                          <span className="text-xs font-semibold text-dark">85%</span>
                        </div>
                        <ProgressBar value={85} color="success" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs text-muted">Engine</span>
                          <span className="text-xs font-semibold text-dark">92%</span>
                        </div>
                        <ProgressBar value={92} color="primary" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs text-muted">Brakes</span>
                          <span className="text-xs font-semibold text-dark">68%</span>
                        </div>
                        <ProgressBar value={68} color="warning" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs text-muted">Tires</span>
                          <span className="text-xs font-semibold text-dark">75%</span>
                        </div>
                        <ProgressBar value={75} color="primary" />
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark mb-3">Recent Activity</h4>
                    <div className="space-y-3">
                      {[
                        { icon: <Route className="h-4 w-4" />, text: "Completed trip to Delhi", date: "Jul 8, 2026", color: "bg-success/10 text-success" },
                        { icon: <Fuel className="h-4 w-4" />, text: "Refueled at IOCL Mumbai", date: "Jul 6, 2026", color: "bg-primary/10 text-primary" },
                        { icon: <Wrench className="h-4 w-4" />, text: "Oil change service completed", date: "Jul 5, 2026", color: "bg-warning/10 text-warning" },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activity.color}`}>
                            {activity.icon}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-dark">{activity.text}</p>
                            <p className="text-xs text-muted">{activity.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-border/50">
                  <Button variant="outline" size="sm">Edit Vehicle</Button>
                  <Button size="sm">Schedule Maintenance</Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
