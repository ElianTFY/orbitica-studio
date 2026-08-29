"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Button } from "@/components/common/Button";
import { Toast } from "@/components/common/Toast";
import { EarlyAccessFormData } from "@/types";
import { Sparkles, Send, CheckCircle, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

export function EarlyAccess() {
  const [formData, setFormData] = useState<EarlyAccessFormData>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    productInterest: "both",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    type: "success" | "error";
    title: string;
    message: string;
  }>({
    show: false,
    type: "success",
    title: "",
    message: "",
  });

  // Listen for product pre-selection from Products section
  useEffect(() => {
    const handlePreselect = (e: Event) => {
      const customEvent = e as CustomEvent<{ product: "pos" | "loyalty" }>;
      if (customEvent.detail && customEvent.detail.product) {
        setFormData((prev) => ({
          ...prev,
          productInterest: customEvent.detail.product,
        }));
      }
    };

    window.addEventListener(
      "select-early-access-product",
      handlePreselect as EventListener
    );
    return () =>
      window.removeEventListener(
        "select-early-access-product",
        handlePreselect as EventListener
      );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.businessName) {
      setToast({
        show: true,
        type: "error",
        title: "Campos requeridos",
        message: "Por favor completa tu nombre, negocio y correo electrónico.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Save in local storage as a persistent record
        try {
          const stored = JSON.parse(
            localStorage.getItem("orbitica_early_access_leads") || "[]"
          );
          stored.push({ ...formData, timestamp: new Date().toISOString() });
          localStorage.setItem(
            "orbitica_early_access_leads",
            JSON.stringify(stored)
          );
        } catch {}

        // Confetti celebration
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 },
            colors: ["#0EA5FF", "#38BDF8", "#E5E6EA", "#FFFFFF"],
          });
        } catch {}

        setToast({
          show: true,
          type: "success",
          title: "¡Registro exitoso!",
          message:
            "Gracias por tu interés. Te contactaremos en cuanto habilitemos el primer grupo de acceso anticipado.",
        });

        // Reset form
        setFormData({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          productInterest: "both",
        });
      } else {
        throw new Error(data.message || "Error al procesar solicitud");
      }
    } catch (err) {
      setToast({
        show: true,
        type: "error",
        title: "No pudimos enviar tu solicitud",
        message:
          "Por favor intenta de nuevo o escríbenos directamente por WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="early-access"
      className="py-20 sm:py-28 relative bg-[#0D0E11]/80"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="ACCESO ANTICIPADO"
          title="Sé de los primeros."
          subtitle="Estamos buscando negocios interesados en probar nuestras nuevas plataformas antes de su lanzamiento."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#1A1B1F] border border-[#CFCFD4]/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-2xl relative overflow-hidden"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#0EA5FF]/15 to-transparent rounded-tr-3xl pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Nombre */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                  Nombre Completo <span className="text-[#0EA5FF]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                />
              </div>

              {/* Nombre del Negocio */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                  Nombre del Negocio <span className="text-[#0EA5FF]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nombre comercial de tu empresa"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                />
              </div>

              {/* Correo Electrónico */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                  Correo Electrónico <span className="text-[#0EA5FF]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@tunegocio.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="+506 0000-0000"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                />
              </div>
            </div>

            {/* Producto de Interés */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-3">
                Producto de Interés <span className="text-[#0EA5FF]">*</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "pos", label: "Orbítica POS", sub: "Punto de Venta" },
                  {
                    id: "loyalty",
                    label: "Orbítica Loyalty",
                    sub: "Fidelización",
                  },
                  { id: "both", label: "Ambos Productos", sub: "POS + Loyalty" },
                ].map((opt) => {
                  const isSelected = formData.productInterest === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          productInterest: opt.id as "pos" | "loyalty" | "both",
                        })
                      }
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#0EA5FF]/15 border-[#0EA5FF] shadow-[0_0_15px_rgba(14,165,255,0.2)]"
                          : "bg-[#121316] border-[#CFCFD4]/15 hover:border-[#CFCFD4]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#E5E6EA]">
                          {opt.label}
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected
                              ? "border-[#0EA5FF] bg-[#0EA5FF]"
                              : "border-[#CFCFD4]/40"
                          }`}
                        >
                          {isSelected && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-[#8E909A] mt-1 block">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full justify-center"
                isLoading={loading}
                rightIcon={<Send className="w-4 h-4" />}
              >
                Solicitar acceso anticipado
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#8E909A] pt-2">
              <ShieldCheck className="w-4 h-4 text-[#0EA5FF]" />
              <span>Sin costos de registro inicial. Cupos limitados por fase beta.</span>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Toast Feedback */}
      <Toast
        show={toast.show}
        type={toast.type}
        title={toast.title}
        message={toast.message}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </section>
  );
}
