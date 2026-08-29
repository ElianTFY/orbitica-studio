"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { whyUsPillars } from "@/data/why-us";
import {
  Compass,
  Terminal,
  Workflow,
  Layout,
  ShieldCheck,
  Zap,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Terminal,
  Workflow,
  Layout,
  ShieldCheck,
  Zap,
};

export function WhyUs() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="NUESTRA FILOSOFÍA"
          title="No construimos tecnología por construir."
          subtitle="Analizamos cómo funciona cada negocio y diseñamos soluciones alrededor de sus procesos reales."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyUsPillars.map((pillar, index) => {
            const IconComp = iconMap[pillar.icon] || Zap;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group p-6 sm:p-8 rounded-2xl bg-[#1A1B1F]/60 border border-[#CFCFD4]/10 hover:border-[#0EA5FF]/30 transition-all duration-300 hover:bg-[#1E2026] flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 flex items-center justify-center text-[#0EA5FF] group-hover:border-[#0EA5FF]/40 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#8E909A]">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#E5E6EA] font-['Space_Grotesk'] group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#CFCFD4] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#CFCFD4]/5 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF] opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="text-[11px] text-[#8E909A] uppercase tracking-wider font-mono">
                    Pilar Orbítica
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
