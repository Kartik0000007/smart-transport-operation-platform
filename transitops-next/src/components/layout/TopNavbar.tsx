"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Bell,
  Moon,
  Sun,
  Globe,
  Plus,
  Menu,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { format } from "date-fns";

interface TopNavbarProps {
  onMenuToggle: () => void;
}

export default function TopNavbar({ onMenuToggle }: TopNavbarProps) {
  const [isDark, setIsDark] = useState(false);
  const [currentDate, setCurrentDate] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCurrentDate(format(new Date(), "MMM d, yyyy"));
  }, []);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  if (!mounted) return null;

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-50 flex h-16 w-full items-center",
        "border-b border-slate-200 bg-white/80 backdrop-blur-md",
        "dark:border-slate-800 dark:bg-slate-950/80"
      )}
    >
      {/* ── Left section ─────────────────────────────────── */}
      <div className="flex flex-1 items-center gap-3 px-4 lg:px-6">
        {/* Mobile hamburger */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuToggle}
          className="lg:hidden shrink-0"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Search */}
        <div className="relative hidden w-full max-w-md lg:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search vehicles, drivers, trips…"
            className={cn(
              "h-10 pl-10 pr-4",
              "rounded-xl border-slate-200 bg-slate-50 text-sm",
              "placeholder:text-slate-400",
              "focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:border-blue-400",
              "dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:placeholder:text-slate-500"
            )}
          />
        </div>

        {/* Mobile search — icon only */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden shrink-0"
          aria-label="Search"
        >
          <Search className="h-5 w-5 text-slate-500" />
        </Button>
      </div>

      {/* ── Right section ────────────────────────────────── */}
      <div className="flex items-center gap-1 px-4 lg:px-6 sm:gap-2">
        {/* Date */}
        <div className="hidden items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 md:flex">
          <CalendarDays className="h-4 w-4 text-slate-400" />
          <span>{currentDate}</span>
        </div>

        <Separator orientation="vertical" className="mx-1 hidden h-6 md:block" />

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative shrink-0"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          <Badge className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-sm">
            3
          </Badge>
        </Button>

        {/* Dark mode toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDarkMode}
          className="shrink-0"
          aria-label="Toggle dark mode"
        >
          {isDark ? (
            <Sun className="h-5 w-5 text-amber-400" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </Button>

        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

        {/* Quick Add */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="default"
              size="sm"
              className={cn(
                "hidden gap-1.5 rounded-xl px-3 font-semibold sm:inline-flex",
                "bg-blue-600 text-white shadow-md shadow-blue-600/20",
                "hover:bg-blue-700 active:bg-blue-800"
              )}
            >
              <Plus className="h-4 w-4" />
              Quick Add
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className={cn(
              "w-52 rounded-xl border-slate-200 p-1.5",
              "shadow-xl shadow-slate-200/50",
              "dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
            )}
          >
            {[
              { label: "Add Vehicle", icon: "🚐" },
              { label: "Add Driver", icon: "👤" },
              { label: "Create Trip", icon: "🗺️" },
              { label: "Schedule Maintenance", icon: "🔧" },
            ].map((item) => (
              <DropdownMenuItem
                key={item.label}
                className="cursor-pointer gap-2.5 rounded-lg px-3 py-2 text-sm font-medium focus:bg-slate-100 dark:focus:bg-slate-800"
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Mobile Quick Add — icon only */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden shrink-0"
              aria-label="Quick add"
            >
              <Plus className="h-5 w-5 text-slate-600 dark:text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52 rounded-xl border-slate-200 p-1.5 shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            {[
              { label: "Add Vehicle", icon: "🚐" },
              { label: "Add Driver", icon: "👤" },
              { label: "Create Trip", icon: "🗺️" },
              { label: "Schedule Maintenance", icon: "🔧" },
            ].map((item) => (
              <DropdownMenuItem
                key={item.label}
                className="cursor-pointer gap-2.5 rounded-lg px-3 py-2 text-sm font-medium focus:bg-slate-100 dark:focus:bg-slate-800"
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="gap-2.5 rounded-xl px-2 py-1.5 h-auto"
            >
              <Avatar className="h-8 w-8 ring-2 ring-blue-500/30">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-xs font-bold text-white">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left lg:block">
                <p className="text-sm font-semibold leading-tight text-slate-800 dark:text-slate-100">
                  John Doe
                </p>
                <p className="text-[11px] leading-tight text-slate-400 dark:text-slate-500">
                  Fleet Manager
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className={cn(
              "w-56 rounded-xl border-slate-200 p-1.5",
              "shadow-xl shadow-slate-200/50",
              "dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
            )}
          >
            {["My Profile", "Account Settings", "Help & Support", "Sign Out"].map(
              (label, i) => (
                <DropdownMenuItem
                  key={label}
                  className={cn(
                    "cursor-pointer gap-2.5 rounded-lg px-3 py-2 text-sm font-medium",
                    "focus:bg-slate-100 dark:focus:bg-slate-800",
                    i === 3 &&
                      "mt-1 border-t border-slate-200 pt-2 text-red-600 focus:bg-red-50 dark:border-slate-800 dark:text-red-400 dark:focus:bg-red-950"
                  )}
                >
                  {label}
                </DropdownMenuItem>
              )
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.header>
  );
}
