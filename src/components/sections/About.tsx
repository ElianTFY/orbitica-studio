"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Logo } from "@/components/common/Logo";
import { MapPin, Code2, Rocket, HeartHandshake } from "lucide-react";

export function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="SOBRE ORBÍTICA"
          title="Nuestra Visión y Compromiso"
          subtitle="Una empresa tecnológica enfocada en resolver retos reales con software moderno y bien construido."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-gradient-to-b from-[#1A1B1F] to-[#121316] border border-[#CFCFD4]/15 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl overflow-hidden"
        >
          {/* Subtle Glow Node */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#0EA5FF]/[0.08] blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 space-y-6 sm:space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#CFCFD4]/10">
              <Logo variant="full" size="md" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#CFCFD4]/10 text-xs text-[#CFCFD4]">
                <MapPin className="w-3.5 h-3.5 text-[#0EA5FF]" />
                <span>San José, Costa Rica</span>
              </div>
            </div>

            {/* Honest and Direct Narrative from requirements */}
            <div className="space-y-5 text-base sm:text-lg text-[#CFCFD4] leading-relaxed font-normal">
              <p className="text-[#E5E6EA] font-medium text-lg sm:text-xl leading-relaxed">
                Orbítica Studio nace con una idea sencilla:{" "}
                <span className="text-[#0EA5FF] font-semibold">
                  utilizar tecnología para ayudar a los negocios a trabajar mejor.
                </span>
              </p>

              <p>
                Desarrollamos páginas web, automatizaciones y software enfocado
                en resolver problemas reales. Creemos en el código limpio, la
                velocidad operativa y las interfaces diseñadas para personas, no
                para impresionar con complejidad innecesaria.
              </p>

              <p>
                Al mismo tiempo, estamos construyendo nuestros propios productos
                tecnológicos para negocios en Costa Rica, aportando herramientas
                robustas de gestión y fidelización adaptadas a nuestro mercado.
              </p>
            </div>

            {/* Value Highlights */}
            <div className="pt-8 border-t border-[#CFCFD4]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 rounded-xl bg-[#0A0A0A]/60 border border-[#CFCFD4]/10">
                <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
                  <Code2 className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                    Desarrollo Real
                  </span>
                </div>
                <p className="text-xs text-[#8E909A]">
                  Código mantenible y arquitecturas modernas sin atajos.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0A0A0A]/60 border border-[#CFCFD4]/10">
                <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
                  <Rocket className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                    Productos Propios
                  </span>
                </div>
                <p className="text-xs text-[#8E909A]">
                  Innovación continua en plataformas SaaS como POS y Loyalty.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0A0A0A]/60 border border-[#CFCFD4]/10">
                <div className="flex items-center gap-2 text-[#0EA5FF] mb-1">
                  <HeartHandshake className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E5E6EA]">
                    Transparencia
                  </span>
                </div>
                <p className="text-xs text-[#8E909A]">
                  Comunicación clara, directa y sin métricas ficticias.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
