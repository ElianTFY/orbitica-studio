"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { servicesData } from "@/data/services";
import { Globe, ShoppingBag, Layers, CreditCard, HeartHandshake, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  ShoppingBag,
  Layers,
  CreditCard,
  HeartHandshake,
  Cpu,
};

export function Services() {
  const handleServiceSelect = (category: string) => {
    const el = document.getElementById("contacto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.dispatchEvent(
        new CustomEvent("select-project-type", { detail: { projectType: category } })
      );
    }
  };

  return (
    <section id="servicios" className="py-20 sm:py-28 relative" aria-labelledby="services-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="SERVICIOS"
          title="Soluciones digitales para hacer crecer tu negocio."
          subtitle="Diseñamos e implementamos software moderno, páginas web y sistemas a la medida con enfoque en usabilidad, rapidez y escalabilidad."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Globe;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/50 rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-[0_15px_35px_-10px_rgba(14,165,255,0.15)]"
              >
                <div>
                  {/* Top Bar with Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#0EA5FF]/10 border border-[#0EA5FF]/20 flex items-center justify-center text-[#0284C7] dark:text-[#0EA5FF] group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>
                    {service.badge && (
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)] bg-[var(--bg-card-hover)] px-3 py-1 rounded-full border border-[var(--border-subtle)]">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-[var(--text-primary)] font-['Space_Grotesk'] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Features List */}
                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                      Incluye & Capacidades:
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0EA5FF] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Interactive Link */}
                <div className="mt-8 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    onClick={() => handleServiceSelect(service.category)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0284C7] dark:text-[#0EA5FF] hover:underline cursor-pointer transition-all group-hover:translate-x-0.5"
                  >
                    <span>Cotizar {service.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
