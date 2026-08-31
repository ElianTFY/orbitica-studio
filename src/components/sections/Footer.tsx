"use client";

import React, { useState } from "react";
import { Logo } from "@/components/common/Logo";
import { LegalModal } from "@/components/common/LegalModal";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  MessageSquare,
} from "lucide-react";

export function Footer() {
  const [legalModal, setLegalModal] = useState<{
    isOpen: boolean;
    type: "privacy" | "terms" | null;
  }>({
    isOpen: false,
    type: null,
  });

  const currentYear = new Date().getFullYear();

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
      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] pt-16 pb-12 relative overflow-hidden" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[var(--border-subtle)]">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, "#hero")}
                className="inline-block p-1"
                aria-label="Orbítica Studio"
              >
                <Logo variant="full" size="md" />
              </a>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                Estudio tecnológico especializado en el diseño y desarrollo de páginas web, tiendas en línea, sistemas empresariales y plataformas digitales a la medida.
              </p>

              <div className="flex items-center gap-3 pt-2">
                {/* Instagram */}
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Orbítica Studio"
                  className="w-8 h-8 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Orbítica Studio"
                  className="w-8 h-8 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Orbítica Studio"
                  className="w-8 h-8 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[#0EA5FF] hover:border-[#0EA5FF]/40 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation Links Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono">
                Navegación
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {siteConfig.navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="text-[var(--text-secondary)] hover:text-[#0EA5FF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services List Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono">
                Servicios
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {servicesData.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#servicios"
                      onClick={(e) => handleNavClick(e, "#servicios")}
                      className="text-[var(--text-secondary)] hover:text-[#0EA5FF] transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono">
                Contacto Oficial
              </h4>
              <div className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 hover:text-[#0EA5FF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0EA5FF] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>

                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#0EA5FF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0EA5FF] shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>

                <a
                  href={siteConfig.contact.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>WhatsApp: {siteConfig.contact.phoneDisplay}</span>
                </a>

                <div className="flex items-center gap-2 pt-1 text-[var(--text-muted)]">
                  <MapPin className="w-4 h-4 text-[#0EA5FF] shrink-0" />
                  <span>{siteConfig.contact.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Legal and Back to Top */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div>
              <p>
                © {currentYear} {siteConfig.name}. Todos los derechos reservados.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setLegalModal({ isOpen: true, type: "privacy" })}
                className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Política de Privacidad
              </button>
              <button
                onClick={() => setLegalModal({ isOpen: true, type: "terms" })}
                className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Términos del Servicio
              </button>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1 hover:text-[#0EA5FF] transition-colors cursor-pointer"
                aria-label="Volver arriba"
              >
                <span>Arriba</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: null })}
      />
    </>
  );
}
