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
    email: "contacto.orbiticastudio@gmail.com",
    phoneDisplay: "+506 8498-0235",
    phoneRaw: "50684980235",
    whatsapp: {
      number: "50684980235",
      defaultMessage:
        "Hola Orbítica Studio, me interesa solicitar información sobre una solución digital para mi negocio.",
      getUrl: (customMsg?: string) => {
        const msg = encodeURIComponent(
          customMsg ||
            "Hola Orbítica Studio, me interesa solicitar una cotización para un proyecto."
        );
        return `https://wa.me/50684980235?text=${msg}`;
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
