import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Entendemos el problema",
    description:
      "Analizamos en profundidad la operación real de tu negocio, los cuellos de botella actuales y los objetivos clave antes de escribir una sola línea de código.",
    deliverables: [
      "Diagnóstico técnico y operativo",
      "Definición de requerimientos clave",
      "Alcance y hoja de ruta",
    ],
  },
  {
    step: "02",
    title: "Diseñamos la solución",
    description:
      "Estructuramos la arquitectura de información, flujos de interacción y prototipos visuales orientados a resolver los retos específicos identificados.",
    deliverables: [
      "Arquitectura de software",
      "Diseño de interfaz y experiencia (UI/UX)",
      "Plan de integración de datos",
    ],
  },
  {
    step: "03",
    title: "Construimos",
    description:
      "Desarrollamos con código limpio, tipado estricto y estándares modernos de seguridad, aplicando pruebas continuas en cada iteración.",
    deliverables: [
      "Desarrollo frontend y backend modular",
      "Integraciones con APIs y automatizaciones",
      "Pruebas funcionales y de seguridad",
    ],
  },
  {
    step: "04",
    title: "Lanzamos y mejoramos",
    description:
      "Desplegamos en entornos de alta disponibilidad, monitoreamos el comportamiento en tiempo real y optimizamos continuamente según la retroalimentación.",
    deliverables: [
      "Puesta en marcha en producción",
      "Capacitación y documentación",
      "Soporte y evolución continua",
    ],
  },
];
