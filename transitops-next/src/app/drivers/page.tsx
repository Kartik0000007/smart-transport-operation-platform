"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import { drivers, trips } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Phone,
  Mail,
  Award,
  Star,
  Shield,
  Plus,
  MapPin,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 14 } },
};

const avatarColors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-pink-500",
  "bg-orange-500",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function getSafetyColor(score: number) {
  if (score > 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-rose-600";
}

function getStatusBadge(status: string) {
  const styles: Record<string, string> = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "on leave": "bg-amber-50 text-amber-700 border-amber-200",
    suspended: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return styles[status.toLowerCase()] || "bg-slate-50 text-slate-700 border-slate-200";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i < Math.floor(rating)
              ? "fill-amber-400 text-amber-400"
              : i < rating
                ? "fill-amber-400/50 text-amber-400/50"
                : "fill-slate-200 text-slate-200"
          )}
        />
      ))}
      <span className="ml-1 text-xs font-medium text-slate-500">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function DriversPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const driverList = drivers ?? [];

  const filteredDrivers = driverList.filter((driver: any) => {
    const matchesSearch =
      driver.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone?.includes(searchQuery) ||
      driver.licenseNumber?.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "all") return matchesSearch;
    return matchesSearch && driver.status?.toLowerCase() === activeTab;
  });

  const totalDrivers = driverList.length || 10;
  const activeDrivers = driverList.filter((d: any) => d.status?.toLowerCase() === "active").length || 8;
  const avgSafety =
    driverList.length > 0
      ? Math.round(driverList.reduce((sum: number, d: any) => sum + (d.safetyScore ?? 0), 0) / driverList.length)
      : 85;

  const getTripCount = (driverId: string) =>
    (trips ?? []).filter((t: any) => t.driverId === driverId).length;

  return (
    <AppShell>
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Driver Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your fleet drivers, credentials, and performance.
            </p>
          </div>
          <Button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300 active:scale-[0.98]">
            <Plus className="h-4 w-4" />
            Add Driver
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search drivers by name, email, license..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border-slate-200 bg-white pl-10 text-sm shadow-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Drivers", value: totalDrivers, icon: Shield, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Active", value: activeDrivers, icon: Award, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Avg Safety Score", value: avgSafety, icon: Shield, color: "text-violet-600", bg: "bg-violet-50" },
          ].map((stat) => (
            <Card key={stat.label} className="rounded-2xl border-slate-100 shadow-sm transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", stat.bg)}>
                  <stat.icon className={cn("h-5 w-5", stat.color)} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs & Driver Cards */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 rounded-xl bg-white p-1 shadow-sm">
            <TabsTrigger
              value="all"
              className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="active"
              className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Active
            </TabsTrigger>
            <TabsTrigger
              value="on leave"
              className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              On Leave
            </TabsTrigger>
            <TabsTrigger
              value="suspended"
              className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Suspended
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              key={activeTab}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredDrivers.length === 0 && (
                <div className="col-span-full py-16 text-center">
                  <MapPin className="mx-auto h-10 w-10 text-slate-300" />
                  <p className="mt-3 text-sm font-medium text-slate-500">No drivers found</p>
                  <p className="mt-1 text-xs text-slate-400">Try adjusting your search or filters.</p>
                </div>
              )}

              {filteredDrivers.map((driver: any) => {
                const totalTrips = getTripCount(driver.id);
                return (
                  <motion.div key={driver.id} variants={item}>
                    <Card className="group rounded-2xl border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60">
                      <CardContent className="p-6">
                        {/* Top row: avatar + info */}
                        <div className="mb-4 flex items-start gap-4">
                          <Avatar className="h-14 w-14 ring-2 ring-white shadow-sm">
                            <AvatarFallback
                              className={cn(
                                "text-sm font-bold text-white",
                                getAvatarColor(driver.name ?? "Unknown")
                              )}
                            >
                              {getInitials(driver.name ?? "Unknown")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="truncate text-base font-bold text-slate-900">
                                {driver.name}
                              </h3>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                                  getStatusBadge(driver.status ?? "active")
                                )}
                              >
                                {driver.status ?? "Active"}
                              </Badge>
                            </div>
                            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                              <Phone className="h-3 w-3" />
                              <span>{driver.phone}</span>
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                              <Mail className="h-3 w-3" />
                              <span className="truncate">{driver.email}</span>
                            </div>
                          </div>
                        </div>

                        {/* License & safety */}
                        <div className="mb-4 rounded-xl bg-slate-50 p-3.5">
                          <div className="mb-2 flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-500">License</span>
                            <span className="font-semibold text-slate-700">
                              {driver.licenseNumber ?? "N/A"}
                            </span>
                          </div>
                          <div className="mb-3 flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-500">Expires</span>
                            <span className="font-semibold text-slate-700">
                              {driver.licenseExpiry
                                ? new Date(driver.licenseExpiry).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })
                                : "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-slate-500">Safety Score</span>
                            <span
                              className={cn(
                                "text-lg font-bold",
                                getSafetyColor(driver.safetyScore ?? 0)
                              )}
                            >
                              {driver.safetyScore ?? "N/A"}
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                (driver.safetyScore ?? 0) > 80
                                  ? "bg-emerald-500"
                                  : (driver.safetyScore ?? 0) >= 60
                                    ? "bg-amber-500"
                                    : "bg-rose-500"
                              )}
                              style={{
                                width: `${Math.min(driver.safetyScore ?? 0, 100)}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Rating + trips */}
                        <div className="mb-4 flex items-center justify-between">
                          <StarRating rating={driver.rating ?? 0} />
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <MapPin className="h-3 w-3" />
                            {totalTrips} trips
                          </span>
                        </div>

                        {/* Action */}
                        <Button
                          variant="outline"
                          className="w-full rounded-xl border-slate-200 text-sm font-semibold text-slate-700 transition-all group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700"
                        >
                          View Profile
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    </AppShell>
  );
}
