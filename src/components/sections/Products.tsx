"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { proprietaryProducts } from "@/data/products";
import {
  CreditCard,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Smartphone,
  BarChart3,
  Users,
  Store,
  Layers,
  ArrowRight,
} from "lucide-react";

export function Products() {
  const handleEarlyAccessSelect = (productId: string) => {
    const targetProduct = productId === "orbitica-pos" ? "pos" : "loyalty";
    const el = document.getElementById("early-access");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      // Dispatch custom event to auto-select the chosen product in Early Access form
      window.dispatchEvent(
        new CustomEvent("select-early-access-product", {
          detail: { product: targetProduct },
        })
      );
    }
  };

  return (
    <section id="productos" className="py-20 sm:py-28 relative">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#0EA5FF]/[0.04] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#0EA5FF]/[0.04] blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          tag="PRODUCTOS ORBÍTICA"
          title="Estamos construyendo nuestros propios productos."
          subtitle="Además de desarrollar soluciones para nuestros clientes, en Orbítica trabajamos en plataformas diseñadas para resolver problemas reales de negocios."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {proprietaryProducts.map((product, index) => {
            const isPOS = product.id === "orbitica-pos";

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative bg-gradient-to-b from-[#1A1B1F] to-[#141519] border border-[#CFCFD4]/15 hover:border-[#0EA5FF]/50 rounded-3xl p-6 sm:p-9 flex flex-col justify-between shadow-2xl transition-all duration-300 group hover:shadow-[0_15px_40px_-10px_rgba(14,165,255,0.2)]"
              >
                {/* Top Header */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#0EA5FF]/10 border border-[#0EA5FF]/30 flex items-center justify-center text-[#0EA5FF] shadow-[0_0_15px_rgba(14,165,255,0.25)]">
                        {isPOS ? (
                          <Store className="w-6 h-6" />
                        ) : (
                          <HeartHandshake className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#E5E6EA] font-['Space_Grotesk']">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#8E909A]">
                          {product.category}
                        </p>
                      </div>
                    </div>

                    <Badge variant="development" pulse size="sm">
                      {product.badge}
                    </Badge>
                  </div>

                  {/* Description & Objective */}
                  <p className="text-base text-[#E5E6EA] font-medium leading-relaxed mt-2">
                    {product.description}
                  </p>

                  <div className="mt-4 p-4 rounded-xl bg-[#121316] border border-[#CFCFD4]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0EA5FF] mb-1">
                      Objetivo Principal:
                    </p>
                    <p className="text-xs sm:text-sm text-[#CFCFD4] leading-relaxed">
                      {product.objective}
                    </p>
                  </div>

                  {/* Planned Features List */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8E909A] mb-3.5">
                      Funcionalidades en Desarrollo:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product.plannedFeatures.map((feat: string, fIdx: number) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-[#CFCFD4]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Transparency Notice */}
                  <div className="mt-6 p-3.5 rounded-xl bg-[#0A0A0A] border border-[#CFCFD4]/10 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#0EA5FF] shrink-0 mt-0.5" />
                    <p className="text-[11px] text-[#8E909A] leading-relaxed">
                      <strong className="text-[#CFCFD4]">Transparencia: </strong>
                      {product.developmentNotice}
                    </p>
                  </div>
                </div>

                {/* Bottom CTA to Early Access */}
                <div className="mt-8 pt-6 border-t border-[#CFCFD4]/10">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                    onClick={() => handleEarlyAccessSelect(product.id)}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Quiero probarlo cuando esté disponible
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
