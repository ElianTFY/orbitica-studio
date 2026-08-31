"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { projectsData } from "@/data/projects";
import { Truck, Check, Smartphone, ArrowRight, Store, HeartHandshake, Layers, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "Todos los proyectos" },
    { id: "ecommerce", label: "E-commerce & Tiendas" },
    { id: "saas", label: "Sistemas & SaaS" },
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (filter === "ecommerce") return p.category.includes("E-commerce");
    if (filter === "saas") return p.isProprietary || p.category.includes("SaaS") || p.category.includes("POS");
    return true;
  });

  const handleQuoteClick = (title: string) => {
    const el = document.getElementById("contacto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="proyectos" className="py-20 sm:py-28 relative bg-[var(--bg-surface)]/40 border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="PORTAFOLIO & PRODUCTOS"
          title="Proyectos y plataformas desarrolladas."
          subtitle="Conoce una muestra de las plataformas creadas para clientes y los productos tecnológicos propios que estamos construyendo."
          align="center"
        />

        {/* Category Filters */}
        <div className="flex justify-center gap-2 mb-12 sm:mb-16 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5FF]",
                filter === cat.id
                  ? "bg-[#0EA5FF] text-white shadow-[0_0_15px_rgba(14,165,255,0.35)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="space-y-16 lg:space-y-20">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-md transition-all duration-300",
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
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <Badge variant="blue" size="sm">
                      {project.category}
                    </Badge>
                    {project.statusBadge && (
                      <Badge
                        variant={project.isProprietary ? "development" : "neutral"}
                        pulse={project.isProprietary}
                        size="sm"
                      >
                        {project.statusBadge}
                      </Badge>
                    )}
                    <span className="text-xs text-[var(--text-muted)]">
                      {project.clientSector}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] font-['Space_Grotesk']">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 my-6">
                    {project.highlights.map((item, hIdx) => (
                      <div
                        key={hIdx}
                        className="p-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)]"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono">
                          {item.label}
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Features List */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                      Características Principales:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags & Action */}
                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0EA5FF] text-white text-xs font-semibold hover:bg-[#0284C7] active:bg-[#0369A1] transition-all shadow-[0_0_15px_rgba(14,165,255,0.35)] cursor-pointer"
                        >
                          <span>Ver sitio web</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuoteClick(project.title)}
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
                      >
                        Cotizar similar
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Visual Mockup Column */}
                <div
                  className={cn(
                    "lg:col-span-6 w-full",
                    isEven ? "" : "lg:col-start-1"
                  )}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] shadow-md p-4 sm:p-6 group">
                    {/* Header Bar */}
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-subtle)]">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[#0EA5FF] flex items-center gap-1.5 transition-colors group/link"
                            title={`Abrir ${project.title} en vivo`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="font-semibold underline decoration-dotted underline-offset-2">
                              {project.id === "white-grail" && "whitegrail.com"}
                              {project.id === "licorhouse-cr" && "licorhousecr.com"}
                            </span>
                            <ExternalLink className="w-3 h-3 opacity-60 group-hover/link:opacity-100" />
                          </a>
                        ) : (
                          <span className="ml-2 text-xs font-mono text-[var(--text-muted)]">
                            {project.id === "orbitica-pos" && "pos.orbiticastudio.com"}
                            {project.id === "orbitica-loyalty" && "loyalty.orbiticastudio.com"}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] border border-[#0EA5FF]/20">
                        {project.isProprietary ? "PLATAFORMA SAAS" : "PROYECTO EN VIVO"}
                      </span>
                    </div>

                    {/* Specific Mockup Previews */}
                    {project.mockupType === "ecommerce-fashion" && (
                      <div className="space-y-4">
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-black text-white border border-white/10 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-bold tracking-widest uppercase font-['Space_Grotesk'] text-white">
                              WHITE GRAIL
                            </span>
                            <span className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white backdrop-blur-sm">
                              COLLECTION 2026
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-slate-300">Streetwear & Urban Apparel</p>
                            <p className="text-lg font-bold text-white">
                              Heavyweight Oversized Hoodie
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-sm font-semibold text-[#38BDF8]">$65.00 USD</span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                En Stock
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Tallas Disponibles</p>
                            <div className="flex gap-1.5">
                              {["S", "M", "L", "XL"].map((size, sIdx) => (
                                <span
                                  key={size}
                                  className={cn(
                                    "w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold border",
                                    sIdx === 1
                                      ? "bg-[#0EA5FF] text-white border-[#0EA5FF]"
                                      : "bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                                  )}
                                >
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-center">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Panel Administrativo</p>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              <span className="text-xs font-semibold text-[var(--text-primary)]">Pedidos Sincronizados</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.mockupType === "ecommerce-delivery" && (
                      <div className="space-y-4">
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-black text-white border border-white/10 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-bold tracking-wider uppercase font-['Space_Grotesk'] text-white">
                              LICORHOUSE CR
                            </span>
                            <span className="px-2 py-0.5 text-[10px] rounded bg-[#0EA5FF]/20 text-[#38BDF8] border border-[#0EA5FF]/30">
                              DELIVERY COSTA RICA
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-slate-300">Catálogo Express & Inventario</p>
                            <p className="text-lg font-bold text-white">
                              Despacho Directo en GAM
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-slate-300">Disponibilidad Inmediata</span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                Abierto
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF]">
                              <Truck className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-[11px] text-[var(--text-muted)] font-medium">Logística</p>
                              <p className="text-xs font-semibold text-[var(--text-primary)]">Envíos rápidos</p>
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                              <Smartphone className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-[11px] text-[var(--text-muted)] font-medium">Canal Directo</p>
                              <p className="text-xs font-semibold text-[var(--text-primary)]">Pedidos WhatsApp</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.mockupType === "pos-system" && (
                      <div className="space-y-4">
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 text-white border border-[#0EA5FF]/20 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              <Store className="w-4 h-4 text-[#0EA5FF]" />
                              <span className="text-sm font-bold uppercase font-['Space_Grotesk'] text-white">ORBÍTICA POS</span>
                            </div>
                            <Badge variant="development" size="sm" pulse>En Desarrollo</Badge>
                          </div>
                          <div>
                            <p className="text-xs text-slate-300">Punto de Venta & Gestión Comercial</p>
                            <p className="text-lg font-bold text-white">Caja, Inventario y Facturación</p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-[#38BDF8]">Multiempresa & Sucursales</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Módulo de Ventas</p>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">Cobro rápido e intuitivo</p>
                          </div>
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Control de Stock</p>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">Alertas de existencias</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.mockupType === "loyalty-platform" && (
                      <div className="space-y-4">
                        <div className="relative h-44 sm:h-52 rounded-xl bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 text-white border border-[#0EA5FF]/20 p-5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              <HeartHandshake className="w-4 h-4 text-[#0EA5FF]" />
                              <span className="text-sm font-bold uppercase font-['Space_Grotesk'] text-white">ORBÍTICA LOYALTY</span>
                            </div>
                            <Badge variant="development" size="sm" pulse>En Desarrollo</Badge>
                          </div>
                          <div>
                            <p className="text-xs text-slate-300">Fidelización Digital & Retención</p>
                            <p className="text-lg font-bold text-white">Tarjetas Digitales & Puntos</p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-[#38BDF8]">Validación ágil por QR</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Sistema de Puntos</p>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">Recompensas dinámicas</p>
                          </div>
                          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            <p className="text-[11px] text-[var(--text-muted)] mb-1 font-medium">Panel de Clientes</p>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">Métricas de visitas</p>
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
