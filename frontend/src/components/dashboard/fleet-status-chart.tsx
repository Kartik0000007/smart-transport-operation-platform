"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Truck, Car, Wrench, WifiOff } from "lucide-react";

const fleetStatusData = [
  { name: "Available", value: 4, color: "#22C55E", icon: Car },
  { name: "On Trip", value: 3, color: "#2563EB", icon: Truck },
  { name: "Maintenance", value: 2, color: "#F59E0B", icon: Wrench },
  { name: "Offline", value: 1, color: "#EF4444", icon: WifiOff },
];

const total = fleetStatusData.reduce((sum, d) => sum + d.value, 0);

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number; color: string } }> }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white rounded-xl border border-border/50 p-3 shadow-lg">
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.color }} />
          <span className="font-semibold text-dark">{data.name}</span>
        </div>
        <p className="text-xs text-muted mt-1">{data.value} vehicles ({((data.value / total) * 100).toFixed(0)}%)</p>
      </div>
    );
  }
  return null;
};

export function FleetStatusChart() {
  return (
    <AnimatedCard delay={0.25} className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-dark mb-0">Fleet Status</h3>
        <p className="text-xs text-muted mt-1">Current vehicle distribution</p>
      </div>
      <div className="h-[200px] mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={fleetStatusData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
              animationDuration={1200}
            >
              {fleetStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-2.5">
        {fleetStatusData.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}15`, color: item.color }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-dark">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-dark">{item.value}</span>
                <span className="text-[11px] text-muted">
                  ({((item.value / total) * 100).toFixed(0)}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AnimatedCard>
  );
}
