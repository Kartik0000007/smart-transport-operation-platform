"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const fuelData = [
  { month: "Jan", cost: 42500, liters: 5312, costPerLiter: 8.0 },
  { month: "Feb", cost: 38200, liters: 4775, costPerLiter: 8.0 },
  { month: "Mar", cost: 45800, liters: 5542, costPerLiter: 8.26 },
  { month: "Apr", cost: 41300, liters: 4916, costPerLiter: 8.4 },
  { month: "May", cost: 47600, liters: 5600, costPerLiter: 8.5 },
  { month: "Jun", cost: 44100, liters: 5105, costPerLiter: 8.64 },
]

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value)

const totalCost = fuelData.reduce((sum, d) => sum + d.cost, 0)
const totalLiters = fuelData.reduce((sum, d) => sum + d.liters, 0)
const avgCostPerLiter = totalCost / totalLiters

const summaryStats = [
  { label: "Total Fuel Cost", value: formatCurrency(totalCost) },
  { label: "Avg Cost / Liter", value: `₹${avgCostPerLiter.toFixed(2)}` },
  { label: "Total Liters", value: totalLiters.toLocaleString("en-IN") },
]

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) => {
  if (active && payload && payload.length) {
    const item = fuelData.find((d) => d.month === label)
    return (
      <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg">
        <p className="mb-2 text-sm font-medium text-gray-900">{label}</p>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between gap-6">
            <span className="text-gray-500">Cost:</span>
            <span className="font-medium text-gray-900">
              {formatCurrency(payload[0].value)}
            </span>
          </div>
          {item && (
            <>
              <div className="flex justify-between gap-6">
                <span className="text-gray-500">Liters:</span>
                <span className="font-medium text-gray-900">
                  {item.liters.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="text-gray-500">Per Liter:</span>
                <span className="font-medium text-gray-900">
                  ₹{item.costPerLiter.toFixed(2)}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }
  return null
}

export default function FuelCostChart() {
  return (
    <Card className="rounded-2xl border-gray-100 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Monthly Fuel Costs
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid grid-cols-3 gap-4">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-gray-50 px-4 py-3"
            >
              <p className="text-xs font-medium text-gray-500">{stat.label}</p>
              <p className="mt-1 text-lg font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={fuelData}
              margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fuelBarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#F1F5F9"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94A3B8" }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94A3B8" }}
                tickFormatter={(v: number) =>
                  v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`
                }
                dx={-4}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(241, 245, 249, 0.6)" }} />
              <Bar
                dataKey="cost"
                fill="url(#fuelBarGradient)"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
