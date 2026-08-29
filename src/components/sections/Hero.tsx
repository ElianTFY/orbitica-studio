"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { ArrowUpRight, ChevronRight, Terminal, Cpu, Sparkles, Layers, ShieldCheck } from "lucide-react";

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
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Background Gradient & Grid */}
      <div className="absolute inset-0 radial-bg pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Subtle Orbital Background Visuals */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {/* Outer Orbit Ring */}
        <div
          className="w-[600px] h-[600px] sm:w-[850px] sm:h-[850px] rounded-full border border-[#CFCFD4]/[0.04] animate-orbit-slow absolute"
          style={{
            transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
          }}
        >
          <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#0EA5FF] shadow-[0_0_15px_#0EA5FF]" />
        </div>

        {/* Middle Orbit Ring */}
        <div
          className="w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full border border-[#0EA5FF]/[0.08] animate-orbit-reverse absolute"
          style={{
            transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          }}
        >
          <div className="absolute top-1/3 -right-1 w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#ffffff]" />
        </div>

        {/* Inner Glowing Core */}
        <div className="w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-br from-[#0EA5FF]/[0.07] to-transparent blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Top Tech Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1B1F]/90 border border-[#0EA5FF]/30 text-xs text-[#E5E6EA] shadow-[0_0_20px_-5px_rgba(14,165,255,0.3)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5FF]"></span>
            </span>
            <span className="text-[#CFCFD4]">Ingeniería & Software para Negocios</span>
            <span className="text-[#0EA5FF] font-semibold">| Costa Rica</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#E5E6EA] font-['Space_Grotesk'] leading-[1.08] sm:leading-[1.05]"
        >
          Tecnología que{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E5E6EA] to-[#0EA5FF]">
            impulsa negocios.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-[#CFCFD4] max-w-3xl mx-auto font-normal leading-relaxed"
        >
          Creamos páginas web, automatizaciones y software diseñado para hacer
          que los negocios trabajen mejor.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto px-8 shadow-[0_0_30px_rgba(14,165,255,0.4)]"
            onClick={() => scrollToSection("contacto")}
            rightIcon={<ArrowUpRight className="w-4 h-4" />}
          >
            Solicitar cotización
          </Button>

          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto px-8"
            onClick={() => scrollToSection("proyectos")}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            Ver nuestros proyectos
          </Button>
        </motion.div>

        {/* Floating Interactive Tech Pillars Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-16 sm:mt-24 pt-8 border-t border-[#CFCFD4]/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left"
        >
          <div className="p-4 rounded-xl bg-[#1A1B1F]/40 border border-[#CFCFD4]/10 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 text-[#0EA5FF] mb-1.5">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                Desarrollo Web
              </span>
            </div>
            <p className="text-xs text-[#8E909A] leading-relaxed">
              Fast loading, responsive y orientado a conversión.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#1A1B1F]/40 border border-[#CFCFD4]/10 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 text-[#0EA5FF] mb-1.5">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                Automatización
              </span>
            </div>
            <p className="text-xs text-[#8E909A] leading-relaxed">
              Flujos conectados y eliminación de fricción manual.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#1A1B1F]/40 border border-[#CFCFD4]/10 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 text-[#0EA5FF] mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                Inteligencia Artificial
              </span>
            </div>
            <p className="text-xs text-[#8E909A] leading-relaxed">
              Asistentes 24/7 y procesamiento inteligente de datos.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#1A1B1F]/40 border border-[#CFCFD4]/10 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 text-[#0EA5FF] mb-1.5">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                Software a Medida
              </span>
            </div>
            <p className="text-xs text-[#8E909A] leading-relaxed">
              Sistemas adaptados a las reglas reales de tu negocio.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
