"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

interface KPICardProps {
  title: string;
  value: string | number;
  trend: number;
  icon: React.ReactNode;
  color: string;
  miniData: { value: number }[];
  delay?: number;
}

export function KPICard({ title, value, trend, icon, color, miniData, delay = 0 }: KPICardProps) {
  const isPositive = trend >= 0;
  const gradientId = `kpi-grad-${title.replace(/\s+/g, "")}`;

  return (
    <AnimatedCard delay={delay} className="p-5 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted uppercase tracking-wider mb-1.5">{title}</p>
          <p className="text-2xl lg:text-3xl font-bold text-dark tracking-tight">{value}</p>
          <div className={cn(
            "flex items-center gap-1 mt-2 text-xs font-semibold",
            isPositive ? "text-success" : "text-danger"
          )}>
            {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            <span>{isPositive ? "+" : ""}{trend}%</span>
            <span className="text-muted font-normal">vs last month</span>
          </div>
        </div>
        <div
          className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}12`, color }}
        >
          {icon}
        </div>
      </div>

      {/* Mini Chart */}
      <div className="h-12 mt-3 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={miniData}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              animationDuration={1200}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </AnimatedCard>
  );
}
