"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Badge } from "@/components/common/Badge";
import { projectsData } from "@/data/projects";
import { ShoppingBag, Truck, Check, Smartphone, Shield, ArrowUpRight, BarChart2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export function Projects() {
  const [activeProject, setActiveProject] = useState(projectsData[0].id);

  return (
    <section id="proyectos" className="py-20 sm:py-28 relative bg-[#0D0E11]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="PORTAFOLIO"
          title="Proyectos que hemos construido."
          subtitle="Cada desarrollo es diseñado a la medida de los objetivos de cada negocio, garantizando rapidez de respuesta, alta disponibilidad y una experiencia de usuario sobresaliente."
          align="center"
        />

        <div className="space-y-16 lg:space-y-24">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#1A1B1F]/60 border border-[#CFCFD4]/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl hover:border-[#0EA5FF]/30 transition-all duration-300 shadow-xl",
                  isEven ? "" : "lg:grid-flow-dense"
                )}
              >
                {/* Information Column */}
                <div
                  className={cn(
                    "lg:col-span-6 flex flex-col justify-center",
                    isEven ? "lg:pr-4" : "lg:col-start-7 lg:pl-4"
                  )}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="blue" size="sm">
                      {project.category}
                    </Badge>
                    <span className="text-xs text-[#8E909A]">
                      {project.clientSector}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#E5E6EA] font-['Space_Grotesk']">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#CFCFD4] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 my-6">
                    {project.highlights.map((item, hIdx) => (
                      <div
                        key={hIdx}
                        className="p-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/10"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-[#8E909A]">
                          {item.label}
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#E5E6EA] mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Features List */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8E909A] mb-3">
                      Características Implementadas:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#CFCFD4]"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="mt-6 pt-4 border-t border-[#CFCFD4]/10 flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-[#121316] text-[#CFCFD4] border border-[#CFCFD4]/10"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive UI Mockup Column */}
                <div
                  className={cn(
                    "lg:col-span-6 w-full",
                    isEven ? "" : "lg:col-start-1"
                  )}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-[#CFCFD4]/15 bg-[#121316] shadow-2xl p-4 sm:p-6 group">
                    {/* Browser / App Header bar */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#CFCFD4]/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        <span className="ml-2 text-xs font-mono text-[#8E909A]">
                          {project.id === "white-grail"
                            ? "whitegrail.store"
                            : "licorhousecr.com"}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#0EA5FF]/10 text-[#0EA5FF] border border-[#0EA5FF]/20">
                        LIVE DEMO UI
                      </span>
                    </div>

                    {/* Mockup Specific Render */}
                    {project.id === "white-grail" ? (
                      <div className="space-y-4">
                        {/* Simulated Store Hero Banner */}
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-[#1E2026] via-[#16171B] to-[#0A0A0A] border border-[#CFCFD4]/10 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-bold tracking-widest text-white uppercase font-['Space_Grotesk']">
                              WHITE GRAIL
                            </span>
                            <span className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-[#E5E6EA] backdrop-blur-sm">
                              COLLECTION 2026
                            </span>
                          </div>

                          <div>
                            <p className="text-xs text-[#8E909A]">Urban Essentials</p>
                            <p className="text-lg font-bold text-[#E5E6EA]">
                              Heavyweight Oversized Hoodie
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-sm font-semibold text-[#0EA5FF]">
                                $65.00 USD
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                En Stock
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Variants & Admin Preview */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/10">
                            <p className="text-[11px] text-[#8E909A] mb-1.5 font-medium">
                              Tallas Disponibles
                            </p>
                            <div className="flex gap-1.5">
                              {["S", "M", "L", "XL"].map((size, sIdx) => (
                                <span
                                  key={size}
                                  className={cn(
                                    "w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold border",
                                    sIdx === 1
                                      ? "bg-[#0EA5FF] text-white border-[#0EA5FF]"
                                      : "bg-[#121316] text-[#CFCFD4] border-[#CFCFD4]/20"
                                  )}
                                >
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/10 flex flex-col justify-center">
                            <p className="text-[11px] text-[#8E909A] mb-1 font-medium">
                              Control de Pedidos
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-xs font-semibold text-[#E5E6EA]">
                                Panel Sincronizado
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Licorhouse Delivery Mockup */}
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-[#1E2026] via-[#16171B] to-[#0A0A0A] border border-[#CFCFD4]/10 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-bold tracking-wider text-white uppercase font-['Space_Grotesk']">
                              LICORHOUSE CR
                            </span>
                            <span className="px-2 py-0.5 text-[10px] rounded bg-[#0EA5FF]/15 text-[#0EA5FF] border border-[#0EA5FF]/30">
                              FAST DELIVERY CR
                            </span>
                          </div>

                          <div>
                            <p className="text-xs text-[#8E909A]">
                              Catálogo & Inventario Activo
                            </p>
                            <p className="text-lg font-bold text-[#E5E6EA]">
                              Despacho Directo & Stock Inmediato
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-[#CFCFD4]">
                                Cobertura GAM Costa Rica
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                Pedidos Activos
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Delivery Status Modules */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/10">
                            <p className="text-[11px] text-[#8E909A] mb-1.5 font-medium">
                              Disponibilidad
                            </p>
                            <div className="flex items-center gap-2">
                              <div className="p-1 rounded bg-[#0EA5FF]/10 text-[#0EA5FF]">
                                <Truck className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-xs font-semibold text-[#E5E6EA]">
                                Envíos al instante
                              </span>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/10">
                            <p className="text-[11px] text-[#8E909A] mb-1.5 font-medium">
                              Canal Directo
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="text-xs font-semibold text-[#E5E6EA]">
                                Contacto WhatsApp
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
