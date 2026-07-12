"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Save,
  Camera,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 14 },
  },
};

interface ToggleOptionProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

function ToggleOption({ label, description, enabled, onToggle }: ToggleOptionProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-slate-50">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className={`relative ml-4 h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
          enabled ? "bg-blue-600" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    maintenanceReminders: true,
    tripUpdates: true,
    fuelAlerts: false,
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: false,
  });

  const [appearance, setAppearance] = useState<"light" | "dark" | "system">("light");
  const [language, setLanguage] = useState("english");

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSecurity = (key: keyof typeof security) => {
    setSecurity((prev) => ({ ...prev, [key]: !prev[key] }));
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
              <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
              <p className="text-muted-foreground">
                Manage your account preferences and platform settings.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={item}>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 rounded-xl bg-white p-1 shadow-sm">
              <TabsTrigger
                value="profile"
                className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <User className="mr-1.5 h-3.5 w-3.5" />
                Profile
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Bell className="mr-1.5 h-3.5 w-3.5" />
                Notifications
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Shield className="mr-1.5 h-3.5 w-3.5" />
                Security
              </TabsTrigger>
              <TabsTrigger
                value="appearance"
                className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Palette className="mr-1.5 h-3.5 w-3.5" />
                Appearance
              </TabsTrigger>
              <TabsTrigger
                value="language"
                className="rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Globe className="mr-1.5 h-3.5 w-3.5" />
                Language
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <motion.div variants={item}>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Personal Information
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Update your personal details and profile photo.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Avatar */}
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white shadow-lg shadow-blue-200">
                          JD
                        </div>
                        <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-slate-600 shadow-sm transition-colors hover:bg-slate-200">
                          <Camera className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          Profile Photo
                        </p>
                        <p className="text-xs text-slate-500">
                          JPG, PNG or GIF. Max size 2MB.
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 rounded-lg text-xs font-semibold"
                        >
                          Change Photo
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Full Name
                        </label>
                        <Input
                          defaultValue="John Doe"
                          disabled
                          className="rounded-xl bg-slate-50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Email Address
                        </label>
                        <Input
                          defaultValue="john@transitops.com"
                          disabled
                          className="rounded-xl bg-slate-50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Phone Number
                        </label>
                        <Input
                          defaultValue="+91 98765 43210"
                          disabled
                          className="rounded-xl bg-slate-50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Role
                        </label>
                        <Input
                          defaultValue="Fleet Manager"
                          disabled
                          className="rounded-xl bg-slate-50"
                        />
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm font-medium text-slate-700">
                          Company
                        </label>
                        <Input
                          defaultValue="TransitOps Logistics"
                          disabled
                          className="rounded-xl bg-slate-50"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-end">
                      <Button className="rounded-xl bg-blue-600 px-6 text-sm font-semibold shadow-md shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300 active:scale-[0.98]">
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <motion.div variants={item}>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Notification Preferences
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Choose how you want to be notified about fleet updates.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ToggleOption
                      label="Email Alerts"
                      description="Receive important updates and reports via email"
                      enabled={notifications.emailAlerts}
                      onToggle={() => toggleNotification("emailAlerts")}
                    />
                    <ToggleOption
                      label="SMS Alerts"
                      description="Get critical alerts sent to your phone via SMS"
                      enabled={notifications.smsAlerts}
                      onToggle={() => toggleNotification("smsAlerts")}
                    />
                    <ToggleOption
                      label="Push Notifications"
                      description="Real-time push notifications in your browser"
                      enabled={notifications.pushNotifications}
                      onToggle={() => toggleNotification("pushNotifications")}
                    />
                    <ToggleOption
                      label="Maintenance Reminders"
                      description="Upcoming scheduled maintenance and service alerts"
                      enabled={notifications.maintenanceReminders}
                      onToggle={() => toggleNotification("maintenanceReminders")}
                    />
                    <ToggleOption
                      label="Trip Updates"
                      description="Dispatch, completion, and delay notifications"
                      enabled={notifications.tripUpdates}
                      onToggle={() => toggleNotification("tripUpdates")}
                    />
                    <ToggleOption
                      label="Fuel Alerts"
                      description="Low fuel warnings and unusual consumption alerts"
                      enabled={notifications.fuelAlerts}
                      onToggle={() => toggleNotification("fuelAlerts")}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <motion.div variants={item} className="space-y-6">
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Change Password
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Ensure your account remains secure with a strong password.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Current Password
                      </label>
                      <Input
                        type="password"
                        placeholder="Enter current password"
                        className="rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          New Password
                        </label>
                        <Input
                          type="password"
                          placeholder="Enter new password"
                          className="rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Confirm Password
                        </label>
                        <Input
                          type="password"
                          placeholder="Confirm new password"
                          className="rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button className="rounded-xl bg-blue-600 px-6 text-sm font-semibold shadow-md shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300 active:scale-[0.98]">
                        <Save className="mr-2 h-4 w-4" />
                        Update Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Two-Factor Authentication
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ToggleOption
                      label="Two-Factor Authentication"
                      description="Require a verification code in addition to your password"
                      enabled={security.twoFactorAuth}
                      onToggle={() => toggleSecurity("twoFactorAuth")}
                    />
                    <ToggleOption
                      label="Login Alerts"
                      description="Get notified when someone logs into your account"
                      enabled={security.loginAlerts}
                      onToggle={() => toggleSecurity("loginAlerts")}
                    />
                    <ToggleOption
                      label="Auto Session Timeout"
                      description="Automatically log out after 30 minutes of inactivity"
                      enabled={security.sessionTimeout}
                      onToggle={() => toggleSecurity("sessionTimeout")}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Appearance Tab */}
            <TabsContent value="appearance">
              <motion.div variants={item}>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Theme
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Select your preferred color theme for the platform.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {(["light", "dark", "system"] as const).map((theme) => (
                        <button
                          key={theme}
                          type="button"
                          onClick={() => setAppearance(theme)}
                          className={`group relative rounded-2xl border-2 p-5 text-left transition-all ${
                            appearance === theme
                              ? "border-blue-600 bg-blue-50 shadow-md shadow-blue-100"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }`}
                        >
                          <div className="mb-3 flex h-14 w-full items-center justify-center rounded-xl bg-slate-100">
                            <Palette
                              className={`h-6 w-6 ${
                                appearance === theme
                                  ? "text-blue-600"
                                  : "text-slate-400"
                              }`}
                            />
                          </div>
                          <p className="text-sm font-semibold capitalize text-slate-800">
                            {theme}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {theme === "light" && "Clean, bright interface"}
                            {theme === "dark" && "Easy on the eyes"}
                            {theme === "system" && "Match your OS setting"}
                          </p>
                          {appearance === theme && (
                            <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                              <svg
                                className="h-3 w-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Language Tab */}
            <TabsContent value="language">
              <motion.div variants={item}>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      Language & Region
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Choose your preferred language for the platform interface.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        {
                          id: "english",
                          label: "English",
                          native: "English",
                          flag: "EN",
                          color: "bg-blue-100 text-blue-700",
                        },
                        {
                          id: "hindi",
                          label: "Hindi",
                          native: "हिन्दी",
                          flag: "HI",
                          color: "bg-orange-100 text-orange-700",
                        },
                        {
                          id: "marathi",
                          label: "Marathi",
                          native: "मराठी",
                          flag: "MR",
                          color: "bg-emerald-100 text-emerald-700",
                        },
                      ].map((lang) => (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() => setLanguage(lang.id)}
                          className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
                            language === lang.id
                              ? "border-blue-600 bg-blue-50 shadow-md shadow-blue-100"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold ${lang.color}`}
                          >
                            {lang.flag}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-800">
                              {lang.label}
                            </p>
                            <p className="text-xs text-slate-500">{lang.native}</p>
                          </div>
                          {language === lang.id && (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                              <svg
                                className="h-3 w-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
