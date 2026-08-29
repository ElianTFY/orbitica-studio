import { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    id: "white-grail",
    title: "WHITE GRAIL",
    category: "E-commerce / Fashion",
    tagline: "Plataforma de moda con gestión avanzada de catálogo e inventario.",
    description:
      "Plataforma de comercio electrónico desarrollada para una marca de ropa, con catálogo dinámico, gestión de inventario, tallas, pedidos y panel administrativo.",
    clientSector: "Moda & Indumentaria Urbana",
    mockupType: "ecommerce-fashion",
    features: [
      "Gestión integral de productos",
      "Selector dinámico de tallas y variantes",
      "Control de inventario en tiempo real",
      "Detección y avisos de productos agotados",
      "Sistema administrativo centralizado",
      "Experiencia mobile-first ultra fluida",
      "Checkout optimizado y personalizado",
    ],
    tags: ["E-commerce", "Fashion", "Panel Admin", "Mobile-first", "Checkout"],
    highlights: [
      { label: "Catálogo", value: "Dinámico" },
      { label: "Inventario", value: "Tiempo Real" },
      { label: "Panel", value: "Administrativo" },
      { label: "Experiencia", value: "Responsive" },
    ],
  },
  {
    id: "licorhouse-cr",
    title: "LICORHOUSE CR",
    category: "E-commerce / Delivery",
    tagline: "Venta directa y gestión ágil de pedidos para modelo de entrega inmediata.",
    description:
      "Plataforma de venta y gestión de productos para un negocio de delivery, con catálogo, disponibilidad de inventario y contacto directo con clientes.",
    clientSector: "Comercio & Delivery",
    mockupType: "ecommerce-delivery",
    features: [
      "Catálogo dinámico con navegación rápida",
      "Gestión de disponibilidad e inventario",
      "Visualización de estados agotados al instante",
      "Integración de contacto directo para pedidos",
      "Panel de administración ágil de productos",
    ],
    tags: ["Delivery", "Catálogo Ágil", "Inventario", "Contacto Directo"],
    highlights: [
      { label: "Modelo", value: "Delivery" },
      { label: "Stock", value: "Disponibilidad Activa" },
      { label: "Contacto", value: "Directo" },
      { label: "Gestión", value: "Admin Rápido" },
    ],
  },
];
