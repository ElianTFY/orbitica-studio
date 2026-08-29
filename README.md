# ORBÍTICA STUDIO — Sitio Web Oficial

> **Tecnología que impulsa negocios.**  
> Sitio web oficial y plataforma de presentación institucional, portafolio y catálogo de productos SaaS en desarrollo para **Orbítica Studio** (Costa Rica).

---

## 🚀 Tecnologías Utilizadas

- **Framework**: Next.js 14+ (App Router con React Server Components y Client Components)
- **Lenguaje**: TypeScript (Tipado estricto)
- **Estilos**: Tailwind CSS con variables de diseño personalizadas del brand kit oficial
- **Animaciones & Microinteracciones**: Framer Motion & Canvas Confetti
- **Iconografía**: Lucide React + Componentes vectoriales SVG nativos para marcas
- **SEO & Metadatos**: OpenGraph, Twitter Cards, Sitemap dinámico (`/sitemap.xml`), Robots dinámico (`/robots.txt`) y JSON-LD Schema (`Organization`, `WebSite`)

---

## 🎨 Identidad Visual & Brand Kit

- **Fondo Primario (`Black`)**: `#0A0A0A`
- **Superficie de Tarjetas (`Charcoal`)**: `#1A1B1F`
- **Subtítulos y Bordes (`Silver`)**: `#CFCFD4`
- **Tipografía de Alto Contraste (`Light Gray`)**: `#E5E6EA`
- **Acento Tecnológico (`Accent Blue`)**: `#0EA5FF` (con glow en estados interactivos)
- **Tipografía Principal**: `Space Grotesk` & `Inter`

---

## 📁 Estructura del Proyecto

```
orbitica-studio/
├── public/
│   ├── icon.svg                      # Isotipo oficial vectorial (O + órbita + nodo estelar)
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts      # Endpoint POST para solicitudes de contacto y cotización
│   │   │   └── early-access/route.ts # Endpoint POST para registro en waitlist beta
│   │   ├── globals.css               # Tema oscuro, clases de cristal (glass), animación orbital
│   │   ├── layout.tsx                # Layout raíz con fuentes, SEO global y Schema JSON-LD
│   │   ├── page.tsx                  # Landing page integral estructurada
│   │   ├── robots.ts                 # Generador dinámico robots.txt
│   │   └── sitemap.ts                # Generador dinámico sitemap.xml
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.tsx             # Badge para "EN DESARROLLO", estados y categorías
│   │   │   ├── Button.tsx            # Botón reutilizable (primary, secondary, glow, outline)
│   │   │   ├── LegalModal.tsx        # Modal para Política de Privacidad y Términos
│   │   │   ├── Logo.tsx              # Logo oficial vectorial con variante isotipo y full
│   │   │   ├── SectionTitle.tsx      # Títulos con pill, heading y subtítulo
│   │   │   └── Toast.tsx             # Notificaciones flotantes al enviar formularios
│   │   └── sections/
│   │       ├── Navbar.tsx            # Header fijo con backdrop-blur, section spy y menú móvil
│   │       ├── Hero.tsx              # Hero de alto impacto con sistema orbital dinámico
│   │       ├── Services.tsx          # 4 servicios principales (Web, Auto, IA, Software)
│   │       ├── Projects.tsx          # Portafolio (White Grail & Licorhouse CR + UI mockups)
│   │       ├── Products.tsx          # Productos propios (Orbítica POS & Orbítica Loyalty)
│   │       ├── EarlyAccess.tsx       # Formulario para registro de acceso anticipado
│   │       ├── WhyUs.tsx             # 6 pilares de arquitectura y valor
│   │       ├── Process.tsx           # Flujo de 4 pasos (Entendemos, Diseñamos, Construimos, Lanzamos)
│   │       ├── About.tsx             # Identidad, visión y transparencia
│   │       ├── Contact.tsx           # Formulario de cotización + WhatsApp + Email directos
│   │       └── Footer.tsx            # Footer corporativo, productos, redes y copyright 2026
│   ├── config/
│   │   └── site.ts                   # Configuración centralizada de datos y variables de contacto
│   ├── data/
│   │   ├── services.ts               # Información estructurada de servicios
│   │   ├── projects.ts               # Información estructurada de proyectos
│   │   ├── products.ts               # Información estructurada de POS y Loyalty
│   │   ├── why-us.ts                 # 6 pilares
│   │   └── process.ts                # Metodología de 4 fases
│   ├── lib/
│   │   └── utils.ts                  # Helper cn (clsx + tailwind-merge)
│   └── types/
│       └── index.ts                  # Tipos TypeScript compartidos
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## ⚙️ Variables que debes configurar antes de producción

Edita el archivo `src/config/site.ts` para ingresar tus datos operativos reales:

```typescript
// src/config/site.ts
export const siteConfig = {
  contact: {
    email: "contacto@orbiticastudio.com", // Tu correo real
    phoneDisplay: "+506 0000-0000",        // Número visible
    phoneRaw: "50600000000",               // Número numérico para enlaces tel:
    whatsapp: {
      number: "50600000000",              // Número de WhatsApp con código de país (506 para CR)
    }
  },
  links: {
    instagram: "https://instagram.com/orbiticastudio",
    linkedin: "https://linkedin.com/company/orbitica-studio",
    github: "https://github.com/orbitica-studio",
  }
};
```

---

## 🔌 Conexión de Backend para Producción

Los endpoints ya están estructurados y listos en:
- `src/app/api/contact/route.ts`
- `src/app/api/early-access/route.ts`

Puedes conectar fácilmente:
1. **Resend / SendGrid** para recibir alertas inmediatas en tu bandeja de entrada al recibir un lead.
2. **Supabase / Firebase / Postgres** para almacenar los contactos en una base de datos segura.
3. **Slack / Discord Webhook** para enterarte en tiempo real en tu canal de equipo.

---

## 🛠️ Instrucciones para Ejecutar y Publicar

### 1. Ejecutar localmente en desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 2. Construir para producción
```bash
npm run build
```

### 3. Iniciar el servidor optimizado de producción
```bash
npm run start
```

### 4. Despliegue en Vercel (Recomendado)
1. Sube este repositorio a GitHub.
2. Conéctalo en [Vercel](https://vercel.com).
3. Vercel detectará automáticamente Next.js y desplegará en la red global Edge con HTTPS y rendimiento de nivel mundial.
