"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Filter,
  AlertTriangle,
  Wrench,
  MapPin,
  Fuel,
  Clock,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};

type NotificationType = "maintenance" | "trip" | "alert" | "fuel";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "maintenance",
    title: "Vehicle MH-12-AB-1234 needs oil change",
    description: "Scheduled service overdue by 3 days. Engine oil filter replacement required.",
    timeAgo: "5 min ago",
    unread: true,
  },
  {
    id: "2",
    type: "trip",
    title: "Trip #1024 dispatched successfully",
    description: "Mumbai to Pune route assigned to Driver Rajesh Kumar. ETA 4h 30m.",
    timeAgo: "12 min ago",
    unread: false,
  },
  {
    id: "3",
    type: "alert",
    title: "Driver license expiring in 15 days",
    description: "Amit Sharma's commercial driving license expires on 27 Jul 2026. Renewal required.",
    timeAgo: "28 min ago",
    unread: true,
  },
  {
    id: "4",
    type: "fuel",
    title: "Fuel log recorded for vehicle DL-01-CD-5678",
    description: "42.5L diesel filled at HP Pump, Delhi. Total cost ₹4,845.",
    timeAgo: "1 hr ago",
    unread: false,
  },
  {
    id: "5",
    type: "alert",
    title: "Vehicle KA-05-EF-9012 crossing speed limit",
    description: "GPS detected 112 km/h in an 80 km/h zone on NH-48 near Bangalore.",
    timeAgo: "1 hr ago",
    unread: true,
  },
  {
    id: "6",
    type: "maintenance",
    title: "Brake pad replacement due for GJ-06-GH-3456",
    description: "Front brake pads at 12% remaining. Schedule workshop visit immediately.",
    timeAgo: "2 hr ago",
    unread: true,
  },
  {
    id: "7",
    type: "trip",
    title: "Trip #1019 completed successfully",
    description: "Delhi to Jaipur delivery completed. Goods received by Consignee Pvt Ltd.",
    timeAgo: "2 hr ago",
    unread: false,
  },
  {
    id: "8",
    type: "fuel",
    title: "Unusual fuel consumption detected on MH-14-IJ-7890",
    description: "Consumption 38% above average on last trip. Possible fuel theft or leak.",
    timeAgo: "3 hr ago",
    unread: true,
  },
  {
    id: "9",
    type: "alert",
    title: "Insurance renewal due for 3 vehicles",
    description: "MH-12-AB-1234, DL-01-CD-5678, and KA-05-EF-9012 policies expire next week.",
    timeAgo: "3 hr ago",
    unread: false,
  },
  {
    id: "10",
    type: "maintenance",
    title: "Tyre rotation recommended for TN-07-KL-2345",
    description: "Front tyres at 40% tread depth after 35,000 km. Rotation advised.",
    timeAgo: "4 hr ago",
    unread: false,
  },
  {
    id: "11",
    type: "trip",
    title: "Trip #1025 delayed due to traffic",
    description: "Chennai to Coimbatore route delayed by 45 min. Updated ETA: 9:15 PM.",
    timeAgo: "4 hr ago",
    unread: true,
  },
  {
    id: "12",
    type: "alert",
    title: "Fleet compliance audit scheduled",
    description: "Annual fleet compliance audit on 20 Jul 2026. Ensure all documents are updated.",
    timeAgo: "5 hr ago",
    unread: false,
  },
  {
    id: "13",
    type: "fuel",
    title: "Fuel budget alert: 85% consumed",
    description: "Monthly fuel budget utilization at 85%. ₹1.2L remaining for July.",
    timeAgo: "5 hr ago",
    unread: true,
  },
  {
    id: "14",
    type: "maintenance",
    title: "AC compressor failure on RJ-14-MN-6789",
    description: "Driver reported AC malfunction. Vehicle rerouted to nearest service center.",
    timeAgo: "6 hr ago",
    unread: false,
  },
  {
    id: "15",
    type: "trip",
    title: "New trip request from client: Tata Steel",
    description: "12-ton cargo pickup from Jamshedpur to Kolkata. Urgent dispatch needed.",
    timeAgo: "7 hr ago",
    unread: true,
  },
  {
    id: "16",
    type: "alert",
    title: "Driver Vikram Patil alcohol test positive",
    description: "Pre-trip breathalyzer test failed. Driver suspended pending investigation.",
    timeAgo: "8 hr ago",
    unread: false,
  },
  {
    id: "17",
    type: "fuel",
    title: "Diesel price increase effective tomorrow",
    description: "Fuel rates rising by ₹1.50/L. Consider refueling fleet vehicles today.",
    timeAgo: "9 hr ago",
    unread: true,
  },
  {
    id: "18",
    type: "maintenance",
    title: "Annual fitness certificate expiring for DL-01-CD-5678",
    description: "Vehicle fitness certificate valid until 31 Jul 2026. Schedule RTO inspection.",
    timeAgo: "10 hr ago",
    unread: false,
  },
  {
    id: "19",
    type: "trip",
    title: "Trip #1022 route optimized",
    description: "AI suggested alternate route saved 28 km and ₹340 in fuel costs.",
    timeAgo: "11 hr ago",
    unread: false,
  },
  {
    id: "20",
    type: "alert",
    title: "Fleet GPS tracker offline on 2 vehicles",
    description: "MH-14-IJ-7890 and GJ-06-GH-3456 GPS signals lost for over 1 hour.",
    timeAgo: "12 hr ago",
    unread: true,
  },
];

