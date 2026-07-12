import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusConfig: Record<string, { label: string; color: string }> = {
  available: { label: "Available", color: "bg-success/10 text-success" },
  active: { label: "Active", color: "bg-success/10 text-success" },
  on_trip: { label: "On Trip", color: "bg-primary/10 text-primary" },
  in_transit: { label: "In Transit", color: "bg-primary/10 text-primary" },
  dispatched: { label: "Dispatched", color: "bg-warning/10 text-warning" },
  maintenance: { label: "Maintenance", color: "bg-warning/10 text-warning" },
  pending: { label: "Pending", color: "bg-warning/10 text-warning" },
  upcoming: { label: "Upcoming", color: "bg-primary/10 text-primary" },
  completed: { label: "Completed", color: "bg-success/10 text-success" },
  delivered: { label: "Delivered", color: "bg-success/10 text-success" },
  offline: { label: "Offline", color: "bg-danger/10 text-danger" },
  on_leave: { label: "On Leave", color: "bg-warning/10 text-warning" },
  draft: { label: "Draft", color: "bg-gray-100 text-gray-600" },
  approved: { label: "Approved", color: "bg-primary/10 text-primary" },
  failed: { label: "Failed", color: "bg-danger/10 text-danger" },
  high: { label: "High", color: "bg-danger/10 text-danger" },
  medium: { label: "Medium", color: "bg-warning/10 text-warning" },
  low: { label: "Low", color: "bg-success/10 text-success" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, color: "bg-gray-100 text-gray-600" };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize",
        config.color,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", {
        "bg-success": ["available", "active", "completed", "delivered", "low"].includes(status),
        "bg-primary": ["on_trip", "in_transit", "approved", "upcoming"].includes(status),
        "bg-warning": ["maintenance", "dispatched", "pending", "on_leave", "medium"].includes(status),
        "bg-danger": ["offline", "high", "failed"].includes(status),
        "bg-gray-500": ["draft"].includes(status),
      })} />
      {config.label}
    </span>
  );
}
