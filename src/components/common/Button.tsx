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
      "relative inline-flex items-center justify-center font-medium transition-all duration-200 select-none rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

    const sizeStyles = {
      sm: "px-3.5 py-1.5 text-xs gap-1.5 tracking-wide",
      md: "px-5 py-2.5 text-sm gap-2 tracking-wide",
      lg: "px-7 py-3.5 text-base gap-2.5 font-semibold tracking-wide",
    }[size];

    const variantStyles = {
      primary:
        "bg-[#0EA5FF] text-white hover:bg-[#38BDF8] active:bg-[#0284C7] shadow-[0_0_20px_-3px_rgba(14,165,255,0.45)] hover:shadow-[0_0_25px_0px_rgba(14,165,255,0.65)] border border-[#38BDF8]/40",
      secondary:
        "bg-[#1A1B1F] text-[#E5E6EA] hover:text-white hover:bg-[#24262C] border border-[#CFCFD4]/15 hover:border-[#0EA5FF]/40 shadow-sm",
      outline:
        "bg-transparent text-[#E5E6EA] hover:text-white border border-[#CFCFD4]/20 hover:border-[#0EA5FF] hover:bg-[#1A1B1F]/60",
      glow:
        "bg-gradient-to-r from-[#0EA5FF] to-[#38BDF8] text-white shadow-[0_0_30px_rgba(14,165,255,0.5)] hover:shadow-[0_0_40px_rgba(14,165,255,0.7)] border border-white/20",
      ghost:
        "bg-transparent text-[#CFCFD4] hover:text-white hover:bg-[#1A1B1F]/60 border border-transparent",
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
        {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-1.5" />}
        {!isLoading && leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
