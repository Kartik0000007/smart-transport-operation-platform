"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import { Truck, Users, Route, Wrench } from "lucide-react";
import Link from "next/link";

const quickActions = [
  { label: "Add Vehicle", icon: Truck, color: "#2563EB", bg: "bg-primary/10", href: "/fleet" },
  { label: "Assign Driver", icon: Users, color: "#22C55E", bg: "bg-success/10", href: "/drivers" },
  { label: "Create Trip", icon: Route, color: "#F59E0B", bg: "bg-warning/10", href: "/trips" },
  { label: "Schedule Maintenance", icon: Wrench, color: "#EF4444", bg: "bg-danger/10", href: "/maintenance" },
];

export function QuickActions() {
  return (
    <AnimatedCard delay={0.4} className="p-6">
      <h3 className="text-lg font-semibold text-dark mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-border/50 hover:border-primary/20 transition-all duration-300 group hover:shadow-md hover:-translate-y-0.5"
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${action.bg}`}
                style={{ color: action.color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-dark text-center leading-tight">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </AnimatedCard>
  );
}
