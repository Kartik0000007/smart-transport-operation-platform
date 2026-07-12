"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { notifications } from "@/data/mock-data";
import {
  AlertTriangle,
  CheckCircle,
  Info,
  Trash2,
  CheckCheck,
  Settings,
} from "lucide-react";

const typeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  warning: { icon: <AlertTriangle className="h-4 w-4 text-warning" />, color: "bg-warning/10" },
  success: { icon: <CheckCircle className="h-4 w-4 text-success" />, color: "bg-success/10" },
  info: { icon: <Info className="h-4 w-4 text-primary" />, color: "bg-primary/10" },
  danger: { icon: <AlertTriangle className="h-4 w-4 text-danger" />, color: "bg-danger/10" },
};

export default function NotificationsPage() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MainLayout>
      <div className="max-w-[800px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Notifications</h1>
            <p className="page-subtitle">{unreadCount} unread notifications</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <CheckCheck className="h-4 w-4" />
              Mark All Read
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        <AnimatedCard delay={0.1} className="overflow-hidden p-0">
          <div className="divide-y divide-border/50">
            {notifications.map((notification, index) => {
              const config = typeConfig[notification.type] || typeConfig.info;
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className={`flex items-start gap-4 p-5 hover:bg-gray-50/50 transition-colors ${
                    !notification.read ? "bg-primary/[0.02]" : ""
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${config.color}`}>
                    {config.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm ${notification.read ? "text-dark" : "font-semibold text-dark"}`}>
                        {notification.title}
                      </p>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="text-xs text-muted mt-1">{notification.time}</p>
                  </div>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 text-muted hover:text-dark transition-colors shrink-0">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </AnimatedCard>
      </div>
    </MainLayout>
  );
}
