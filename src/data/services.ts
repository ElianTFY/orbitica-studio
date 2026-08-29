import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "desarrollo-web",
    title: "Desarrollo Web",
    category: "web",
    shortDesc:
      "Sitios web rápidos, modernos y diseñados para convertir visitantes en clientes.",
    fullDesc:
      "Desarrollamos interfaces web con arquitecturas modernas, carga instantánea y optimización continua para motores de búsqueda y conversión.",
    features: [
      "Landing pages de alta conversión",
      "Sitios web corporativos",
      "Catálogos interactivos",
      "Tiendas online (E-commerce)",
      "Paneles administrativos",
    ],
    icon: "Globe",
    badge: "Web & E-commerce",
  },
  {
    id: "automatizacion",
    title: "Automatización",
    category: "automation",
    shortDesc:
      "Automatizamos tareas repetitivas para que tu negocio pueda operar de forma más eficiente.",
    fullDesc:
      "Diseñamos flujos continuos que conectan tus herramientas de trabajo, eliminan errores manuales y multiplican la velocidad operativa.",
    features: [
      "Procesamiento automático de datos",
      "Notificaciones y alertas en tiempo real",
      "Integraciones directas entre sistemas",
      "Flujos de trabajo internos",
      "Bots operativos personalizados",
    ],
    icon: "Cpu",
    badge: "Eficiencia Operativa",
  },
  {
    id: "inteligencia-artificial",
    title: "Inteligencia Artificial",
    category: "ai",
    shortDesc:
      "Integramos herramientas de IA para mejorar atención al cliente, operaciones y productividad.",
    fullDesc:
      "Aprovechamos modelos de lenguaje y procesamiento inteligente para potenciar el análisis de información y la interacción con usuarios.",
    features: [
      "Asistentes inteligentes 24/7",
      "Bots contextuales para ventas y soporte",
      "Clasificación automática de información",
      "Automatización de flujos con IA",
      "Extracción y estructuración de documentos",
    ],
    icon: "Sparkles",
    badge: "IA Aplicada",
  },
  {
    id: "software-a-medida",
    title: "Software a Medida",
    category: "software",
    shortDesc:
      "Desarrollamos sistemas diseñados específicamente alrededor de las necesidades del negocio.",
    fullDesc:
      "Construimos plataformas robustas, escalables y seguras que se adaptan con precisión quirúrgica a las reglas de tu modelo de negocio.",
    features: [
      "Control de inventario en tiempo real",
      "Sistemas de ventas y facturación",
      "Gestión de clientes y CRM",
      "Plataformas administrativas",
      "Dashboards con analítica clave",
      "APIs e integraciones seguras",
    ],
    icon: "Layers",
    badge: "Sistemas & SaaS",
  },
];
