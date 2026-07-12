"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/status-badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { motion, AnimatePresence } from "framer-motion";
import { drivers } from "@/data/mock-data";
import { Star, Phone, Shield, Gauge, Plus, X, Award, TrendingUp, Route } from "lucide-react";
import { useState } from "react";

export default function DriversPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDriver, setSelectedDriver] = useState<typeof drivers[0] | null>(null);

  const filteredDrivers = drivers.filter(
    (d) =>
      searchQuery === "" ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Drivers</h1>
            <p className="page-subtitle">Manage your driver workforce and performance</p>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Add Driver
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Drivers", value: "8", color: "text-primary" },
            { label: "Active", value: "6", color: "text-success" },
            { label: "On Leave", value: "1", color: "text-warning" },
            { label: "Avg Safety Score", value: "88%", color: "text-primary" },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-4">
              <div className="text-center">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-muted mt-1">{stat.label}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6 max-w-md">
          <SearchInput
            placeholder="Search drivers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Driver Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filteredDrivers.map((driver, index) => (
            <AnimatedCard
              key={driver.id}
              delay={index * 0.05}
              hover
              className="p-6 cursor-pointer"
              onClick={() => setSelectedDriver(driver)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar name={driver.name} size="lg" />
                  <div>
                    <h3 className="font-semibold text-dark">{driver.name}</h3>
                    <p className="text-xs text-muted">{driver.id}</p>
                  </div>
                </div>
                <StatusBadge status={driver.status} />
              </div>

              {/* Safety Score */}
              <div className="flex items-center justify-center mb-4">
                <CircularProgress
                  value={driver.safetyScore}
                  size={80}
                  strokeWidth={6}
                  color={
                    driver.safetyScore >= 90
                      ? "#22C55E"
                      : driver.safetyScore >= 80
                      ? "#F59E0B"
                      : "#EF4444"
                  }
                  label="Safety"
                />
              </div>

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-3.5 w-3.5 text-muted" />
                  <span className="text-muted">{driver.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-3.5 w-3.5 text-muted" />
                  <span className="text-muted">License: {driver.license}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Gauge className="h-3.5 w-3.5 text-muted" />
                  <span className="text-muted">{driver.experience} experience</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                  <span className="text-dark font-semibold">{driver.rating}</span>
                  <span className="text-muted">rating</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.tripsCompleted}</p>
                  <p className="text-[10px] text-muted uppercase">Trips</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.safetyScore}%</p>
                  <p className="text-[10px] text-muted uppercase">Safety</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.rating}</p>
                  <p className="text-[10px] text-muted uppercase">Rating</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Driver Detail Modal */}
        <AnimatePresence>
          {selectedDriver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => setSelectedDriver(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/50">
                  <div className="flex items-center gap-4">
                    <Avatar name={selectedDriver.name} size="xl" />
                    <div>
                      <h2 className="text-xl font-bold text-dark">{selectedDriver.name}</h2>
                      <p className="text-sm text-muted">{selectedDriver.id}</p>
                      <div className="mt-1">
                        <StatusBadge status={selectedDriver.status} />
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setSelectedDriver(null)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                    <X className="h-5 w-5 text-muted" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6">
                  {/* Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                      { icon: <Phone className="h-4 w-4" />, label: "Phone", value: selectedDriver.phone },
                      { icon: <Shield className="h-4 w-4" />, label: "License", value: selectedDriver.license },
                      { icon: <Gauge className="h-4 w-4" />, label: "Experience", value: selectedDriver.experience },
                      { icon: <Star className="h-4 w-4" />, label: "Rating", value: `${selectedDriver.rating} / 5.0` },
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

                  {/* Performance */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-dark mb-3">Performance Metrics</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <Route className="h-5 w-5 text-primary mx-auto mb-2" />
                        <p className="text-2xl font-bold text-dark">{selectedDriver.tripsCompleted}</p>
                        <p className="text-xs text-muted">Trips Completed</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <Award className="h-5 w-5 text-success mx-auto mb-2" />
                        <p className="text-2xl font-bold text-dark">{selectedDriver.safetyScore}%</p>
                        <p className="text-xs text-muted">Safety Score</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <TrendingUp className="h-5 w-5 text-warning mx-auto mb-2" />
                        <p className="text-2xl font-bold text-dark">{selectedDriver.rating}</p>
                        <p className="text-xs text-muted">Avg Rating</p>
                      </div>
                    </div>
                  </div>

                  {/* Safety Score Breakdown */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark mb-3">Safety Breakdown</h4>
                    <div className="space-y-3">
                      {[
                        { label: "Defensive Driving", value: 95 },
                        { label: "Speed Compliance", value: 88 },
                        { label: "Brake Efficiency", value: 92 },
                        { label: "Route Adherence", value: 90 },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs text-muted">{item.label}</span>
                            <span className="text-xs font-semibold text-dark">{item.value}%</span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-bar-fill"
                              style={{
                                width: `${item.value}%`,
                                backgroundColor: item.value >= 90 ? "#22C55E" : item.value >= 80 ? "#F59E0B" : "#EF4444",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-border/50">
                  <Button variant="outline" size="sm">View History</Button>
                  <Button size="sm">Edit Profile</Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
