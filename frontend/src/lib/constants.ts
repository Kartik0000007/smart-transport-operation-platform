export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
  { label: "Fleet", href: "/fleet", icon: "Truck" },
  { label: "Drivers", href: "/drivers", icon: "Users" },
  { label: "Trips", href: "/trips", icon: "Route" },
  { label: "Maintenance", href: "/maintenance", icon: "Wrench" },
  { label: "Fuel", href: "/fuel", icon: "Fuel" },
  { label: "Expenses", href: "/expenses", icon: "DollarSign" },
  { label: "Reports", href: "/reports", icon: "BarChart3" },
  { label: "Notifications", href: "/notifications", icon: "Bell" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;

export const VEHICLE_STATUSES = {
  available: { label: "Available", color: "success" },
  on_trip: { label: "On Trip", color: "primary" },
  maintenance: { label: "Maintenance", color: "warning" },
  offline: { label: "Offline", color: "danger" },
} as const;

export const DRIVER_STATUSES = {
  active: { label: "Active", color: "success" },
  on_leave: { label: "On Leave", color: "warning" },
  offline: { label: "Offline", color: "danger" },
} as const;

export const TRIP_STATUSES = {
  draft: { label: "Draft", color: "gray" },
  approved: { label: "Approved", color: "primary" },
  dispatched: { label: "Dispatched", color: "warning" },
  in_transit: { label: "In Transit", color: "success" },
  delivered: { label: "Delivered", color: "success" },
  completed: { label: "Completed", color: "success" },
} as const;
