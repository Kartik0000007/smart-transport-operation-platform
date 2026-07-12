"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { motion, AnimatePresence } from "framer-motion";
import { trips, vehicles, drivers } from "@/data/mock-data";
import {
  Plus,
  MapPin,
  Truck,
  User,
  Clock,
  Package,
  ArrowRight,
  X,
  ChevronRight,
  Check,
} from "lucide-react";
import { useState } from "react";

const statusFilters = ["All", "Draft", "Approved", "Dispatched", "In Transit", "Completed"];

const tripSteps = ["Route", "Cargo", "Vehicle & Driver", "Review"];

export default function TripsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);

  const filteredTrips = trips.filter((t) => {
    const matchesFilter = activeFilter === "All" || t.status.replace("_", " ").toUpperCase() === activeFilter.toUpperCase();
    const matchesSearch = searchQuery === "" || t.source.toLowerCase().includes(searchQuery.toLowerCase()) || t.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Trips</h1>
            <p className="page-subtitle">Track and manage all transport trips</p>
          </div>
          <Button size="sm" onClick={() => setShowWizard(true)}>
            <Plus className="h-4 w-4" />
            Create Trip
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Trips", value: "8", color: "text-primary" },
            { label: "In Transit", value: "2", color: "text-primary" },
            { label: "Completed", value: "2", color: "text-success" },
            { label: "Pending", value: "4", color: "text-warning" },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-4 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </AnimatedCard>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <div className="flex-1 max-w-md w-full">
            <SearchInput
              placeholder="Search by source or destination..."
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

        {/* Trip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredTrips.map((trip, index) => (
            <AnimatedCard key={trip.id} delay={index * 0.05} hover className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted bg-gray-100 px-2.5 py-1 rounded-lg">
                  {trip.id}
                </span>
                <StatusBadge status={trip.status} />
              </div>

              {/* Route */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1">
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">From</p>
                  <p className="font-semibold text-dark text-sm flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                    {trip.source}
                  </p>
                </div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 text-right">
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">To</p>
                  <p className="font-semibold text-dark text-sm flex items-center justify-end gap-1.5">
                    {trip.destination}
                    <MapPin className="h-3.5 w-3.5 text-danger shrink-0" />
                  </p>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { icon: <Truck className="h-3.5 w-3.5" />, label: "Vehicle", value: trip.vehicle },
                  { icon: <User className="h-3.5 w-3.5" />, label: "Driver", value: trip.driver },
                  { icon: <MapPin className="h-3.5 w-3.5" />, label: "Distance", value: trip.distance },
                  { icon: <Clock className="h-3.5 w-3.5" />, label: "ETA", value: trip.eta },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg">
                    <span className="text-muted">{item.icon}</span>
                    <div>
                      <p className="text-[10px] text-muted">{item.label}</p>
                      <p className="text-xs font-semibold text-dark">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cargo */}
              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-xl">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold text-dark">{trip.cargo}</p>
                    <p className="text-[10px] text-muted">{trip.weight}</p>
                  </div>
                </div>
                <span className="text-xs text-muted">{trip.startDate}</span>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Create Trip Wizard */}
        <AnimatePresence>
          {showWizard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => { setShowWizard(false); setWizardStep(0); }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Wizard Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/50">
                  <div>
                    <h2 className="text-xl font-bold text-dark">Create New Trip</h2>
                    <p className="text-sm text-muted mt-0.5">Step {wizardStep + 1} of {tripSteps.length}</p>
                  </div>
                  <button onClick={() => { setShowWizard(false); setWizardStep(0); }} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                    <X className="h-5 w-5 text-muted" />
                  </button>
                </div>

                {/* Step Indicator */}
                <div className="px-6 pt-6">
                  <div className="flex items-center gap-2">
                    {tripSteps.map((step, i) => (
                      <div key={step} className="flex items-center flex-1">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                            i < wizardStep
                              ? "bg-success text-white"
                              : i === wizardStep
                              ? "bg-primary text-white"
                              : "bg-gray-100 text-muted"
                          }`}>
                            {i < wizardStep ? <Check className="h-4 w-4" /> : i + 1}
                          </div>
                          <span className={`text-xs font-medium hidden sm:inline ${
                            i <= wizardStep ? "text-dark" : "text-muted"
                          }`}>
                            {step}
                          </span>
                        </div>
                        {i < tripSteps.length - 1 && (
                          <div className={`flex-1 h-0.5 mx-2 rounded-full transition-colors ${
                            i < wizardStep ? "bg-success" : "bg-gray-200"
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wizard Body */}
                <div className="p-6 min-h-[300px]">
                  {wizardStep === 0 && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold text-dark">Route Details</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Source Location</label>
                          <input className="input" placeholder="e.g. Mumbai" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Destination</label>
                          <input className="input" placeholder="e.g. Delhi" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Start Date</label>
                          <input className="input" type="date" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Estimated Distance</label>
                          <input className="input" placeholder="e.g. 1,400 km" />
                        </div>
                      </div>
                    </div>
                  )}
                  {wizardStep === 1 && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold text-dark">Cargo Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Cargo Type</label>
                          <input className="input" placeholder="e.g. Electronics" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted mb-1.5 block">Weight</label>
                          <input className="input" placeholder="e.g. 28 tons" />
                        </div>
                        <div className="col-span-2">
                          <label className="text-xs font-medium text-muted mb-1.5 block">Special Instructions</label>
                          <textarea className="input min-h-[80px] resize-none" placeholder="Any special handling requirements..." />
                        </div>
                      </div>
                    </div>
                  )}
                  {wizardStep === 2 && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold text-dark">Assign Vehicle & Driver</h3>
                      <div>
                        <label className="text-xs font-medium text-muted mb-1.5 block">Select Vehicle</label>
                        <div className="grid grid-cols-2 gap-2">
                          {vehicles.filter(v => v.status === "available").map((v) => (
                            <div key={v.id} className="p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                              <p className="text-sm font-semibold text-dark">{v.name}</p>
                              <p className="text-xs text-muted">{v.capacity} · {v.fuelType}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted mb-1.5 block">Select Driver</label>
                        <div className="grid grid-cols-2 gap-2">
                          {drivers.filter(d => d.status === "active").map((d) => (
                            <div key={d.id} className="p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                              <p className="text-sm font-semibold text-dark">{d.name}</p>
                              <p className="text-xs text-muted">Safety: {d.safetyScore}% · {d.experience}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {wizardStep === 3 && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold text-dark">Review Trip</h3>
                      <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                        {[
                          { label: "Route", value: "Mumbai → Delhi" },
                          { label: "Distance", value: "1,400 km" },
                          { label: "Cargo", value: "Electronics (28 tons)" },
                          { label: "Vehicle", value: "Volvo FH16 (VH-002)" },
                          { label: "Driver", value: "Rajesh Kumar (DR-001)" },
                          { label: "Start Date", value: "Jul 13, 2026" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between">
                            <span className="text-xs text-muted">{item.label}</span>
                            <span className="text-sm font-semibold text-dark">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Wizard Footer */}
                <div className="flex items-center justify-between p-6 border-t border-border/50">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => wizardStep > 0 ? setWizardStep(wizardStep - 1) : setShowWizard(false)}
                  >
                    {wizardStep > 0 ? "Back" : "Cancel"}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      if (wizardStep < tripSteps.length - 1) {
                        setWizardStep(wizardStep + 1);
                      } else {
                        setShowWizard(false);
                        setWizardStep(0);
                      }
                    }}
                  >
                    {wizardStep < tripSteps.length - 1 ? (
                      <>Next <ChevronRight className="h-4 w-4" /></>
                    ) : (
                      "Create Trip"
                    )}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
