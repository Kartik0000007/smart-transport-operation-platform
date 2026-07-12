"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Bell,
  Globe,
  Shield,
  Key,
  Palette,
  Monitor,
  Save,
} from "lucide-react";
import { useState } from "react";

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
        enabled ? "bg-primary" : "bg-gray-200"
      }`}
    >
      <div
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
          enabled ? "translate-x-[22px]" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <MainLayout>
      <div className="max-w-[1000px] mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
          <div>
            <h1 className="page-title">Settings</h1>
            <p className="page-subtitle">Manage your application preferences</p>
          </div>
        </motion.div>

        {/* Appearance */}
        <AnimatedCard delay={0.1} className="p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-dark">Appearance</h3>
              <p className="text-xs text-muted">Customize the look and feel</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                {darkMode ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-warning" />}
                <div>
                  <p className="text-sm font-medium text-dark">Dark Mode</p>
                  <p className="text-xs text-muted">Toggle between light and dark theme</p>
                </div>
              </div>
              <ToggleSwitch enabled={darkMode} onChange={() => setDarkMode(!darkMode)} />
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Monitor className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-dark">Compact Mode</p>
                  <p className="text-xs text-muted">Reduce spacing for more content</p>
                </div>
              </div>
              <ToggleSwitch enabled={false} onChange={() => {}} />
            </div>
          </div>
        </AnimatedCard>

        {/* Notifications */}
        <AnimatedCard delay={0.15} className="p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <Bell className="h-5 w-5 text-warning" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-dark">Notifications</h3>
              <p className="text-xs text-muted">Configure notification preferences</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: "Push Notifications", desc: "Receive push notifications", enabled: notifications, onChange: () => setNotifications(!notifications) },
              { label: "Email Alerts", desc: "Get alerts via email", enabled: emailAlerts, onChange: () => setEmailAlerts(!emailAlerts) },
              { label: "SMS Alerts", desc: "Get alerts via SMS", enabled: smsAlerts, onChange: () => setSmsAlerts(!smsAlerts) },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-dark">{item.label}</p>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
                <ToggleSwitch enabled={item.enabled} onChange={item.onChange} />
              </div>
            ))}
          </div>
        </AnimatedCard>

        {/* Security */}
        <AnimatedCard delay={0.2} className="p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-success" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-dark">Security</h3>
              <p className="text-xs text-muted">Manage your security settings</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Key className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-dark">Two-Factor Authentication</p>
                  <p className="text-xs text-muted">Add an extra layer of security</p>
                </div>
              </div>
              <ToggleSwitch enabled={twoFactor} onChange={() => setTwoFactor(!twoFactor)} />
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-dark">Password</p>
                  <p className="text-xs text-muted">Last changed 30 days ago</p>
                </div>
                <Button variant="outline" size="sm">Change Password</Button>
              </div>
            </div>
          </div>
        </AnimatedCard>

        {/* Language & Region */}
        <AnimatedCard delay={0.25} className="p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-dark">Language & Region</h3>
              <p className="text-xs text-muted">Set your language and regional preferences</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted mb-1.5 block">Language</label>
              <select className="input">
                <option>English (US)</option>
                <option>Hindi</option>
                <option>Marathi</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1.5 block">Currency</label>
              <select className="input">
                <option>USD ($)</option>
                <option>INR (₹)</option>
                <option>EUR (€)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1.5 block">Time Zone</label>
              <select className="input">
                <option>Asia/Kolkata (IST)</option>
                <option>UTC</option>
                <option>America/New_York (EST)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1.5 block">Date Format</label>
              <select className="input">
                <option>MMM DD, YYYY</option>
                <option>DD/MM/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>
          </div>
        </AnimatedCard>

        {/* Save */}
        <div className="flex justify-end">
          <Button size="lg">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
