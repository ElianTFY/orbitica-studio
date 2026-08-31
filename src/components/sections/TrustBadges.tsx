"use client";

import React from "react";
import { motion } from "framer-motion";
import { trustIndicators } from "@/data/trust";
import { Sliders, Smartphone, Headphones, Cpu, ShieldCheck } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Sliders,
  Smartphone,
  Headphones,
  Cpu,
  ShieldCheck,
};

export function TrustBadges() {
  return (
    <section className="py-12 sm:py-16 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {trustIndicators.map((item, index) => {
            const IconComp = iconMap[item.icon] || Cpu;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 transition-all duration-300 flex flex-col justify-between shadow-sm group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <IconComp className="w-4 h-4" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] font-['Space_Grotesk'] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
