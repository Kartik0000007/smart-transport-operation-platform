"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Bell,
  Key,
  Activity,
  Route,
  Truck,
  Award,
  Edit,
  Camera,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <MainLayout>
      <div className="max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Profile</h1>
            <p className="page-subtitle">Manage your account settings and preferences</p>
          </div>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4" />
            Edit Profile
          </Button>
        </motion.div>

        {/* Profile Header */}
        <AnimatedCard delay={0.1} className="p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <Avatar name="Admin User" size="xl" className="w-24 h-24 text-2xl" />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold text-dark">Admin User</h2>
              <p className="text-muted text-sm mt-0.5">Fleet Manager · TransitOps</p>
              <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <Mail className="h-4 w-4" />
                  admin@transitops.com
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <Phone className="h-4 w-4" />
                  +91 98765 43210
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-4 w-4" />
                  Mumbai, India
                </div>
              </div>
            </div>
          </div>
        </AnimatedCard>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info */}
            <AnimatedCard delay={0.15} className="p-6">
              <h3 className="section-title">Personal Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", value: "Admin User" },
                  { label: "Email", value: "admin@transitops.com" },
                  { label: "Phone", value: "+91 98765 43210" },
                  { label: "Role", value: "Fleet Manager" },
                  { label: "Department", value: "Operations" },
                  { label: "Join Date", value: "Jan 1, 2024" },
                  { label: "Employee ID", value: "EMP-001" },
                  { label: "Reporting To", value: "Director Ops" },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[11px] text-muted uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-sm font-semibold text-dark">{item.value}</p>
                  </div>
                ))}
              </div>
            </AnimatedCard>

            {/* Activity */}
            <AnimatedCard delay={0.2} className="p-6">
              <h3 className="section-title">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { icon: <Truck className="h-4 w-4" />, text: "Added vehicle VH-011 to fleet", time: "2 hours ago", color: "bg-primary/10 text-primary" },
                  { icon: <Route className="h-4 w-4" />, text: "Approved trip TR-003", time: "5 hours ago", color: "bg-success/10 text-success" },
                  { icon: <Shield className="h-4 w-4" />, text: "Updated security settings", time: "1 day ago", color: "bg-warning/10 text-warning" },
                  { icon: <Activity className="h-4 w-4" />, text: "Generated monthly report", time: "2 days ago", color: "bg-primary/10 text-primary" },
                  { icon: <Key className="h-4 w-4" />, text: "Changed password", time: "3 days ago", color: "bg-danger/10 text-danger" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${activity.color}`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-dark">{activity.text}</p>
                      <p className="text-xs text-muted">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedCard>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Performance */}
            <AnimatedCard delay={0.25} className="p-6">
              <h3 className="section-title">Performance</h3>
              <div className="space-y-4">
                {[
                  { label: "Fleet Efficiency", value: 78 },
                  { label: "Cost Management", value: 85 },
                  { label: "On-Time Delivery", value: 92 },
                  { label: "Driver Satisfaction", value: 88 },
                ].map((item) => (
                  <div key={item.label}>
                    <ProgressBar value={item.value} showLabel size="md" />
                    <p className="text-xs text-muted mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedCard>

            {/* Quick Stats */}
            <AnimatedCard delay={0.3} className="p-6">
              <h3 className="section-title">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Trips Managed", value: "341", icon: <Route className="h-4 w-4 text-primary" /> },
                  { label: "Reports Generated", value: "28", icon: <Activity className="h-4 w-4 text-success" /> },
                  { label: "Tasks Completed", value: "156", icon: <Award className="h-4 w-4 text-warning" /> },
                  { label: "Days Active", value: "198", icon: <Calendar className="h-4 w-4 text-primary" /> },
                ].map((stat) => (
                  <div key={stat.label} className="p-3 bg-gray-50 rounded-xl text-center">
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <p className="text-lg font-bold text-dark">{stat.value}</p>
                    <p className="text-[10px] text-muted uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedCard>

            {/* Settings Shortcuts */}
            <AnimatedCard delay={0.35} className="p-6">
              <h3 className="section-title">Settings</h3>
              <div className="space-y-2">
                {[
                  { icon: <Bell className="h-4 w-4" />, label: "Notifications", desc: "Manage alerts" },
                  { icon: <Shield className="h-4 w-4" />, label: "Security", desc: "Password & 2FA" },
                  { icon: <Key className="h-4 w-4" />, label: "API Keys", desc: "Manage tokens" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-muted">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-dark">{item.label}</p>
                      <p className="text-xs text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
