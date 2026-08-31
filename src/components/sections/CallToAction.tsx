"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/config/site";
import { MessageSquare, ArrowUpRight, Sparkles } from "lucide-react";

export function CallToAction() {
  const scrollToContact = () => {
    const el = document.getElementById("contacto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden" aria-label="Llamado a la acción">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[var(--bg-surface)] to-[var(--bg-card-hover)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/50 p-8 sm:p-12 md:p-16 text-center shadow-xl transition-all"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#0EA5FF]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] text-xs font-semibold uppercase tracking-wider mb-6 border border-[#0EA5FF]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Iniciemos tu próximo proyecto</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] font-['Space_Grotesk'] tracking-tight leading-[1.15]">
              ¿Tienes una idea?{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] to-[#0EA5FF]">
                Hagámosla realidad.
              </span>
            </h2>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
              Conversemos sobre tus requerimientos y diseñemos una propuesta clara, profesional y ajustada a tu presupuesto.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={scrollToContact}
                rightIcon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                className="w-full sm:w-auto px-8"
              >
                Solicitar cotización
              </Button>

              <a
                href={siteConfig.contact.whatsapp.getUrl(
                  "Hola Orbítica Studio, me gustaría agendar una llamada para cotizar un proyecto digital."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="secondary"
                  size="lg"
                  leftIcon={<MessageSquare className="w-4 h-4 text-emerald-500" aria-hidden="true" />}
                  className="w-full sm:w-auto px-8"
                >
                  Hablar por WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
