"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { trips } from "@/data/mock-data";
import { MapPin, Clock, Truck, ArrowUpRight } from "lucide-react";

export function RecentTrips() {
  return (
    <AnimatedCard delay={0.3} className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-dark mb-0">Recent Trips</h3>
        <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
          View All
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
      <div className="space-y-1">
        {trips.slice(0, 5).map((trip) => (
          <div
            key={trip.id}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-dark truncate">
                  {trip.source} → {trip.destination}
                </p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-muted flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {trip.distance}
                  </span>
                  <span className="text-xs text-muted flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {trip.eta}
                  </span>
                </div>
              </div>
            </div>
            <StatusBadge status={trip.status} />
          </div>
        ))}
      </div>
    </AnimatedCard>
  );
}
