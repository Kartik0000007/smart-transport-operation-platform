"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData } from "@/data/mock-data";
import { DollarSign, TrendingUp } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl border border-border/50 p-3 shadow-lg">
        <p className="text-xs font-semibold text-dark mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  entry.dataKey === "revenue"
                    ? "#2563EB"
                    : entry.dataKey === "profit"
                    ? "#22C55E"
                    : "#EF4444",
              }}
            />
            <span className="text-muted capitalize">{entry.dataKey}:</span>
            <span className="font-semibold">${entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueChart() {
  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const latestRevenue = revenueData[revenueData.length - 1].revenue;

  return (
    <AnimatedCard delay={0.2} className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-dark">Monthly Revenue</h3>
          </div>
          <p className="text-xs text-muted">Revenue, expenses & profit over time</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-success text-xs font-semibold">
            <TrendingUp className="h-3.5 w-3.5" />
            +10.5%
          </div>
          <p className="text-xs text-muted mt-0.5">vs last month</p>
        </div>
      </div>

      {/* Summary */}
      <div className="flex items-center gap-6 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <DollarSign className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted">This Month</p>
            <p className="text-sm font-bold text-dark">${latestRevenue.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted">YTD Revenue</p>
            <p className="text-sm font-bold text-dark">${(totalRevenue / 1000).toFixed(0)}K</p>
          </div>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-xs text-muted">Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-danger/60" />
            <span className="text-xs text-muted">Expenses</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-success" />
            <span className="text-xs text-muted">Profit</span>
          </div>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} dx={-10} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#2563EB", fill: "#fff" }}
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#22C55E"
              strokeWidth={2}
              fill="url(#profitGradient)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#22C55E", fill: "#fff" }}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </AnimatedCard>
  );
}
