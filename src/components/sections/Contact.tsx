"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Button } from "@/components/common/Button";
import { Toast } from "@/components/common/Toast";
import { siteConfig } from "@/config/site";
import { ContactFormData } from "@/types";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Send,
  ShieldCheck,
  Building,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "web",
    budget: "500-1500",
    message: "",
    consent: true,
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

  useEffect(() => {
    const handleSelectProjectType = (e: Event) => {
      const customEvent = e as CustomEvent<{ projectType: string }>;
      if (customEvent.detail && customEvent.detail.projectType) {
        setFormData((prev) => ({
          ...prev,
          projectType: customEvent.detail.projectType as ContactFormData["projectType"],
        }));
      }
    };

    window.addEventListener("select-project-type", handleSelectProjectType);
    return () =>
      window.removeEventListener("select-project-type", handleSelectProjectType);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setToast({
        show: true,
        type: "error",
        title: "Campo requerido",
        message: "Por favor ingresa tu nombre completo.",
      });
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setToast({
        show: true,
        type: "error",
        title: "Correo inválido",
        message: "Por favor ingresa una dirección de correo electrónico válida.",
      });
      return;
    }

    if (!formData.message.trim()) {
      setToast({
        show: true,
        type: "error",
        title: "Mensaje requerido",
        message: "Por favor describe brevemente qué solución necesitas.",
      });
      return;
    }

    if (!formData.consent) {
      setToast({
        show: true,
        type: "error",
        title: "Consentimiento requerido",
        message: "Debes autorizarnos para responder a tu consulta.",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setToast({
          show: true,
          type: "success",
          title: "¡Solicitud enviada con éxito!",
          message:
            "Hemos recibido los detalles de tu proyecto. Te responderemos en menos de 24 horas hábiles.",
        });
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          projectType: "web",
          budget: "500-1500",
          message: "",
          consent: true,
        });
      } else {
        throw new Error(data.message || "Error al enviar la solicitud.");
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Error inesperado de red.";
      setToast({
        show: true,
        type: "error",
        title: "No se pudo enviar",
        message:
          errorMessage ||
          "Por favor intenta de nuevo o escríbenos directamente por WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  const projectTypeOptions = [
    { value: "web", label: "Páginas Web & Catálogos" },
    { value: "ecommerce", label: "Tiendas en Línea (E-commerce)" },
    { value: "systems", label: "Sistemas Empresariales & Software" },
    { value: "pos", label: "Sistemas POS & Facturación" },
    { value: "loyalty", label: "Programas de Fidelización" },
    { value: "automation", label: "Automatización & Mantenimiento" },
    { value: "other", label: "Otro / Consulta General" },
  ];

  const budgetOptions = [
    { value: "under-500", label: "Menos de $500 USD" },
    { value: "500-1500", label: "$500 - $1,500 USD" },
    { value: "1500-3000", label: "$1,500 - $3,000 USD" },
    { value: "over-3000", label: "Más de $3,000 USD" },
    { value: "to-define", label: "Por definir en la propuesta" },
  ];

  return (
    <section
      id="contacto"
      className="py-20 sm:py-28 relative"
      aria-labelledby="contact-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="COTIZACIÓN & CONTACTO"
          title="Conversemos sobre tu proyecto."
          subtitle="Completa el formulario con los requerimientos de tu empresa o comunícate directamente a través de nuestros canales oficiales."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-6 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] font-['Space_Grotesk']">
                  Canales Directos
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                  Atención personalizada para cotizaciones y consultas técnicas.
                </p>
              </div>

              {/* WhatsApp Quick Action Button */}
              <a
                href={siteConfig.contact.whatsapp.getUrl(
                  "Hola Orbítica Studio, me interesa solicitar una cotización para un proyecto."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-500/50 transition-all text-emerald-600 dark:text-emerald-400"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      WhatsApp Oficial
                    </p>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Chat directo →
                </span>
              </a>

              {/* Email, Phone & Location List */}
              <div className="space-y-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 transition-all text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Correo Electrónico
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] hover:border-[#0EA5FF]/40 transition-all text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Teléfono / Llamadas
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)]">
                  <div className="w-8 h-8 rounded-lg bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Ubicación
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#0EA5FF] shrink-0" />
                <span>
                  Información protegida bajo estricta confidencialidad profesional.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ej. Carlos Mora"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#0EA5FF] transition-colors"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Empresa / Negocio (Opcional)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Ej. Mi Tienda S.A."
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#0EA5FF] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="carlos@ejemplo.com"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#0EA5FF] transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Teléfono / WhatsApp (Opcional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+506 8888-8888"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#0EA5FF] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Tipo de Proyecto
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#0EA5FF] transition-colors cursor-pointer"
                    >
                      {projectTypeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Presupuesto Estimado (Opcional)
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#0EA5FF] transition-colors cursor-pointer"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                  >
                    Detalles del Proyecto *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos brevemente qué tipo de solución buscas, qué funciones necesitas o cuál es el objetivo de tu empresa..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#0EA5FF] transition-colors resize-y"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 rounded border-[var(--border-subtle)] text-[#0EA5FF] focus:ring-[#0EA5FF] cursor-pointer"
                  />
                  <label
                    htmlFor="consent"
                    className="text-xs text-[var(--text-secondary)] cursor-pointer select-none"
                  >
                    Autorizo a Orbítica Studio a ponerse en contacto conmigo para evaluar los requerimientos y presentarme una cotización.
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={loading}
                    className="w-full justify-center shadow-[0_0_20px_rgba(14,165,255,0.3)]"
                    rightIcon={<Send className="w-4 h-4" aria-hidden="true" />}
                  >
                    Enviar solicitud
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <Toast
        show={toast.show}
        type={toast.type}
        title={toast.title}
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </section>
  );
}
