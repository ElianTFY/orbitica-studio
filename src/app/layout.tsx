import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/common/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Orbítica Studio | Desarrollo Web, Automatización y Software",
    template: "%s | Orbítica Studio",
  },
  description:
    "Orbítica Studio diseña páginas web, tiendas en línea, sistemas empresariales, sistemas POS y programas de fidelización en Costa Rica.",
  keywords: [
    "Desarrollo Web Costa Rica",
    "Páginas Web Profesionales",
    "Tiendas en Línea Costa Rica",
    "Sistemas Empresariales Costa Rica",
    "Sistemas POS Costa Rica",
    "Facturación y Punto de Venta",
    "Programas de Fidelización",
    "Automatización de Procesos",
    "Software a Medida Costa Rica",
    "Orbítica Studio",
    "Orbítica POS",
    "Orbítica Loyalty",
  ],
  authors: [{ name: "Orbítica Studio" }],
  creator: "Orbítica Studio",
  publisher: "Orbítica Studio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: siteConfig.url,
    title: "Orbítica Studio | Desarrollo Web, Automatización y Software",
    description:
      "Diseñamos páginas web, tiendas en línea y sistemas personalizados que convierten ideas en soluciones digitales profesionales.",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Orbítica Studio - Tecnología que impulsa tu negocio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbítica Studio | Desarrollo Web, Automatización y Software",
    description:
      "Diseñamos páginas web, tiendas en línea y sistemas personalizados que convierten ideas en soluciones digitales profesionales.",
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: "https://orbiticastudio.com",
  },
  verification: {
    google: "Phkk95ObIAypNQuiQAnRNBdeg0Hg4gGvBiUJIYzSMLE",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: "Orbítica Studio",
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/icon.svg`,
          width: 512,
          height: 512,
        },
        description: siteConfig.extendedDescription,
        foundingDate: "2026",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: "San José",
          addressRegion: "San José",
          addressCountry: "CR",
        },
        sameAs: [
          siteConfig.links.instagram,
          siteConfig.links.linkedin,
          siteConfig.links.github,
        ],
        knowsAbout: [
          "Web Development",
          "Process Automation",
          "Custom Software Development",
          "POS Systems",
          "Customer Loyalty Platforms",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "Orbítica Studio",
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        inLanguage: "es-CR",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: "Orbítica Studio",
        url: siteConfig.url,
        image: `${siteConfig.url}/icon.svg`,
        telephone: "+50684980235",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "San José",
          addressCountry: "CR",
        },
        areaServed: {
          "@type": "Country",
          name: "Costa Rica",
        },
      },
    ],
  };

  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('orbitica_theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased selection:bg-[#0EA5FF]/20 selection:text-white transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
