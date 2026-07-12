"use client";

import { useMemo } from "react";
import { expenses, vehicles } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  Plus,
  Download,
  Filter,
  Receipt,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

const categoryBadgeConfig: Record<string, { className: string; color: string }> = {
  fuel: {
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
    color: "#D97706",
  },
  maintenance: {
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
    color: "#2563EB",
  },
  insurance: {
    className:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800",
    color: "#9333EA",
  },
  tolls: {
    className:
      "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950 dark:text-gray-300 dark:border-gray-800",
    color: "#6B7280",
  },
  salaries: {
    className:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800",
    color: "#16A34A",
  },
  permits: {
    className:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800",
    color: "#4F46E5",
  },
  repairs: {
    className:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
    color: "#DC2626",
  },
};

const categoryIcons: Record<string, string> = {
  fuel: "⛽",
  maintenance: "🔧",
  insurance: "🛡️",
  tolls: "🛣️",
  salaries: "👥",
  permits: "📋",
  repairs: "🛠️",
};

const PIE_COLORS: Record<string, string> = {
  fuel: "#D97706",
  maintenance: "#2563EB",
  insurance: "#9333EA",
  tolls: "#6B7280",
  salaries: "#16A34A",
  permits: "#4F46E5",
  repairs: "#DC2626",
};

function getVehicleRegistration(vehicleId: string): string {
  const vehicle = vehicles.find((v) => v.id === vehicleId);
  return vehicle ? vehicle.registration : "Unknown";
}

function formatCurrency(amount: number): string {
  return "$" + amount.toLocaleString("en-IN");
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function ExpensesPage() {
  const stats = useMemo(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const months = new Set(expenses.map((e) => {
      const d = new Date(e.date);
      return `${d.getMonth()}-${d.getFullYear()}`;
    }));
    const monthlyAverage = months.size > 0 ? totalExpenses / months.size : 0;

    const categoryTotals: Record<string, number> = {};
    expenses.forEach((exp) => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });
    const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    return { totalExpenses, monthlyAverage, highestCategory };
  }, []);

  const categoryData = useMemo(() => {
    const grouped: Record<string, number> = {};
    expenses.forEach((exp) => {
      grouped[exp.category] = (grouped[exp.category] || 0) + exp.amount;
    });
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, []);

  const monthlyData = useMemo(() => {
    const grouped: Record<string, number> = {};
    expenses.forEach((exp) => {
      const d = new Date(exp.date);
      const key = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
      grouped[key] = (grouped[key] || 0) + exp.amount;
    });
    return Object.entries(grouped)
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => {
        const aDate = new Date(a.month);
        const bDate = new Date(b.month);
        return aDate.getTime() - bDate.getTime();
      });
  }, []);

  return (
    <AppShell>
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Expense Management
              </h1>
              <p className="text-muted-foreground">
                Track and manage all fleet expenses across your operations.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button>
                <Plus className="h-4 w-4" />
                Add Expense
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-950">
                  <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  12.4%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  {formatCurrency(stats.totalExpenses)}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Total Expenses
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950">
                  <Receipt className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  8.2%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold">
                  {formatCurrency(stats.monthlyAverage)}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Monthly Average
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950">
                  <Filter className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  15.3%
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold capitalize">
                  {stats.highestCategory ? stats.highestCategory[0] : "N/A"}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Highest Category
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Row */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {/* Pie Chart */}
          <Card className="rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Expenses by Category
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Distribution of expenses across categories
              </p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex h-[300px] items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {categoryData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={PIE_COLORS[entry.name] || "#6B7280"}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                        fontSize: "13px",
                      }}
                      formatter={(value: number) => [
                        formatCurrency(value),
                        "Amount",
                      ]}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      formatter={(value: string) => (
                        <span className="text-sm capitalize">{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card className="rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Monthly Expenses Trend
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Total expenses per month
              </p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyData}
                    margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#E5E7EB"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7280", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7280", fontSize: 12 }}
                      tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                        fontSize: "13px",
                      }}
                      formatter={(value: number) => [
                        formatCurrency(value),
                        "Expenses",
                      ]}
                    />
                    <Bar
                      dataKey="amount"
                      fill="#7C3AED"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Cards */}
        <motion.div variants={itemVariants}>
          <h2 className="mb-4 text-lg font-semibold">Expense Categories</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categoryData.map((cat) => {
              const percentage = stats.totalExpenses > 0
                ? ((cat.value / stats.totalExpenses) * 100).toFixed(1)
                : "0";
              return (
                <Card key={cat.name} className="rounded-2xl">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
                        <span className="text-xl">{categoryIcons[cat.name]}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-medium",
                          categoryBadgeConfig[cat.name]?.className
                        )}
                      >
                        {percentage}%
                      </Badge>
                    </div>
                    <div className="mt-3">
                      <span className="text-xl font-bold">
                        {formatCurrency(cat.value)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-muted-foreground capitalize">
                      {cat.name}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </motion.div>

        {/* Expense Table */}
        <motion.div variants={itemVariants}>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                All Expenses
              </CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Date
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Category
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Vehicle
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Description
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Amount
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense) => {
                    const badgeConfig = categoryBadgeConfig[expense.category];
                    return (
                      <tr
                        key={expense.id}
                        className="border-b transition-colors hover:bg-muted/30 last:border-0"
                      >
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-muted-foreground">
                            {formatDate(expense.date)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <Badge
                            variant="outline"
                            className={cn("font-medium capitalize", badgeConfig?.className)}
                          >
                            {expense.category}
                          </Badge>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-mono text-sm font-semibold tracking-wide text-foreground">
                            {getVehicleRegistration(expense.vehicleId)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="text-sm text-muted-foreground max-w-[250px] truncate block">
                            {expense.description}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <span className="font-medium text-foreground">
                            {formatCurrency(expense.amount)}
                          </span>
                        </td>
                        <td className="h-14 px-4 align-middle">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {expenses.length}
                </span>{" "}
                expenses
              </p>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
