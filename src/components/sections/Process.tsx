"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { processSteps } from "@/data/process";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Process() {
  return (
    <section className="py-20 sm:py-28 relative bg-[#0D0E11]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="METODOLOGÍA"
          title="Proceso de trabajo ágil y transparente."
          subtitle="Un flujo estructurado en 4 fases diseñado para entregar resultados tangibles en tiempos definidos y sin sorpresas."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {processSteps.map((step, index) => {
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative bg-[#1A1B1F]/80 border border-[#CFCFD4]/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between group hover:border-[#0EA5FF]/40 transition-all duration-300 backdrop-blur-sm"
              >
                <div>
                  {/* Step Number with Accent */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl sm:text-4xl font-extrabold font-['Space_Grotesk'] text-transparent bg-clip-text bg-gradient-to-r from-[#0EA5FF] to-white/70">
                      {step.step}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#121316] text-[#8E909A] border border-[#CFCFD4]/10">
                      Fase {index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#E5E6EA] font-['Space_Grotesk'] group-hover:text-white transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#CFCFD4] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#CFCFD4]/10 space-y-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E909A]">
                    Entregables clave:
                  </p>
                  {step.deliverables.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-2 text-xs text-[#CFCFD4]"
                    >
                      <div className="w-1 h-1 rounded-full bg-[#0EA5FF]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
