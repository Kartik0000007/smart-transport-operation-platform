"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { expenses } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import {
  DollarSign,
  Download,
  Plus,
  Fuel,
  Wrench,
  CreditCard,
  Car,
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

const categoryIcons: Record<string, React.ReactNode> = {
  Fuel: <Fuel className="h-4 w-4" />,
  Maintenance: <Wrench className="h-4 w-4" />,
  Tolls: <Car className="h-4 w-4" />,
  Insurance: <CreditCard className="h-4 w-4" />,
  Parking: <Car className="h-4 w-4" />,
  Salary: <DollarSign className="h-4 w-4" />,
};

const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

// Group by category
const categoryData = Object.entries(
  expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>)
).map(([name, value]) => ({ name, value }));

// Monthly data (mock)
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
    return (
      <div className="bg-white rounded-xl border border-border/50 p-3 shadow-lg">
        <p className="text-xs font-semibold text-dark">{data.name}</p>
        <p className="text-xs text-muted">{formatCurrency(data.value)} ({((data.value / totalExpenses) * 100).toFixed(1)}%)</p>
      </div>
    );
  }
  return null;
};

export default function ExpensesPage() {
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
            { label: "Fuel", value: `$${(expenses.filter(e => e.category === "Fuel").reduce((s, e) => s + e.amount, 0) / 1000).toFixed(1)}K`, color: "text-primary" },
            { label: "Maintenance", value: `$${(expenses.filter(e => e.category === "Maintenance").reduce((s, e) => s + e.amount, 0) / 1000).toFixed(1)}K`, color: "text-warning" },
            { label: "Other", value: `$${(expenses.filter(e => !["Fuel", "Maintenance"].includes(e.category)).reduce((s, e) => s + e.amount, 0) / 1000).toFixed(1)}K`, color: "text-muted" },
          ].map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.05} className="p-5 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </AnimatedCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-8">
          {/* Pie Chart */}
          <AnimatedCard delay={0.2} className="p-6">
            <h3 className="section-title">Expenses by Category</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={0}
                    animationDuration={1200}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[entry.name] || "#94A3B8"} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[item.name] || "#94A3B8" }} />
                    <span className="text-xs font-medium text-dark">{item.name}</span>
                  </div>
                  <span className="text-xs text-muted">{((item.value / totalExpenses) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </AnimatedCard>

          {/* Bar Chart */}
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

        {/* Expense Table */}
        <AnimatedCard delay={0.3} className="overflow-hidden p-0">
          <div className="p-6 border-b border-border/50">
            <h3 className="section-title mb-0">Expense History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Vehicle</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((expense, index) => (
                  <motion.tr
                    key={expense.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="font-mono text-xs text-muted">{expense.id}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${categoryColors[expense.category] || "#94A3B8"}15`, color: categoryColors[expense.category] || "#94A3B8" }}
                        >
                          {categoryIcons[expense.category] || <DollarSign className="h-4 w-4" />}
                        </div>
                        <span className="text-sm font-medium">{expense.category}</span>
                      </div>
                    </td>
                    <td className="text-muted text-sm">{expense.description}</td>
                    <td className="font-semibold text-sm">{expense.vehicle}</td>
                    <td className="text-muted text-xs">{expense.date}</td>
                    <td className="font-bold text-dark">{formatCurrency(expense.amount)}</td>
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
