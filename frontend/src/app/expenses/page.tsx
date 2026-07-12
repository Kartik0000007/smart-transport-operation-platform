"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Button } from "@/components/ui/button";
import { useFuelLogs, useFuelStats, useMaintenanceLogs } from "@/hooks/use-api";
import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/utils";
import {
  DollarSign,
  Download,
  Plus,
  Fuel,
  Wrench,
  Loader2,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const categoryColors: Record<string, string> = {
  Fuel: "#2563EB",
  Maintenance: "#F59E0B",
  Tolls: "#22C55E",
  Insurance: "#8B5CF6",
  Parking: "#EC4899",
  Salary: "#EF4444",
};

const monthlyExpenses = [
  { month: "Jan", amount: 280000 },
  { month: "Feb", amount: 310000 },
  { month: "Mar", amount: 265000 },
  { month: "Apr", amount: 340000 },
  { month: "May", amount: 295000 },
  { month: "Jun", amount: 355000 },
  { month: "Jul", amount: 283000 },
];

const CustomPieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number } }> }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const total = payload[0].payload.value;
    return (
      <div className="bg-white rounded-xl border border-border/50 p-3 shadow-lg">
        <p className="text-xs font-semibold text-dark">{data.name}</p>
        <p className="text-xs text-muted">{formatCurrency(data.value)}</p>
      </div>
    );
  }
  return null;
};

export default function ExpensesPage() {
  const { data: fuelLogs, loading: fuelLoading } = useFuelLogs();
  const { data: fuelStats } = useFuelStats();
  const { data: maintenanceLogs, loading: maintLoading } = useMaintenanceLogs();

  const loading = fuelLoading || maintLoading;

  const fuelTotal = fuelStats?.monthly_fuel_cost ?? (fuelLogs || []).reduce((sum, r) => sum + r.price_total, 0);
  const maintenanceTotal = (maintenanceLogs || []).reduce((sum, r) => sum + r.cost, 0);
  const totalExpenses = fuelTotal + maintenanceTotal;

  const categoryData = [
    { name: "Fuel", value: fuelTotal },
    { name: "Maintenance", value: maintenanceTotal },
  ].filter((d) => d.value > 0);

  return (
    <MainLayout>
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Expenses</h1>
            <p className="page-subtitle">Track and categorize all business expenses</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Add Expense
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Expenses", value: `$${(totalExpenses / 1000).toFixed(1)}K`, color: "text-danger" },
            { label: "Fuel", value: `$${(fuelTotal / 1000).toFixed(1)}K`, color: "text-primary" },
            { label: "Maintenance", value: `$${(maintenanceTotal / 1000).toFixed(1)}K`, color: "text-warning" },
            { label: "Other", value: "$0K", color: "text-muted" },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-5 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </AnimatedCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-8">
          <AnimatedCard delay={0.2} className="p-6">
            <h3 className="section-title">Expenses by Category</h3>
            <div className="h-[300px]">
              {loading ? (
                <div className="flex items-center justify-center h-full"><Loader2 className="h-6 w-6 text-primary animate-spin" /></div>
              ) : categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={4} dataKey="value" strokeWidth={0} animationDuration={1200}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={categoryColors[entry.name] || "#94A3B8"} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted text-sm">No expense data available</div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[item.name] || "#94A3B8" }} />
                    <span className="text-xs font-medium text-dark">{item.name}</span>
                  </div>
                  <span className="text-xs text-muted">{totalExpenses > 0 ? ((item.value / totalExpenses) * 100).toFixed(0) : 0}%</span>
                </div>
              ))}
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.25} className="p-6">
            <h3 className="section-title">Monthly Expenses</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyExpenses}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #E2E8F0", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                  <Bar dataKey="amount" fill="#EF4444" radius={[6, 6, 0, 0]} maxBarSize={36} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AnimatedCard>
        </div>

        {/* Combined Table */}
        {!loading && (
        <AnimatedCard delay={0.3} className="overflow-hidden p-0">
          <div className="p-6 border-b border-border/50">
            <h3 className="section-title mb-0">Recent Expenses</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category</th>
                  <th>Details</th>
                  <th>Vehicle</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {fuelLogs?.slice(0, 5).map((record, index) => (
                  <motion.tr key={`fuel-${record.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }}>
                    <td className="font-mono text-xs text-muted">FL-{String(record.id).padStart(3, "0")}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${categoryColors["Fuel"]}15`, color: categoryColors["Fuel"] }}>
                          <Fuel className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium">Fuel</span>
                      </div>
                    </td>
                    <td className="text-muted text-sm">{record.station_name || "Fuel fill-up"}</td>
                    <td className="font-semibold text-sm">{record.vehicle_registration || `VH-${record.vehicle_id}`}</td>
                    <td className="text-muted text-xs">{record.fuel_date || "N/A"}</td>
                    <td className="font-bold text-dark">{formatCurrency(record.price_total)}</td>
                  </motion.tr>
                ))}
                {maintenanceLogs?.slice(0, 5).map((record, index) => (
                  <motion.tr key={`maint-${record.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: (index + 5) * 0.05 }}>
                    <td className="font-mono text-xs text-muted">MT-{String(record.id).padStart(3, "0")}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${categoryColors["Maintenance"]}15`, color: categoryColors["Maintenance"] }}>
                          <Wrench className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium">Maintenance</span>
                      </div>
                    </td>
                    <td className="text-muted text-sm">{record.service_type}</td>
                    <td className="font-semibold text-sm">{record.vehicle_name || `VH-${record.vehicle_id}`}</td>
                    <td className="text-muted text-xs">{record.service_date || "N/A"}</td>
                    <td className="font-bold text-dark">{formatCurrency(record.cost)}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedCard>
        )}
      </div>
    </MainLayout>
  );
}