const typeConfig: Record<
  NotificationType,
  { icon: typeof Wrench; bgColor: string; iconColor: string }
> = {
  maintenance: {
    icon: Wrench,
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  trip: {
    icon: MapPin,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  alert: {
    icon: AlertTriangle,
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  fuel: {
    icon: Fuel,
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
};

const filterTabs = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "maintenance", label: "Maintenance" },
  { id: "trip", label: "Trips" },
  { id: "alert", label: "Alerts" },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") return notifications;
    if (activeFilter === "unread") return notifications.filter((n) => n.unread);
    return notifications.filter((n) => n.type === activeFilter);
  }, [notifications, activeFilter]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  return (
    <AppShell>
      <motion.div
        className="space-y-6 p-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
                {unreadCount > 0 && (
                  <Badge className="bg-blue-600 text-white hover:bg-blue-600">
                    {unreadCount} unread
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground">
                Stay updated with fleet alerts, trip updates, and maintenance schedules.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl text-sm font-semibold"
                onClick={markAllRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck className="mr-1.5 h-4 w-4" />
                Mark All Read
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-rose-200 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
                onClick={clearAll}
                disabled={notifications.length === 0}
              >
                <Trash2 className="mr-1.5 h-4 w-4" />
                Clear All
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div variants={item}>
          <Card className="rounded-2xl">
            <CardContent className="p-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="mr-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
                  <Filter className="h-4 w-4" />
                  Filter
                </div>
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
                      activeFilter === tab.id
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                    {tab.id === "unread" && unreadCount > 0 && (
                      <span
                        className={`ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                          activeFilter === "unread"
                            ? "bg-white/20 text-white"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {unreadCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notification List */}
        <motion.div variants={item} className="space-y-2">
          {filteredNotifications.length === 0 && (
            <Card className="rounded-2xl">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Bell className="h-12 w-12 text-slate-300" />
                <p className="mt-4 text-sm font-medium text-slate-500">
                  No notifications
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {activeFilter === "unread"
                    ? "All caught up! No unread notifications."
                    : "No notifications in this category."}
                </p>
              </CardContent>
            </Card>
          )}

          {filteredNotifications.map((notification) => {
            const config = typeConfig[notification.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={notification.id}
                variants={item}
                layout
                className="group"
              >
                <Card
                  className={`rounded-2xl border transition-all duration-200 hover:shadow-md ${
                    notification.unread
                      ? "border-blue-100 bg-blue-50/30 shadow-sm"
                      : "border-slate-100 bg-white"
                  }`}
                >
                  <CardContent className="flex items-start gap-4 p-4">
                    {/* Type Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.bgColor}`}
                    >
                      <Icon className={`h-5 w-5 ${config.iconColor}`} />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-sm ${
                              notification.unread
                                ? "font-bold text-slate-900"
                                : "font-semibold text-slate-700"
                            }`}
                          >
                            {notification.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                            {notification.description}
                          </p>
                        </div>

                        {/* Status Indicator */}
                        <div className="flex shrink-0 items-center gap-2">
                          {notification.unread ? (
                            <Badge
                              variant="outline"
                              className="border-blue-200 bg-blue-100 text-blue-700 hover:bg-blue-100"
                            >
                              New
                            </Badge>
                          ) : (
                            <Check className="h-4 w-4 text-emerald-500" />
                          )}
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <Clock className="h-3 w-3" />
                          {notification.timeAgo}
                        </div>

                        {notification.unread && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 rounded-lg px-2.5 text-xs font-medium text-blue-600 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-blue-50"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <Check className="mr-1 h-3 w-3" />
                            Mark read
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
