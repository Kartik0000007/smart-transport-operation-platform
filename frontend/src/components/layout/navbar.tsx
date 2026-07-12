"use client";

import { SearchInput } from "@/components/ui/search-input";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Bell,
  Menu,
  Moon,
  Sun,
  Plus,
  Globe,
  Calendar,
  ChevronDown,
  Command,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

interface NavbarProps {
  onMenuClick?: () => void;
  sidebarCollapsed?: boolean;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-border/50 h-[72px] flex items-center",
        "px-4 sm:px-6 lg:px-8"
      )}
    >
      {/* Mobile Menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors"
      >
        <Menu className="h-5 w-5 text-dark" />
      </button>

      {/* Left: Search */}
      <div className="flex-1 max-w-md ml-4 lg:ml-0">
        <SearchInput
          placeholder="Search vehicles, drivers, trips..."
          className="hidden sm:block bg-gray-50/80 border-gray-200/80"
        />
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="sm:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors text-muted"
        >
          <Command className="h-5 w-5" />
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
        {/* Date */}
        <div className="hidden md:flex items-center gap-1.5 text-sm text-muted px-3 py-1.5 rounded-xl bg-gray-50/80">
          <Calendar className="h-3.5 w-3.5" />
          <span className="text-xs font-medium">{currentTime}</span>
        </div>

        <div className="w-px h-6 bg-border/50 hidden md:block" />

        {/* Language */}
        <button className="hidden sm:flex p-2 rounded-xl hover:bg-gray-100 transition-colors text-muted hover:text-dark">
          <Globe className="h-5 w-5" />
        </button>

        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors text-muted hover:text-dark"
        >
          {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* Notifications */}
        <Link href="/notifications" className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors text-muted hover:text-dark">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-danger rounded-full border-2 border-white animate-pulse" />
        </Link>

        {/* Quick Add */}
        <button className="hidden sm:inline-flex btn btn-primary h-9 px-4 text-xs">
          <Plus className="h-4 w-4" />
          <span className="hidden lg:inline">Quick Add</span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-border/50">
          <Link href="/profile" className="flex items-center gap-2.5">
            <Avatar name={user?.full_name || user?.email || "Admin"} size="md" />
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-dark leading-tight">
                {user?.full_name || user?.email?.split("@")[0] || "Admin"}
              </p>
              <p className="text-[11px] text-muted">Fleet Manager</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-muted hidden md:block" />
          </Link>
          <button
            onClick={logout}
            title="Sign out"
            className="p-2 rounded-xl hover:bg-red-50 transition-colors text-muted hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
