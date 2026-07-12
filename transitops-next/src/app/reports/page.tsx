"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import AppShell from "@/components/layout/AppShell"
import { monthlyRevenue, vehicles, drivers, trips, fuelLogs, maintenanceLogs } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  BarChart3,
  Download,
  FileText,
  FileSpreadsheet,
  Calendar,
  TrendingUp,
  Filter,
} from "lucide-react"

const BRAND_BLUE = "#2563EB"
const BRAND_LIGHT = "#60A5FA"
const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
}

function ComingSoon({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-32"
    >
      <div className="relative mb-6">
        <div className="h-24 w-24 rounded-full bg-blue-50 flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
            <BarChart3 className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-yellow-400 border-2 border-white" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 text-center max-w-sm">
        This analytics module is under development and will be available in the next release.
      </p>
      <Badge variant="secondary" className="bg-blue-50 text-blue-700">
        Coming Soon
      </Badge>
    </motion.div>
  )
}

function StatCard({
  label,
  value,
  change,
  changeLabel,
  color,
}: {
  label: string
  value: string
  change: number
  changeLabel: string
  color: string
}) {
  return (
    <motion.div variants={fadeUp}>
      <Card className="rounded-2xl border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{label}</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
            </div>
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: color + "15" }}
            >
              <TrendingUp className="h-5 w-5" style={{ color }} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <span
              className={cn(
                "text-xs font-semibold",
                change >= 0 ? "text-emerald-600" : "text-red-500"
              )}
            >
              {change >= 0 ? "+" : ""}
              {change}%
            </span>
            <span className="text-xs text-gray-400">{changeLabel}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0)
  const totalExpenses = monthlyRevenue.reduce((s, m) => s + m.expenses, 0)
  const totalTrips = trips.length
  const totalFuelCost = fuelLogs.reduce((s, f) => s + f.cost, 0)
  const totalMaintenance = maintenanceLogs.reduce((s, m) => s + m.cost, 0)

  const vehicleStatusData = (() => {
    const counts: Record<string, number> = {}
    vehicles.forEach((v) => {
      counts[v.status] = (counts[v.status] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  })()

  const tripsByStatus = (() => {
    const counts: Record<string, number> = {}
    trips.forEach((t) => {
      counts[t.status] = (counts[t.status] || 0) + 1
    })
    return Object.entries(counts).map(([status, count]) => ({ status, count }))
  })()

  const revenueVsExpenses = monthlyRevenue.map((m) => ({
    month: m.month,
    revenue: m.revenue,
    expenses: m.expenses,
  }))

  const fleetPieData = [
    { name: "Active", value: vehicles.filter((v) => v.status === "active").length },
    { name: "Maintenance", value: vehicles.filter((v) => v.status === "maintenance").length },
    { name: "Idle", value: vehicles.filter((v) => v.status === "idle").length },
  ]

  const topRoutes = [
    { route: "Downtown → Airport", trips: 342, revenue: "$48,200" },
    { route: "Central Hub → North District", trips: 287, revenue: "$31,500" },
    { route: "South Terminal → City Center", trips: 264, revenue: "$28,900" },
    { route: "Airport → Business Park", trips: 231, revenue: "$26,400" },
    { route: "East Station → West End", trips: 198, revenue: "$22,100" },
  ]

  return (
    <AppShell>
      <div className="min-h-screen bg-gray-50/50 p-6 lg:p-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="max-w-7xl mx-auto space-y-6"
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
              <p className="text-sm text-gray-500 mt-1">
                Insights and performance metrics for your transit operations
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl gap-2">
                <FileText className="h-4 w-4" />
                PDF
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl gap-2">
                <FileSpreadsheet className="h-4 w-4" />
                Excel
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl gap-2">
                <Download className="h-4 w-4" />
                CSV
              </Button>
            </div>
          </motion.div>

          {/* Date Range Selector */}
          <motion.div variants={fadeUp}>
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    Date Range
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">
                      <span className="text-gray-900 font-medium">Jan 1, 2026</span>
                      <span className="text-gray-400">—</span>
                      <span className="text-gray-900 font-medium">Jul 12, 2026</span>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl gap-1.5">
                      <Filter className="h-3.5 w-3.5" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div variants={fadeUp}>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="rounded-xl bg-white border border-gray-200 p-1 h-auto">
                {["overview", "revenue", "trips", "fleet", "fuel", "drivers"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="rounded-lg px-4 py-2 text-sm font-medium capitalize data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* ==================== OVERVIEW TAB ==================== */}
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 space-y-6"
                >
                  {/* Summary Stats */}
                  <motion.div
                    variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                  >
                    <StatCard
                      label="Total Revenue"
                      value={`$${(totalRevenue / 1000).toFixed(0)}K`}
                      change={12.5}
                      changeLabel="vs last period"
                      color={BRAND_BLUE}
                    />
                    <StatCard
                      label="Total Trips"
                      value={totalTrips.toLocaleString()}
                      change={8.3}
                      changeLabel="vs last period"
                      color="#10B981"
                    />
                    <StatCard
                      label="Fuel Cost"
                      value={`$${(totalFuelCost / 1000).toFixed(1)}K`}
                      change={-3.2}
                      changeLabel="vs last period"
                      color="#F59E0B"
                    />
                    <StatCard
                      label="Maintenance Cost"
                      value={`$${(totalMaintenance / 1000).toFixed(1)}K`}
                      change={5.7}
                      changeLabel="vs last period"
                      color="#EF4444"
                    />
                  </motion.div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Revenue vs Expenses */}
                    <motion.div variants={fadeUp} className="lg:col-span-2">
                      <Card className="rounded-2xl border-0 shadow-sm">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base font-semibold text-gray-900">
                            Revenue vs Expenses
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={revenueVsExpenses}>
                                <defs>
                                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={BRAND_BLUE} stopOpacity={0.2} />
                                    <stop offset="95%" stopColor={BRAND_BLUE} stopOpacity={0} />
                                  </linearGradient>
                                  <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                                <XAxis
                                  dataKey="month"
                                  tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <YAxis
                                  tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                  axisLine={false}
                                  tickLine={false}
                                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
                                />
                                <Tooltip
                                  contentStyle={{
                                    borderRadius: "12px",
                                    border: "none",
                                    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                                  }}
                                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                                />
                                <Area
                                  type="monotone"
                                  dataKey="revenue"
                                  stroke={BRAND_BLUE}
                                  strokeWidth={2.5}
                                  fill="url(#gradRevenue)"
                                  name="Revenue"
                                />
                                <Area
                                  type="monotone"
                                  dataKey="expenses"
                                  stroke="#EF4444"
                                  strokeWidth={2}
                                  fill="url(#gradExpenses)"
                                  name="Expenses"
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Fleet Utilization Pie */}
                    <motion.div variants={fadeUp}>
                      <Card className="rounded-2xl border-0 shadow-sm h-full">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base font-semibold text-gray-900">
                            Fleet Utilization
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center">
                          <div className="h-52 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={fleetPieData}
                                  cx="50%"
                                  cy="50%"
                                  innerRadius={55}
                                  outerRadius={85}
                                  paddingAngle={4}
                                  dataKey="value"
                                  strokeWidth={0}
                                >
                                  {fleetPieData.map((_, idx) => (
                                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip
                                  contentStyle={{
                                    borderRadius: "12px",
                                    border: "none",
                                    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                                  }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                            {fleetPieData.map((entry, idx) => (
                              <div key={entry.name} className="flex items-center gap-1.5">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                />
                                <span className="text-xs text-gray-600">
                                  {entry.name} ({entry.value})
                                </span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* ==================== REVENUE TAB ==================== */}
              {activeTab === "revenue" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 space-y-6"
                >
                  <motion.div variants={fadeUp}>
                    <Card className="rounded-2xl border-0 shadow-sm">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base font-semibold text-gray-900">
                            Monthly Revenue Trend
                          </CardTitle>
                          <Badge className="bg-blue-50 text-blue-700 rounded-lg">
                            Total: ${(totalRevenue / 1000).toFixed(0)}K
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="h-80">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueVsExpenses}>
                              <defs>
                                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor={BRAND_BLUE} stopOpacity={0.25} />
                                  <stop offset="95%" stopColor={BRAND_BLUE} stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                              <XAxis
                                dataKey="month"
                                tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                axisLine={false}
                                tickLine={false}
                              />
                              <YAxis
                                tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
                              />
                              <Tooltip
                                contentStyle={{
                                  borderRadius: "12px",
                                  border: "none",
                                  boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                                }}
                                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                              />
                              <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke={BRAND_BLUE}
                                strokeWidth={3}
                                fill="url(#revGrad)"
                                name="Revenue"
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Revenue Table */}
                  <motion.div variants={fadeUp}>
                    <Card className="rounded-2xl border-0 shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold text-gray-900">
                          Monthly Breakdown
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-100">
                                <th className="pb-3 text-left font-medium text-gray-500">Month</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Revenue</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Expenses</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Profit</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Margin</th>
                              </tr>
                            </thead>
                            <tbody>
                              {monthlyRevenue.map((m) => {
                                const profit = m.revenue - m.expenses
                                const margin = ((profit / m.revenue) * 100).toFixed(1)
                                return (
                                  <tr key={m.month} className="border-b border-gray-50 last:border-0">
                                    <td className="py-3 font-medium text-gray-900">{m.month}</td>
                                    <td className="py-3 text-right text-gray-700">
                                      ${m.revenue.toLocaleString()}
                                    </td>
                                    <td className="py-3 text-right text-gray-700">
                                      ${m.expenses.toLocaleString()}
                                    </td>
                                    <td className={cn("py-3 text-right font-medium", profit >= 0 ? "text-emerald-600" : "text-red-500")}>
                                      ${profit.toLocaleString()}
                                    </td>
                                    <td className="py-3 text-right">
                                      <Badge
                                        variant="secondary"
                                        className={cn(
                                          "rounded-lg text-xs",
                                          Number(margin) > 20
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "bg-amber-50 text-amber-700"
                                        )}
                                      >
                                        {margin}%
                                      </Badge>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              )}

              {/* ==================== TRIPS TAB ==================== */}
              {activeTab === "trips" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 space-y-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Trips by Status */}
                    <motion.div variants={fadeUp}>
                      <Card className="rounded-2xl border-0 shadow-sm">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base font-semibold text-gray-900">
                            Trips by Status
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={tripsByStatus} barSize={40}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                                <XAxis
                                  dataKey="status"
                                  tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                  axisLine={false}
                                  tickLine={false}
                                  className="capitalize"
                                />
                                <YAxis
                                  tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <Tooltip
                                  contentStyle={{
                                    borderRadius: "12px",
                                    border: "none",
                                    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                                  }}
                                />
                                <Bar
                                  dataKey="count"
                                  name="Trips"
                                  radius={[8, 8, 0, 0]}
                                >
                                  {tripsByStatus.map((_, idx) => (
                                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Quick Stats */}
                    <motion.div variants={fadeUp}>
                      <Card className="rounded-2xl border-0 shadow-sm h-full">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base font-semibold text-gray-900">
                            Trip Summary
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="rounded-xl bg-blue-50 p-4">
                            <p className="text-sm text-blue-600 font-medium">Total Trips</p>
                            <p className="text-3xl font-bold text-blue-700 mt-1">{totalTrips}</p>
                          </div>
                          {tripsByStatus.map((item, idx) => (
                            <div key={item.status} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-3 w-3 rounded-full"
                                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                />
                                <span className="text-sm text-gray-700 capitalize">{item.status}</span>
                              </div>
                              <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>

                  {/* Top Routes */}
                  <motion.div variants={fadeUp}>
                    <Card className="rounded-2xl border-0 shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold text-gray-900">
                          Top Routes
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-100">
                                <th className="pb-3 text-left font-medium text-gray-500">Rank</th>
                                <th className="pb-3 text-left font-medium text-gray-500">Route</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Trips</th>
                                <th className="pb-3 text-right font-medium text-gray-500">Revenue</th>
                              </tr>
                            </thead>
                            <tbody>
                              {topRoutes.map((r, idx) => (
                                <tr key={r.route} className="border-b border-gray-50 last:border-0">
                                  <td className="py-3">
                                    <span
                                      className={cn(
                                        "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                                        idx === 0
                                          ? "bg-yellow-100 text-yellow-700"
                                          : idx === 1
                                            ? "bg-gray-100 text-gray-600"
                                            : idx === 2
                                              ? "bg-orange-100 text-orange-700"
                                              : "bg-gray-50 text-gray-500"
                                      )}
                                    >
                                      {idx + 1}
                                    </span>
                                  </td>
                                  <td className="py-3 font-medium text-gray-900">{r.route}</td>
                                  <td className="py-3 text-right text-gray-700">{r.trips}</td>
                                  <td className="py-3 text-right font-medium text-emerald-600">
                                    {r.revenue}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              )}

              {/* ==================== FLEET TAB ==================== */}
              {activeTab === "fleet" && <ComingSoon title="Fleet Analytics" />}

              {/* ==================== FUEL TAB ==================== */}
              {activeTab === "fuel" && <ComingSoon title="Fuel Analytics" />}

              {/* ==================== DRIVERS TAB ==================== */}
              {activeTab === "drivers" && <ComingSoon title="Driver Analytics" />}
            </Tabs>
          </motion.div>
        </motion.div>
      </div>
    </AppShell>
  )
}
