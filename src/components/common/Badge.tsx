import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "development" | "blue" | "neutral" | "success" | "outline";
  pulse?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "blue",
  pulse = false,
  className,
  size = "md",
}: BadgeProps) {
  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[11px] font-medium tracking-wider",
    md: "px-3 py-1 text-xs font-semibold tracking-wider",
  }[size];

  const variantStyles = {
    development:
      "bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] border border-[#0EA5FF]/30 shadow-[0_0_12px_rgba(14,165,255,0.15)]",
    blue: "bg-[#0EA5FF]/15 text-[#0284C7] dark:text-[#38BDF8] border border-[#0EA5FF]/30",
    neutral: "bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]",
    success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25",
    outline: "bg-transparent text-[var(--text-secondary)] border border-[var(--border-subtle)]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full uppercase select-none transition-colors",
        sizeStyles,
        variantStyles,
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5FF] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5FF]"></span>
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
