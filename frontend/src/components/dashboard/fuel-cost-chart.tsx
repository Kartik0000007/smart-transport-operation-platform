"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fuelCostData } from "@/data/mock-data";
import { Fuel } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl border border-border/50 p-3 shadow-lg">
        <p className="text-xs font-semibold text-dark mb-1">{label}</p>
        <p className="text-xs text-muted">
          Cost: <span className="font-semibold text-dark">${payload[0].value.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export function FuelCostChart() {
  const totalCost = fuelCostData.reduce((sum, d) => sum + d.cost, 0);

  return (
    <AnimatedCard delay={0.3} className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-dark mb-1">Fuel Costs</h3>
          <p className="text-xs text-muted">Monthly fuel expenditure</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
            <Fuel className="h-4 w-4 text-warning" />
          </div>
          <div>
            <p className="text-xs text-muted">Total Spend</p>
            <p className="text-sm font-bold text-dark">${(totalCost / 1000).toFixed(0)}K</p>
          </div>
        </div>
      </div>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={fuelCostData}>
            <defs>
              <linearGradient id="fuelBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={1} />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.7} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} dx={-10} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="cost"
              fill="url(#fuelBarGrad)"
              radius={[6, 6, 0, 0]}
              maxBarSize={36}
              animationDuration={1200}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AnimatedCard>
  );
}
