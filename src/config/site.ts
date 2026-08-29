export const siteConfig = {
  name: "Orbítica Studio",
  shortName: "Orbítica",
  tagline: "Tecnología que impulsa negocios.",
  description:
    "Creamos páginas web, automatizaciones y software diseñado para convertir procesos complejos en soluciones simples, rápidas y escalables.",
  extendedDescription:
    "Orbítica Studio desarrolla páginas web, automatizaciones, inteligencia artificial y software para negocios en Costa Rica.",
  url: "https://orbiticastudio.com",
  ogImage: "https://orbiticastudio.com/og-image.png",
  country: "Costa Rica",
  establishedYear: 2026,

  // Configuration variables for contact channels
  // Replace these placeholders with real operational credentials when deploying
  contact: {
    email: "contacto@orbiticastudio.com", // Configurable email
    phoneDisplay: "+506 0000-0000", // Visual placeholder display
    phoneRaw: "50600000000", // For tel: links
    whatsapp: {
      number: "50600000000", // Configurable WhatsApp phone number with country code (CR: 506)
      defaultMessage:
        "Hola Orbítica Studio, me interesa solicitar información sobre una solución digital para mi negocio.",
      getUrl: (customMsg?: string) => {
        const msg = encodeURIComponent(
          customMsg ||
            "Hola Orbítica Studio, me interesa solicitar una cotización para un proyecto."
        );
        return `https://wa.me/50600000000?text=${msg}`;
      },
    },
    location: "San José, Costa Rica",
  },

  links: {
    instagram: "https://instagram.com/orbiticastudio",
    linkedin: "https://linkedin.com/company/orbitica-studio",
    github: "https://github.com/ElianTFY/orbitica-studio",
  },

  navItems: [
    { label: "Inicio", href: "#hero" },
    { label: "Servicios", href: "#servicios" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Productos", href: "#productos" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ],
};
