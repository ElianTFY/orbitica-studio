"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Button } from "@/components/common/Button";
import { Toast } from "@/components/common/Toast";
import { ContactFormData } from "@/types";
import { siteConfig } from "@/config/site";
import {
  Send,
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import confetti from "canvas-confetti";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    serviceInterest: "web",
    message: "",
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

  // Listen for service selection from Services section
  useEffect(() => {
    const handleServiceSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ serviceId: string }>;
      if (customEvent.detail && customEvent.detail.serviceId) {
        const id = customEvent.detail.serviceId;
        const mapping: Record<string, ContactFormData["serviceInterest"]> = {
          "desarrollo-web": "web",
          automatizacion: "automation",
          "inteligencia-artificial": "ai",
          "software-a-medida": "software",
        };
        if (mapping[id]) {
          setFormData((prev) => ({ ...prev, serviceInterest: mapping[id] }));
        }
      }
    };

    window.addEventListener(
      "select-service",
      handleServiceSelect as EventListener
    );
    return () =>
      window.removeEventListener(
        "select-service",
        handleServiceSelect as EventListener
      );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setToast({
        show: true,
        type: "error",
        title: "Campos requeridos",
        message: "Por favor completa tu nombre, correo y mensaje.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Save in local storage as a persistent record
        try {
          const stored = JSON.parse(
            localStorage.getItem("orbitica_contact_submissions") || "[]"
          );
          stored.push({ ...formData, timestamp: new Date().toISOString() });
          localStorage.setItem(
            "orbitica_contact_submissions",
            JSON.stringify(stored)
          );
        } catch {}

        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.8 },
            colors: ["#0EA5FF", "#38BDF8", "#E5E6EA"],
          });
        } catch {}

        setToast({
          show: true,
          type: "success",
          title: "¡Mensaje recibido!",
          message:
            "Nos pondremos en contacto contigo a la brevedad para analizar tu requerimiento.",
        });

        // Reset form
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          serviceInterest: "web",
          message: "",
        });
      } else {
        throw new Error(data.message || "Error al enviar mensaje");
      }
    } catch (err) {
      setToast({
        show: true,
        type: "error",
        title: "Error al enviar",
        message:
          "Ocurrió un inconveniente al enviar tu formulario. Puedes escribirnos directamente por WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="CONTACTO"
          title="Construyamos algo."
          subtitle="Cuéntanos qué necesita tu negocio y veremos cómo podemos convertirlo en una solución."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Direct Channels & Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-[#E5E6EA] font-['Space_Grotesk']">
                Iniciemos la conversación
              </h3>
              <p className="mt-3 text-sm text-[#CFCFD4] leading-relaxed">
                Respondemos consultas en menos de 24 horas. Analizamos la
                factibilidad técnica de tu proyecto sin compromiso.
              </p>

              {/* Direct WhatsApp Action */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#1A1B1F] to-[#121316] border border-[#CFCFD4]/15 shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#E5E6EA]">
                      Chat Directo por WhatsApp
                    </h4>
                    <p className="text-xs text-[#8E909A]">
                      Respuesta rápida para consultas inmediatas
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#CFCFD4] mb-4 leading-relaxed">
                  ¿Prefieres un canal directo? Escríbenos directamente y
                  coordinamos una sesión informativa.
                </p>
                <a
                  href={siteConfig.contact.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wide transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Escribir por WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              {/* Direct Channels List */}
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-[#1A1B1F]/60 border border-[#CFCFD4]/10 hover:border-[#0EA5FF]/30 transition-all text-xs sm:text-sm text-[#CFCFD4] hover:text-white"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#121316] flex items-center justify-center text-[#0EA5FF]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8E909A]">
                      Correo Electrónico
                    </p>
                    <p className="font-medium text-[#E5E6EA]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-[#1A1B1F]/60 border border-[#CFCFD4]/10 hover:border-[#0EA5FF]/30 transition-all text-xs sm:text-sm text-[#CFCFD4] hover:text-white"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#121316] flex items-center justify-center text-[#0EA5FF]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8E909A]">
                      Teléfono / Llamadas
                    </p>
                    <p className="font-medium text-[#E5E6EA]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#1A1B1F]/60 border border-[#CFCFD4]/10 text-xs sm:text-sm text-[#CFCFD4]">
                  <div className="w-8 h-8 rounded-lg bg-[#121316] flex items-center justify-center text-[#0EA5FF]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8E909A]">
                      Ubicación
                    </p>
                    <p className="font-medium text-[#E5E6EA]">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#121316]/80 border border-[#CFCFD4]/10 text-xs text-[#8E909A] flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#0EA5FF] shrink-0" />
              <span>
                Toda la información compartida está protegida bajo estricta
                confidencialidad profesional.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#1A1B1F] border border-[#CFCFD4]/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Nombre */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                    Nombre <span className="text-[#0EA5FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre y apellidos"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                  />
                </div>

                {/* Empresa */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                    Empresa / Negocio
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre de la empresa"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors"
                  />
                </div>

                {/* Correo */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                    Correo Electrónico <span className="text-[#0EA5FF]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ejemplo@empresa.com"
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
                    Teléfono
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

              {/* Servicio de Interés */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2.5">
                  Servicio de Interés <span className="text-[#0EA5FF]">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: "web", label: "Página Web" },
                    { id: "ecommerce", label: "E-commerce" },
                    { id: "automation", label: "Automatización" },
                    { id: "ai", label: "Inteligencia Artificial" },
                    { id: "software", label: "Software a Medida" },
                    { id: "other", label: "Otro Requerimiento" },
                  ].map((service) => {
                    const isSelected = formData.serviceInterest === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            serviceInterest:
                              service.id as ContactFormData["serviceInterest"],
                          })
                        }
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                          isSelected
                            ? "bg-[#0EA5FF]/15 border-[#0EA5FF] text-white shadow-[0_0_12px_rgba(14,165,255,0.25)]"
                            : "bg-[#121316] border-[#CFCFD4]/15 text-[#CFCFD4] hover:border-[#CFCFD4]/40"
                        }`}
                      >
                        {service.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#CFCFD4] mb-2">
                  Cuéntanos sobre tu proyecto o necesidad{" "}
                  <span className="text-[#0EA5FF]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe brevemente los objetivos, procesos actuales o retos de tu empresa..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#121316] border border-[#CFCFD4]/15 text-[#E5E6EA] placeholder-[#8E909A]/60 focus:outline-none focus:border-[#0EA5FF] focus:ring-1 focus:ring-[#0EA5FF] text-sm transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center shadow-[0_0_25px_rgba(14,165,255,0.4)]"
                  isLoading={loading}
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Enviar solicitud
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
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
