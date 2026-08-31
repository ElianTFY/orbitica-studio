"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Terminal, Shield, Zap, Sparkles, MapPin } from "lucide-react";

export function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="NOSOTROS"
          title="Transformamos ideas en productos digitales listos para crecer."
          subtitle="En Orbítica Studio combinamos diseño estratégico e ingeniería moderna para desarrollar soluciones que resuelven necesidades reales de negocios y emprendedores."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4 shadow-sm">
              <h3 className="text-xl font-bold text-[var(--text-primary)] font-['Space_Grotesk'] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0EA5FF]" />
                Nuestra Filosofía de Trabajo
              </h3>
              <p>
                Creemos que la tecnología debe ser una palanca práctica y accesible para cualquier empresa, no una barrera compleja. Por eso, cada proyecto que tomamos inicia con un entendimiento profundo del modelo operativo de nuestros clientes.
              </p>
              <p>
                Ya sea que necesites una presencia web sólida para captar clientes, una tienda en línea lista para procesar pagos de forma segura, o un sistema a medida para ordenar tus inventarios y ventas, nos enfocamos en entregar herramientas funcionales, rápidas y visualmente impecables.
              </p>
              <div className="pt-3 flex items-center gap-2 text-xs text-[var(--text-muted)] font-mono">
                <MapPin className="w-4 h-4 text-[#0EA5FF]" />
                <span>Base de operaciones en San José, Costa Rica • Proyectos para toda la región</span>
              </div>
            </div>
          </motion.div>

          {/* Core Values Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center shrink-0">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-['Space_Grotesk']">
                  Código Limpio y Moderno
                </h4>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Utilizamos tecnologías consolidadas como TypeScript, Next.js y React para asegurar rendimiento y facilidad de mantenimiento.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-['Space_Grotesk']">
                  Transparencia y Claridad
                </h4>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Precios acordados, cronogramas realistas y entregas medibles sin costos ocultos ni tecnicismos innecesarios.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-['Space_Grotesk']">
                  Enfoque en Resultados
                </h4>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Cada botón, formulario y sección está pensada para aportar valor directo a la operación y crecimiento de tu negocio.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
