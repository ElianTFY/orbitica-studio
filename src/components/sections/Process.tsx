"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section id="proceso" className="py-20 sm:py-28 relative bg-[var(--bg-surface)]/40 border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="METODOLOGÍA"
          title="Proceso de trabajo claro, paso a paso."
          subtitle="Un flujo estructurado en 6 etapas diseñado para entregar resultados tangibles, con comunicación constante y sin sorpresas."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {processSteps.map((step, index) => {
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 rounded-3xl p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Step Number with Accent */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl sm:text-4xl font-extrabold font-['Space_Grotesk'] text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] to-[#0EA5FF]">
                      {step.step}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                      Paso {index + 1} de 6
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] font-['Space_Grotesk'] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Entregables clave:
                  </p>
                  {step.deliverables.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF]" />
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
