"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { servicesData } from "@/data/services";
import { Globe, Cpu, Sparkles, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Cpu,
  Sparkles,
  Layers,
};

export function Services() {
  const handleServiceSelect = (serviceId: string) => {
    const el = document.getElementById("contacto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      // Custom event to trigger service preselection in contact form
      window.dispatchEvent(
        new CustomEvent("select-service", { detail: { serviceId } })
      );
    }
  };

  return (
    <section id="servicios" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="SERVICIOS"
          title="Soluciones digitales para hacer crecer tu negocio."
          subtitle="Diseñamos e implementamos tecnología de vanguardia orientada a generar impacto directo en la productividad, ventas y escalabilidad de tu empresa."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Globe;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#1A1B1F]/70 hover:bg-[#1E2026] border border-[#CFCFD4]/10 hover:border-[#0EA5FF]/40 rounded-2xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between hover:shadow-[0_10px_35px_-10px_rgba(14,165,255,0.18)]"
              >
                {/* Glowing Corner Accent on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#0EA5FF]/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Top Bar with Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#121316] border border-[#0EA5FF]/20 flex items-center justify-center text-[#0EA5FF] shadow-[0_0_15px_rgba(14,165,255,0.15)] group-hover:scale-105 group-hover:border-[#0EA5FF]/40 transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    {service.badge && (
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#CFCFD4]/70 bg-[#121316] px-3 py-1 rounded-full border border-[#CFCFD4]/10">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#E5E6EA] font-['Space_Grotesk'] group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#CFCFD4] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Features List */}
                  <div className="mt-6 pt-6 border-t border-[#CFCFD4]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8E909A] mb-3">
                      Incluye & Capacidades:
                    </p>
                    <ul className="space-y-2.5">
                      {service.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CFCFD4]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0EA5FF] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Interactive Link */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => handleServiceSelect(service.id)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0EA5FF] group-hover:text-[#38BDF8] hover:underline cursor-pointer transition-all"
                  >
                    <span>Solicitar solución de {service.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
