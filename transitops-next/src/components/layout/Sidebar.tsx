"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  LayoutDashboard,
  Truck,
  Users,
  MapPin,
  Wrench,
  Droplets,
  IndianRupee,
  BarChart3,
  Bell,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const primaryNav = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Fleet", icon: Truck, href: "/fleet" },
  { label: "Drivers", icon: Users, href: "/drivers" },
  { label: "Trips", icon: MapPin, href: "/trips" },
  { label: "Maintenance", icon: Wrench, href: "/maintenance" },
  { label: "Fuel", icon: Droplets, href: "/fuel" },
  { label: "Expenses", icon: IndianRupee, href: "/expenses" },
  { label: "Reports", icon: BarChart3, href: "/reports" },
]

const secondaryNav = [
  { label: "Notifications", icon: Bell, href: "/notifications" },
  { label: "Settings", icon: Settings, href: "/settings" },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <TooltipProvider delayDuration={0}>
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="sticky left-0 top-0 z-40 flex h-screen flex-col border-r border-gray-200 bg-white"
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 px-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600">
            <Truck className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="whitespace-nowrap text-lg font-semibold tracking-tight text-gray-900"
            >
              TransitOps
            </motion.span>
          )}
        </div>

        <Separator />

        {/* Primary nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {primaryNav.map((item) => {
              const active = isActive(item.href)
              return (
                <SidebarItem
                  key={item.href}
                  item={item}
                  active={active}
                  collapsed={collapsed}
                />
              )
            })}
          </div>
        </nav>

        {/* Bottom section */}
        <div className="mt-auto px-3 pb-4">
          <Separator className="mb-4" />
          <div className="space-y-1">
            {secondaryNav.map((item) => {
              const active = isActive(item.href)
              return (
                <SidebarItem
                  key={item.href}
                  item={item}
                  active={active}
                  collapsed={collapsed}
                />
              )
            })}
          </div>

          <Separator className="my-4" />

          {/* Collapse toggle */}
          <Button
            variant="ghost"
            size={collapsed ? "icon" : "sm"}
            onClick={onToggle}
            className={cn(
              "w-full justify-start gap-3 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900",
              collapsed && "justify-center px-0"
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-5 w-5 shrink-0" />
            ) : (
              <>
                <PanelLeftClose className="h-5 w-5 shrink-0" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </Button>
        </div>
      </motion.aside>
    </TooltipProvider>
  )
}

/* ---------- nav item sub-component ---------- */

interface SidebarItemProps {
  item: { label: string; icon: React.ComponentType<{ className?: string }>; href: string }
  active: boolean
  collapsed: boolean
}

function SidebarItem({ item, active, collapsed }: SidebarItemProps) {
  const Icon = item.icon

  const content = (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150",
        collapsed && "justify-center px-0",
        active
          ? "bg-blue-50 text-blue-600"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      )}
    >
      {/* Active indicator */}
      {active && (
        <motion.div
          layoutId="sidebar-active"
          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-blue-600"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}

      <Icon
        className={cn(
          "h-5 w-5 shrink-0 transition-colors duration-150",
          active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
        )}
      />

      {!collapsed && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="whitespace-nowrap"
        >
          {item.label}
        </motion.span>
      )}
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={8}>
          {item.label}
        </TooltipContent>
      </Tooltip>
    )
  }

  return content
}
