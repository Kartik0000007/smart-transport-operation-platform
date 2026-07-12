"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/status-badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { useDrivers, useDriverStats } from "@/hooks/use-api";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Phone, Shield, Gauge, Plus, X, Award, TrendingUp, Route, Loader2 } from "lucide-react";
import { useState } from "react";

export default function DriversPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDriverIdx, setSelectedDriverIdx] = useState<number | null>(null);

  const { data: drivers, loading } = useDrivers();
  const { data: stats } = useDriverStats();

  const filteredDrivers = (drivers || []).filter(
    (d) =>
      searchQuery === "" ||
      `${d.first_name} ${d.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedDriver = selectedDriverIdx !== null ? filteredDrivers[selectedDriverIdx] : null;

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
            { label: "Total Drivers", value: String(stats?.total_drivers ?? drivers?.length ?? "–"), color: "text-primary" },
            { label: "Active", value: String(stats?.active_drivers ?? drivers?.filter(d => d.status === "active").length ?? "–"), color: "text-success" },
            { label: "On Leave", value: String(drivers?.filter(d => d.status === "on_leave").length ?? "–"), color: "text-warning" },
            { label: "Avg Safety Score", value: stats?.avg_safety_score ? `${stats.avg_safety_score}%` : "–", color: "text-primary" },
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

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        )}

        {/* Driver Cards Grid */}
        {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filteredDrivers.map((driver, index) => {
            const fullName = `${driver.first_name} ${driver.last_name}`;
            return (
            <AnimatedCard
              key={driver.id}
              delay={index * 0.05}
              hover
              className="p-6 cursor-pointer"
              onClick={() => setSelectedDriverIdx(index)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar name={fullName} size="lg" />
                  <div>
                    <h3 className="font-semibold text-dark">{fullName}</h3>
                    <p className="text-xs text-muted">DR-{String(driver.id).padStart(3, "0")}</p>
                  </div>
                </div>
                <StatusBadge status={driver.status} />
              </div>

              {/* Safety Score */}
              <div className="flex items-center justify-center mb-4">
                <CircularProgress
                  value={driver.safety_score}
                  size={80}
                  strokeWidth={6}
                  color={
                    driver.safety_score >= 90
                      ? "#22C55E"
                      : driver.safety_score >= 80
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
                  <span className="text-muted">{driver.phone || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-3.5 w-3.5 text-muted" />
                  <span className="text-muted">License: {driver.license_number}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Gauge className="h-3.5 w-3.5 text-muted" />
                  <span className="text-muted">{driver.experience_years} years experience</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                  <span className="text-dark font-semibold">{driver.safety_score}%</span>
                  <span className="text-muted">safety</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.total_trips}</p>
                  <p className="text-[10px] text-muted uppercase">Trips</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.safety_score}%</p>
                  <p className="text-[10px] text-muted uppercase">Safety</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <p className="text-lg font-bold text-dark">{driver.efficiency_percent}%</p>
                  <p className="text-[10px] text-muted uppercase">Efficiency</p>
                </div>
              </div>
            </AnimatedCard>
            );
          })}
        </div>
        )}

        {/* Driver Detail Modal */}
        <AnimatePresence>
          {selectedDriver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => setSelectedDriverIdx(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const fullName = `${selectedDriver.first_name} ${selectedDriver.last_name}`;
                  return (
                    <>
                      <div className="flex items-center justify-between p-6 border-b border-border/50">
                        <div className="flex items-center gap-4">
                          <Avatar name={fullName} size="xl" />
                          <div>
                            <h2 className="text-xl font-bold text-dark">{fullName}</h2>
                            <p className="text-sm text-muted">DR-{String(selectedDriver.id).padStart(3, "0")}</p>
                            <div className="mt-1">
                              <StatusBadge status={selectedDriver.status} />
                            </div>
                          </div>
                        </div>
                        <button onClick={() => setSelectedDriverIdx(null)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                          <X className="h-5 w-5 text-muted" />
                        </button>
                      </div>

                      <div className="p-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          {[
                            { icon: <Phone className="h-4 w-4" />, label: "Phone", value: selectedDriver.phone || "N/A" },
                            { icon: <Shield className="h-4 w-4" />, label: "License", value: selectedDriver.license_number },
                            { icon: <Gauge className="h-4 w-4" />, label: "Experience", value: `${selectedDriver.experience_years} years` },
                            { icon: <Star className="h-4 w-4" />, label: "Safety Score", value: `${selectedDriver.safety_score}%` },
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

                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-dark mb-3">Performance Metrics</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                              <Route className="h-5 w-5 text-primary mx-auto mb-2" />
                              <p className="text-2xl font-bold text-dark">{selectedDriver.total_trips}</p>
                              <p className="text-xs text-muted">Trips Completed</p>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                              <Award className="h-5 w-5 text-success mx-auto mb-2" />
                              <p className="text-2xl font-bold text-dark">{selectedDriver.safety_score}%</p>
                              <p className="text-xs text-muted">Safety Score</p>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                              <TrendingUp className="h-5 w-5 text-warning mx-auto mb-2" />
                              <p className="text-2xl font-bold text-dark">{selectedDriver.efficiency_percent}%</p>
                              <p className="text-xs text-muted">Efficiency</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-dark mb-3">Safety Breakdown</h4>
                          <div className="space-y-3">
                            {[
                              { label: "Safety Score", value: selectedDriver.safety_score },
                              { label: "Efficiency", value: selectedDriver.efficiency_percent },
                              { label: "Experience", value: Math.min(100, selectedDriver.experience_years * 8) },
                              { label: "Trip Completion", value: Math.min(100, Math.round((selectedDriver.total_trips / 300) * 100)) },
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

                      <div className="flex items-center justify-end gap-3 p-6 border-t border-border/50">
                        <Button variant="outline" size="sm">View History</Button>
                        <Button size="sm">Edit Profile</Button>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
