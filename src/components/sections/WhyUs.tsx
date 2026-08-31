"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { whyUsPillars } from "@/data/why-us";
import { Sliders, Layout, MessageSquare, ShieldCheck, Smartphone, LifeBuoy } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Sliders,
  Layout,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  LifeBuoy,
};

export function WhyUs() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="POR QUÉ ELEGIRNOS"
          title="Tecnología construida con propósito y calidad."
          subtitle="Analizamos cómo funciona cada negocio y diseñamos soluciones alrededor de sus procesos reales con estándares de ingeniería modernos."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyUsPillars.map((pillar, index) => {
            const IconComp = iconMap[pillar.icon] || ShieldCheck;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] border border-[#0EA5FF]/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <IconComp className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] font-['Space_Grotesk'] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF]" />
                  <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-mono">
                    Compromiso Orbítica
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
