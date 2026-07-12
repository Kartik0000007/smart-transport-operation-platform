"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import {
  Truck,
  UserPlus,
  Fuel,
  Wrench,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";

const activities = [
  {
    id: 1,
    icon: <Truck className="h-4 w-4" />,
    color: "bg-primary/10 text-primary",
    title: "Trip TR-001 dispatched",
    description: "Mumbai → Delhi via NH48",
    time: "12 min ago",
  },
  {
    id: 2,
    icon: <CheckCircle className="h-4 w-4" />,
    color: "bg-success/10 text-success",
    title: "Trip TR-004 completed",
    description: "Chennai → Kochi delivered",
    time: "1 hour ago",
  },
  {
    id: 3,
    icon: <Fuel className="h-4 w-4" />,
    color: "bg-warning/10 text-warning",
    title: "Fuel alert: VH-002",
    description: "Low fuel level detected",
    time: "2 hours ago",
  },
  {
    id: 4,
    icon: <Wrench className="h-4 w-4" />,
    color: "bg-danger/10 text-danger",
    title: "Maintenance scheduled",
    description: "VH-003 engine overhaul",
    time: "3 hours ago",
  },
  {
    id: 5,
    icon: <UserPlus className="h-4 w-4" />,
    color: "bg-success/10 text-success",
    title: "New driver onboarded",
    description: "Amit Joshi added to roster",
    time: "5 hours ago",
  },
];

export function ActivityFeed() {
  return (
    <AnimatedCard delay={0.35} className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="section-title mb-0">Recent Activity</h3>
        <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
          View All
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
      <div className="space-y-1">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <div className={`flex items-center justify-center w-9 h-9 rounded-xl shrink-0 ${activity.color}`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-dark">{activity.title}</p>
              <p className="text-xs text-muted mt-0.5">{activity.description}</p>
            </div>
            <span className="text-[11px] text-muted whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
    </AnimatedCard>
  );
}
