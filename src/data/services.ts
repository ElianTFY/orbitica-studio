import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "paginas-web",
    title: "Páginas Web",
    category: "web",
    shortDesc:
      "Sitios web modernos, rápidos y diseñados para convertir visitantes en clientes reales.",
    fullDesc:
      "Desarrollamos interfaces web de alto impacto con arquitecturas modernas, carga instantánea, SEO optimizado y experiencia fluida en cualquier dispositivo.",
    features: [
      "Landing pages de alta conversión",
      "Sitios web corporativos e institucionales",
      "Catálogos digitales interactivos",
      "Diseño responsive mobile-first",
      "Optimización de velocidad y SEO",
    ],
    icon: "Globe",
    badge: "Web & Presencia",
  },
  {
    id: "tiendas-en-linea",
    title: "Tiendas en Línea",
    category: "ecommerce",
    shortDesc:
      "Plataformas de comercio electrónico completas para vender productos de forma ágil y segura.",
    fullDesc:
      "Construimos tiendas virtuales con catálogos dinámicos, pasarelas de pago locales e internacionales, gestión de pedidos y control de inventario sincronizado.",
    features: [
      "Catálogo de productos y variantes",
      "Pasarelas de pago y transferencias",
      "Control de inventario y stock",
      "Checkout rápido y optimizado",
      "Panel de administración de pedidos",
    ],
    icon: "ShoppingBag",
    badge: "E-commerce",
  },
  {
    id: "sistemas-empresariales",
    title: "Sistemas Empresariales",
    category: "systems",
    shortDesc:
      "Software a la medida para centralizar procesos, datos y la administración de tu negocio.",
    fullDesc:
      "Diseñamos plataformas personalizadas como sistemas de control interno, CRMs, gestión de inventarios y dashboards analíticos para optimizar la toma de decisiones.",
    features: [
      "Gestión de clientes y proveedores",
      "Control de inventarios y operaciones",
      "Paneles de administración personalizados",
      "Dashboards con analítica en tiempo real",
      "Gestión de roles y permisos de usuarios",
    ],
    icon: "Layers",
    badge: "Software a Medida",
  },
  {
    id: "sistemas-pos",
    title: "Sistemas POS & Facturación",
    category: "pos",
    shortDesc:
      "Punto de venta y control de caja diseñado para operar ventas presenciales con rapidez.",
    fullDesc:
      "Soluciones para agilizar el cobro en caja, registrar ventas al instante, controlar inventarios por sucursal y estructurar la facturación del comercio.",
    features: [
      "Punto de venta intuitivo y veloz",
      "Apertura, arqueo y cierre de caja",
      "Control de stock en tiempo real",
      "Reportes detallados de ventas",
      "Estructura lista para facturación",
    ],
    icon: "CreditCard",
    badge: "Punto de Venta",
  },
  {
    id: "programas-fidelizacion",
    title: "Programas de Fidelización",
    category: "loyalty",
    shortDesc:
      "Plataformas de lealtad digital para convertir clientes ocasionales en clientes recurrentes.",
    fullDesc:
      "Implementamos programas de recompensas, sistemas de puntos, sellos virtuales y tarjetas digitales con lectura QR para incentivar la recompra en tu negocio.",
    features: [
      "Tarjetas digitales de lealtad",
      "Sistemas dinámicos de puntos y sellos",
      "Catálogo de recompensas y canjes",
      "Validación ágil mediante código QR",
      "Historial de visitas y métricas de retención",
    ],
    icon: "HeartHandshake",
    badge: "Fidelización",
  },
  {
    id: "automatizacion-mantenimiento",
    title: "Automatización & Mantenimiento",
    category: "automation",
    shortDesc:
      "Conexión de herramientas digitales, eliminación de tareas manuales y soporte continuo.",
    fullDesc:
      "Conectamos tus sistemas mediante APIs, automatizamos notificaciones y flujos repetitivos, y aseguramos el mantenimiento técnico preventivo de tus plataformas.",
    features: [
      "Integración de sistemas mediante APIs",
      "Automatización de notificaciones y alertas",
      "Eliminación de tareas repetitivas",
      "Monitoreo técnico y actualizaciones",
      "Soporte y acompañamiento continuo",
    ],
    icon: "Cpu",
    badge: "Automatización",
  },
];
