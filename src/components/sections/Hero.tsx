"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { ArrowUpRight, ChevronRight, CheckCircle2, ShieldCheck, Zap, Code2 } from "lucide-react";

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX / innerWidth - 0.5) * 20,
        y: (e.clientY / innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
      aria-label="Presentación principal"
    >
      {/* Ambient Lighting & Pattern */}
      <div className="absolute inset-0 radial-bg pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-60 pointer-events-none" />

      {/* Orbital Visual Lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Outer Orbit */}
        <div
          className="w-[620px] h-[620px] sm:w-[880px] sm:h-[880px] rounded-full border border-[var(--border-subtle)] animate-orbit-slow absolute opacity-70"
          style={{
            transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
          }}
        >
          <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#0EA5FF] shadow-[0_0_15px_#0EA5FF]" />
        </div>

        {/* Middle Orbit */}
        <div
          className="w-[420px] h-[420px] sm:w-[620px] sm:h-[620px] rounded-full border border-[#0EA5FF]/20 animate-orbit-reverse absolute opacity-80"
          style={{
            transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          }}
        >
          <div className="absolute top-1/3 -right-1 w-2.5 h-2.5 rounded-full bg-[#0EA5FF] shadow-[0_0_12px_#0EA5FF]" />
        </div>

        {/* Inner Glow Core */}
        <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-gradient-to-br from-[#0EA5FF]/10 to-transparent blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Top Agency Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5FF]"></span>
            </span>
            <span className="font-medium text-[var(--text-primary)]">Estudio de Desarrollo & Soluciones Digitales</span>
            <span className="text-[#0EA5FF] font-semibold">| Costa Rica</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[var(--text-primary)] font-['Space_Grotesk'] leading-[1.12] sm:leading-[1.08]"
        >
          Creamos tecnología que{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] via-[#0EA5FF] to-[#38BDF8]">
            impulsa tu negocio.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto font-normal leading-relaxed"
        >
          Diseñamos páginas web, tiendas en línea y sistemas personalizados que
          convierten ideas en soluciones digitales profesionales.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto px-8 shadow-[0_0_25px_rgba(14,165,255,0.35)]"
            onClick={() => scrollToSection("contacto")}
            rightIcon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
          >
            Cotizar mi proyecto
          </Button>

          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto px-8"
            onClick={() => scrollToSection("proyectos")}
            rightIcon={<ChevronRight className="w-4 h-4" aria-hidden="true" />}
          >
            Ver proyectos
          </Button>
        </motion.div>

        {/* Floating Digital Nodes / Status Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-16 sm:mt-20 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left"
        >
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Alto Rendimiento
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">Carga veloz y arquitectura optimizada.</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Código a Medida
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">Desarrollos escalables sin atajos.</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Seguridad Total
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">Buenas prácticas y protección de datos.</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                100% Responsive
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">Diseñado para móviles y pantallas grandes.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
