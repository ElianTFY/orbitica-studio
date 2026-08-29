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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl max-h-[85vh] bg-[#1A1B1F] border border-[#CFCFD4]/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#CFCFD4]/10 bg-[#121316]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#0EA5FF]/10 text-[#0EA5FF]">
                {isPrivacy ? (
                  <Shield className="w-5 h-5" />
                ) : (
                  <FileText className="w-5 h-5" />
                )}
              </div>
              <h3 className="text-lg font-bold text-[#E5E6EA] font-['Space_Grotesk']">
                {isPrivacy
                  ? "Política de Privacidad"
                  : "Términos del Servicio"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-[#CFCFD4] hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#CFCFD4] leading-relaxed">
            {isPrivacy ? (
              <>
                <div>
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
                    1. Recopilación de Información
                  </h4>
                  <p>
                    En Orbítica Studio valoramos la privacidad de nuestros
                    clientes y visitantes. Únicamente recopilamos información de
                    contacto (nombre, correo electrónico, teléfono y nombre de
                    empresa) suministrada voluntariamente a través de nuestros
                    formularios de cotización y acceso anticipado a productos.
                  </p>
                </div>
                <div>
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
                    2. Uso de la Información
                  </h4>
                  <p>
                    La información proporcionada se utiliza exclusivamente para:
                    responder a consultas de proyectos, enviar información sobre
                    el estado de nuestros productos en fase de acceso anticipado
                    y brindar cotizaciones personalizadas. No vendemos ni
                    cedemos datos a terceros.
                  </p>
                </div>
                <div>
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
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
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
                    1. Servicios Profesionales
                  </h4>
                  <p>
                    Orbítica Studio provee servicios de consultoría, desarrollo
                    de software, desarrollo web y automatización de procesos
                    bajo acuerdos de servicio personalizados con cada cliente.
                  </p>
                </div>
                <div>
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
                    2. Productos en Desarrollo (Beta / Early Access)
                  </h4>
                  <p>
                    Las plataformas como Orbítica POS y Orbítica Loyalty se
                    encuentran en fase de desarrollo activo. El registro en el
                    programa de acceso anticipado no garantiza disponibilidad
                    inmediata ni constituye una relación contractual de servicio
                    hasta el lanzamiento formal y firma del acuerdo
                    correspondiente.
                  </p>
                </div>
                <div>
                  <h4 className="text-[#E5E6EA] font-semibold text-base mb-2">
                    3. Propiedad Intelectual
                  </h4>
                  <p>
                    Todo el contenido, marcas registradas, isotipos y código
                    fuente mostrados en este sitio web son propiedad exclusiva
                    de Orbítica Studio o de sus respectivos titulares bajo
                    licencia.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#CFCFD4]/10 bg-[#121316] flex justify-end">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Entendido
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
