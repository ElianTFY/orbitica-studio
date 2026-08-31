"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, FileText } from "lucide-react";
import { Button } from "./Button";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "terms" | null;
  onClose: () => void;
}

export function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !type) return null;

  const isPrivacy = type === "privacy";

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl max-h-[85vh] bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-subtle)] bg-[var(--bg-card-hover)]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#0EA5FF]/10 text-[#0284C7] dark:text-[#0EA5FF]">
                {isPrivacy ? (
                  <Shield className="w-5 h-5" />
                ) : (
                  <FileText className="w-5 h-5" />
                )}
              </div>
              <h3
                id="legal-modal-title"
                className="text-lg font-bold text-[var(--text-primary)] font-['Space_Grotesk']"
              >
                {isPrivacy
                  ? "Política de Privacidad"
                  : "Términos del Servicio"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
            {isPrivacy ? (
              <>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    1. Recopilación de Información
                  </h4>
                  <p>
                    En Orbítica Studio valoramos la privacidad de nuestros
                    clientes y visitantes. Únicamente recopilamos información de
                    contacto (nombre, correo electrónico, teléfono y nombre de
                    empresa) suministrada voluntariamente a través de nuestros
                    formularios de cotización y contacto.
                  </p>
                </div>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    2. Uso de la Información
                  </h4>
                  <p>
                    La información proporcionada se utiliza exclusivamente para:
                    responder a consultas de proyectos, evaluar requerimientos
                    técnicos y brindar cotizaciones personalizadas. No vendemos ni
                    cedemos datos a terceros.
                  </p>
                </div>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    3. Seguridad y Confidencialidad
                  </h4>
                  <p>
                    Implementamos medidas técnicas y organizativas para proteger
                    la integridad y confidencialidad de la información recibida.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    1. Servicios Profesionales
                  </h4>
                  <p>
                    Orbítica Studio provee servicios de diseño, consultoría, desarrollo
                    de software, plataformas e-commerce y automatización de procesos
                    bajo acuerdos de servicio transparentes con cada cliente.
                  </p>
                </div>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    2. Proyectos y Propiedad Intelectual
                  </h4>
                  <p>
                    Todo el código desarrollado a medida para nuestros clientes es
                    entregado con total transparencia de acuerdo con los términos
                    convenidos en cada propuesta comercial.
                  </p>
                </div>
                <div>
                  <h4 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    3. Plataformas en Desarrollo
                  </h4>
                  <p>
                    Las soluciones propias como Orbítica POS y Orbítica Loyalty se
                    encuentran en fase de desarrollo activo y serán puestas a
                    disposición del público conforme se completen sus respectivas
                    fases de prueba.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-card-hover)] flex justify-end">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Entendido
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
