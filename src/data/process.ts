import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Conocemos la idea",
    description:
      "Conversamos contigo para comprender el modelo de tu negocio, los retos que enfrentas y los objetivos específicos que deseas alcanzar.",
    deliverables: [
      "Diagnóstico inicial",
      "Reunión de alineación",
      "Definición de expectativas",
    ],
  },
  {
    step: "02",
    title: "Definimos la solución",
    description:
      "Estructuramos la propuesta técnica, el alcance detallado, los requerimientos clave y el cronograma estimado de trabajo.",
    deliverables: [
      "Alcance del proyecto",
      "Arquitectura técnica",
      "Cronograma de entregas",
    ],
  },
  {
    step: "03",
    title: "Diseñamos la experiencia",
    description:
      "Creamos los flujos de navegación y los prototipos visuales de la interfaz, asegurando estética moderna, usabilidad y coherencia de marca.",
    deliverables: [
      "Diseño de interfaces (UI)",
      "Flujos de usuario (UX)",
      "Prototipo interactivo",
    ],
  },
  {
    step: "04",
    title: "Desarrollamos el proyecto",
    description:
      "Programamos con código limpio, modular y estándares de alto rendimiento, integrando bases de datos, APIs y lógica de negocio.",
    deliverables: [
      "Desarrollo frontend y backend",
      "Integraciones de servicios",
      "Revisiones continuas",
    ],
  },
  {
    step: "05",
    title: "Probamos y publicamos",
    description:
      "Realizamos pruebas exhaustivas de funcionamiento, velocidad y visualización responsive antes de desplegar el sitio en producción.",
    deliverables: [
      "Pruebas de calidad y seguridad",
      "Optimización de velocidad",
      "Lanzamiento oficial en vivo",
    ],
  },
  {
    step: "06",
    title: "Brindamos soporte",
    description:
      "Acompañamos a tu equipo con capacitación, monitoreo preventivo y actualizaciones para asegurar la continuidad operativa de tu solución.",
    deliverables: [
      "Capacitación de uso",
      "Documentación técnica",
      "Mantenimiento continuo",
    ],
  },
];
