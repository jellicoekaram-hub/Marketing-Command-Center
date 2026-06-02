import * as React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "google" | "meta" | "healthy" | "watch" | "critical" | "outline" | "secondary";
}

export function Badge({ className = "", variant = "default", children, ...props }: BadgeProps) {
  const variants: Record<string, string> = {
    default: "bg-gray-100 text-gray-700",
    google: "bg-blue-100 text-blue-700",
    meta: "bg-indigo-100 text-indigo-700",
    healthy: "bg-emerald-100 text-emerald-700",
    watch: "bg-amber-100 text-amber-700",
    critical: "bg-red-100 text-red-700",
    outline: "border border-gray-300 text-gray-600",
    secondary: "bg-gray-200 text-gray-600",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
