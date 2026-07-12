import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "danger" | "primary" | "gray" | "high" | "medium" | "low";

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: "badge-success",
  warning: "badge-warning",
  danger: "badge-danger",
  primary: "badge-primary",
  gray: "badge-gray",
  high: "badge-danger",
  medium: "badge-warning",
  low: "badge-success",
};

export function Badge({ variant = "gray", className, children }: BadgeProps) {
  return (
    <span className={cn("badge", variantClasses[variant], className)}>
      {children}
    </span>
  );
}
