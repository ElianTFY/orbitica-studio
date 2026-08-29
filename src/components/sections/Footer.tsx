"use client";

import React, { useState } from "react";
import { Logo } from "@/components/common/Logo";
import { siteConfig } from "@/config/site";
import { LegalModal } from "@/components/common/LegalModal";
import { ArrowUp, MapPin } from "lucide-react";

// Crisp SVG Brand Icons
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer() {
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(
    null
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="bg-[#0A0A0A] border-t border-[#CFCFD4]/10 pt-16 pb-12 relative overflow-hidden">
        {/* Subtle Bottom Glow Accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#0EA5FF]/[0.03] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#CFCFD4]/10">
            {/* Column 1: Brand & Bio */}
            <div className="lg:col-span-2 space-y-4">
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, "#hero")}
                className="inline-block cursor-pointer focus:outline-none"
              >
                <Logo variant="full" size="md" />
              </a>

              <p className="text-sm text-[#CFCFD4] leading-relaxed max-w-sm">
                Empresa tecnológica enfocada en desarrollo web, automatizaciones,
                inteligencia artificial y creación de software para impulsar negocios.
              </p>

              <div className="flex items-center gap-2 text-xs text-[#8E909A]">
                <MapPin className="w-3.5 h-3.5 text-[#0EA5FF]" />
                <span>San José, Costa Rica</span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5E6EA] mb-4">
                Navegación
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {siteConfig.navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="text-[#CFCFD4] hover:text-[#0EA5FF] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Proprietary Products */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5E6EA] mb-4">
                Productos
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a
                    href="#productos"
                    onClick={(e) => handleNavClick(e, "#productos")}
                    className="text-[#CFCFD4] hover:text-[#0EA5FF] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Orbítica POS</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0EA5FF]/10 text-[#0EA5FF]">
                      Dev
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#productos"
                    onClick={(e) => handleNavClick(e, "#productos")}
                    className="text-[#CFCFD4] hover:text-[#0EA5FF] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Orbítica Loyalty</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0EA5FF]/10 text-[#0EA5FF]">
                      Dev
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#early-access"
                    onClick={(e) => handleNavClick(e, "#early-access")}
                    className="text-[#8E909A] hover:text-[#0EA5FF] transition-colors cursor-pointer text-xs"
                  >
                    Acceso Anticipado →
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Redes & Conexión */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5E6EA] mb-4">
                Conectar
              </h4>
              <div className="flex items-center gap-3 mb-4">
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Orbítica Studio"
                  className="w-9 h-9 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/15 flex items-center justify-center text-[#CFCFD4] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-all"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>

                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Orbítica Studio"
                  className="w-9 h-9 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/15 flex items-center justify-center text-[#CFCFD4] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Orbítica Studio"
                  className="w-9 h-9 rounded-xl bg-[#1A1B1F] border border-[#CFCFD4]/15 flex items-center justify-center text-[#CFCFD4] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-[#8E909A] leading-relaxed">
                Tecnología que impulsa negocios.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E909A]">
            <p>© {siteConfig.establishedYear} Orbítica Studio. Todos los derechos reservados.</p>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setLegalModal("privacy")}
                className="hover:text-[#E5E6EA] transition-colors cursor-pointer"
              >
                Privacidad
              </button>
              <button
                onClick={() => setLegalModal("terms")}
                className="hover:text-[#E5E6EA] transition-colors cursor-pointer"
              >
                Términos
              </button>
              <button
                onClick={scrollToTop}
                aria-label="Volver arriba"
                className="w-8 h-8 rounded-lg bg-[#1A1B1F] border border-[#CFCFD4]/15 flex items-center justify-center hover:text-white hover:border-[#0EA5FF]/40 transition-all cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy and Terms Modal */}
      <LegalModal
        isOpen={legalModal !== null}
        type={legalModal}
        onClose={() => setLegalModal(null)}
      />
    </>
  );
}
