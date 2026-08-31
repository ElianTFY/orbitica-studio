"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "glow" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium transition-all duration-200 select-none rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5FF] focus-visible:ring-offset-2";

    const sizeStyles = {
      sm: "px-3.5 py-1.5 text-xs gap-1.5 tracking-wide",
      md: "px-5 py-2.5 text-sm gap-2 tracking-wide",
      lg: "px-7 py-3.5 text-base gap-2.5 font-semibold tracking-wide",
    }[size];

    const variantStyles = {
      primary:
        "bg-[#0EA5FF] text-white hover:bg-[#0284C7] active:bg-[#0369A1] shadow-[0_0_20px_-3px_rgba(14,165,255,0.4)] hover:shadow-[0_0_25px_0px_rgba(14,165,255,0.6)] border border-[#38BDF8]/40",
      secondary:
        "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 shadow-sm",
      outline:
        "bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]",
      glow:
        "bg-gradient-to-r from-[#0EA5FF] to-[#38BDF8] text-white shadow-[0_0_25px_rgba(14,165,255,0.45)] hover:shadow-[0_0_35px_rgba(14,165,255,0.65)] border border-white/20",
      ghost:
        "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-transparent",
    }[variant];

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.015 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        className={cn(baseStyles, sizeStyles, variantStyles, className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-1.5" aria-hidden="true" />}
        {!isLoading && leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
