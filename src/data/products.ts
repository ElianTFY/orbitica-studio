import { ProductItem } from "@/types";

export const proprietaryProducts: ProductItem[] = [
  {
    id: "orbitica-pos",
    name: "Orbítica POS",
    slug: "pos",
    badge: "EN DESARROLLO",
    category: "Punto de Venta & Gestión Empresarial",
    tagline:
      "Plataforma integral de punto de venta y gestión diseñada para negocios en Costa Rica.",
    description:
      "Una plataforma de punto de venta y gestión empresarial diseñada para negocios en Costa Rica.",
    objective:
      "Centralizar ventas, inventario, clientes, reportes y facturación electrónica en una sola plataforma.",
    targetMarket: "Comercios, tiendas y empresas de servicios en Costa Rica",
    developmentNotice:
      "Actualmente en fase de desarrollo e integración técnica. No está actualmente certificado por Hacienda; la integración con los servicios tributarios está contemplada en su hoja de ruta oficial.",
    plannedFeatures: [
      "Punto de venta (POS) ágil e intuitivo",
      "Control de inventario sincronizado",
      "Gestión integral de clientes",
      "Reportes analíticos de rendimiento",
      "Gestión multiempresa y multisucursal",
      "Módulo de facturación electrónica",
      "Integración planificada con Hacienda de Costa Rica",
      "Gestión de roles y usuarios del sistema",
      "Panel administrativo centralizado",
    ],
  },
  {
    id: "orbitica-loyalty",
    name: "Orbítica Loyalty",
    slug: "loyalty",
    badge: "EN DESARROLLO",
    category: "Fidelización Digital & Retención",
    tagline:
      "Plataforma de fidelización digital para convertir clientes ocasionales en recurrentes.",
    description:
      "Una plataforma de fidelización digital para ayudar a los negocios a convertir clientes ocasionales en clientes frecuentes.",
    objective:
      "Permitir a los negocios crear y gestionar programas de fidelización digitales personalizados de forma simple y medible.",
    targetMarket: "Restaurantes, cafeterías, retail y marcas de servicios recurrentes",
    developmentNotice:
      "Actualmente en fase de arquitectura y desarrollo de interfaces. Las integraciones con billeteras digitales se encuentran en fase de prototipado.",
    plannedFeatures: [
      "Registro ágil de clientes",
      "Tarjetas digitales de fidelidad",
      "Sistema dinámico de puntos",
      "Sistema de sellos digitales",
      "Catálogo de recompensas y canjes",
      "Validación por código QR",
      "Lectura por tecnología NFC",
      "Panel de control para negocios",
      "Gestión y permisos de empleados",
      "Historial completo de visitas",
      "Estadísticas de retención y métricas",
      "Integración futura con Apple Wallet",
      "Integración futura con Google Wallet",
    ],
  },
];
