"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { fuelRecords, fuelCostData } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import {
  Fuel,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Gauge,
  Download,
  Plus,
  MapPin,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function FuelPage() {
  const totalCost = fuelRecords.reduce((sum, r) => sum + r.cost, 0);
  const totalLiters = fuelRecords.reduce((sum, r) => sum + r.liters, 0);
  const avgMileage = (fuelRecords.reduce((sum, r) => sum + r.mileage, 0) / fuelRecords.length).toFixed(1);

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Fuel Management</h1>
            <p className="page-subtitle">Track fuel consumption and expenditure</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Log Fuel
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Fuel Cost", value: `$${(totalCost / 1000).toFixed(1)}K`, icon: <DollarSign className="h-5 w-5 text-primary" />, color: "bg-primary/10", trend: "+8.5%", trendUp: true },
            { label: "Total Liters", value: `${totalLiters.toLocaleString()}L`, icon: <Fuel className="h-5 w-5 text-warning" />, color: "bg-warning/10", trend: "+5.2%", trendUp: true },
            { label: "Avg Mileage", value: `${avgMileage} km/L`, icon: <Gauge className="h-5 w-5 text-success" />, color: "bg-success/10", trend: "-2.1%", trendUp: false },
            { label: "Fuel Efficiency", value: "4.1 km/L", icon: <TrendingUp className="h-5 w-5 text-primary" />, color: "bg-primary/10", trend: "+3.4%", trendUp: true },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-5">
              <div className="flex items-start justify-between">
                <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold ${stat.trendUp ? "text-success" : "text-danger"}`}>
                  {stat.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {stat.trend}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-dark">{stat.value}</p>
                <p className="text-xs text-muted mt-1">{stat.label}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-8">
          <AnimatedCard delay={0.2} className="p-6">
            <h3 className="section-title">Monthly Fuel Cost</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fuelCostData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #E2E8F0", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                  <Bar dataKey="cost" fill="#2563EB" radius={[6, 6, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.25} className="p-6">
            <h3 className="section-title">Fuel Efficiency Trend</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fuelCostData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} domain={[3.5, 5]} />
                  <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #E2E8F0", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="efficiency" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4, fill: "#22C55E", strokeWidth: 2, stroke: "#fff" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </AnimatedCard>
        </div>

        {/* Fuel Logs Table */}
        <AnimatedCard delay={0.3} className="overflow-hidden p-0">
          <div className="p-6 border-b border-border/50">
            <h3 className="section-title mb-0">Fuel Logs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Vehicle</th>
                  <th>Date</th>
                  <th>Station</th>
                  <th>Liters</th>
                  <th>Cost</th>
                  <th>Mileage</th>
                </tr>
              </thead>
              <tbody>
                {fuelRecords.map((record, index) => (
                  <motion.tr
                    key={record.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="font-mono text-xs text-muted">{record.id}</td>
                    <td className="font-semibold text-dark">{record.vehicle}</td>
                    <td className="text-muted text-xs">{record.date}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-muted" />
                        <span className="text-sm">{record.station}</span>
                      </div>
                    </td>
                    <td className="font-semibold">{record.liters}L</td>
                    <td className="font-semibold">{formatCurrency(record.cost)}</td>
                    <td className="text-success font-semibold">{record.mileage} km/L</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedCard>
      </div>
    </MainLayout>
  );
}
