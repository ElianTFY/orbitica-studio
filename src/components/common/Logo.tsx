import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon" | "compact";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
}

export function Logo({
  variant = "full",
  className,
  size = "md",
  glow = false,
}: LogoProps) {
  // Size dimensions
  const dimensions = {
    sm: { width: variant === "icon" ? 32 : 140, height: variant === "icon" ? 32 : 36 },
    md: { width: variant === "icon" ? 44 : 190, height: variant === "icon" ? 44 : 48 },
    lg: { width: variant === "icon" ? 56 : 240, height: variant === "icon" ? 56 : 60 },
    xl: { width: variant === "icon" ? 72 : 320, height: variant === "icon" ? 72 : 80 },
  }[size];

  if (variant === "icon") {
    return (
      <div
        className={cn(
          "relative inline-flex items-center justify-center select-none",
          glow && "drop-shadow-[0_0_12px_rgba(14,165,255,0.6)]",
          className
        )}
        style={{ width: dimensions.width, height: dimensions.height }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="orbit-grad-icon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#CFCFD4" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#CFCFD4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0EA5FF" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="o-letter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#E5E6EA" />
              <stop offset="100%" stopColor="#CFCFD4" />
            </linearGradient>
            <filter id="glow-filter-icon" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Elliptical Orbital Sweep Ring */}
          <path
            d="M 12 60 C 2 40, 20 18, 65 14 C 82 12, 92 20, 88 38 C 82 58, 48 76, 22 72 C 10 70, 8 62, 12 55"
            stroke="url(#orbit-grad-icon)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Stylized Modern Letter 'O' */}
          <path
            d="M 50 24 C 67 24, 76 34, 76 50 C 76 66, 67 76, 50 76 C 33 76, 24 66, 24 50 C 24 34, 33 24, 50 24 Z M 50 36 C 40 36, 36 42, 36 50 C 36 58, 40 64, 50 64 C 60 64, 64 58, 64 50 C 64 42, 60 36, 50 36 Z"
            fill="url(#o-letter-grad)"
          />

          {/* Star / Orbit Apex Node Dot */}
          <circle cx="85" cy="22" r="3.5" fill="#0EA5FF" filter="url(#glow-filter-icon)" />
          <circle cx="85" cy="22" r="1.8" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // Full Wordmark Logo with stylized orbit swoosh and "STUDIO"
  return (
    <div
      className={cn(
        "relative inline-flex items-center select-none",
        glow && "drop-shadow-[0_0_16px_rgba(14,165,255,0.4)]",
        className
      )}
      style={{ width: dimensions.width, height: dimensions.height }}
    >
      <svg
        viewBox="0 0 380 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="orbit-grad-full" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CFCFD4" stopOpacity="0.2" />
            <stop offset="40%" stopColor="#CFCFD4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0EA5FF" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="text-metallic" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E5E6EA" />
            <stop offset="100%" stopColor="#B3B5BD" />
          </linearGradient>
          <filter id="star-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbit Sweep Arc wrapping through the O and extending above */}
        <path
          d="M 32 52 C 2 40, 6 22, 45 12 C 95 0, 165 4, 185 10"
          stroke="url(#orbit-grad-full)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 32 52 C 28 64, 42 68, 62 64 C 74 62, 85 54, 88 44"
          stroke="url(#orbit-grad-full)"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          strokeOpacity="0.6"
        />

        {/* Apex Orbit Radiant Node Star */}
        <circle cx="186" cy="10" r="3.2" fill="#0EA5FF" filter="url(#star-glow)" />
        <circle cx="186" cy="10" r="1.6" fill="#FFFFFF" />

        {/* ORBÍTICA Stylized Geometric Lettering */}
        <text
          x="30"
          y="56"
          fill="url(#text-metallic)"
          fontFamily="'Space Grotesk', 'Exoplanet', 'Inter', system-ui, -apple-system, sans-serif"
          fontSize="41"
          fontWeight="700"
          letterSpacing="4.5"
        >
          ORBÍTICA
        </text>

        {/* Accent tick on the Í in ORBÍTICA */}
        <line
          x1="184"
          y1="23"
          x2="190"
          y2="17"
          stroke="#0EA5FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* S T U D I O with elegant flanking horizontal dividers */}
        <line x1="88" y1="76" x2="128" y2="76" stroke="rgba(207, 207, 212, 0.4)" strokeWidth="1" />
        <text
          x="190"
          y="80"
          textAnchor="middle"
          fill="#CFCFD4"
          fontFamily="'Space Grotesk', system-ui, sans-serif"
          fontSize="13"
          fontWeight="500"
          letterSpacing="9"
        >
          STUDIO
        </text>
        <line x1="252" y1="76" x2="292" y2="76" stroke="rgba(207, 207, 212, 0.4)" strokeWidth="1" />
      </svg>
    </div>
  );
}
