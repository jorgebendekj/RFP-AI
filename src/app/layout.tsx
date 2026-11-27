import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const siteUrl = "https://www.sicoesmonitor.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SICOES Bolivia hoy: convocatorias vigentes y alertas gratis",
    template: "%s | SICOES Monitor",
  },
  description:
    "Convocatorias SICOES vigentes por departamento y rubro, y guías de RUPE, SIGEP y ANPE. Recibe un resumen diario con IA a las 9am. Gratis.",
  keywords: [
    "SICOES",
    "SICOES Bolivia",
    "SICOES licitaciones",
    "SICOES monitor",
    "SICOES convocatorias",
    "SICOES alertas",
    "sicoes.gob.bo",
    "licitaciones Bolivia",
    "licitaciones públicas Bolivia",
    "contrataciones estatales Bolivia",
    "contrataciones públicas Bolivia",
    "sistema de contrataciones Bolivia",
    "convocatorias Bolivia 2025",
    "convocatorias Bolivia 2026",
    "licitaciones IA Bolivia",
    "alertas licitaciones SICOES",
    "monitor SICOES Bolivia",
    "licitaciones construcción Bolivia",
    "licitaciones tecnología Bolivia",
    "licitaciones servicios Bolivia",
    "licitaciones mantenimiento Bolivia",
    "licitaciones salud Bolivia",
    "licitaciones consultoría Bolivia",
    "portal licitaciones Bolivia",
    "buscar licitaciones Bolivia",
  ],
  authors: [{ name: "Ribentek", url: "https://ribentek.com" }],
  creator: "Ribentek",
  publisher: "Ribentek",
  category: "business",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  alternates: {
    canonical: siteUrl,
    types: { "application/rss+xml": `${siteUrl}/blog/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: siteUrl,
    siteName: "SICOES Monitor",
    title: "SICOES Monitor · Licitaciones Bolivia con IA",
    description:
      "Monitoreá automáticamente las licitaciones del portal SICOES con Inteligencia Artificial. Recibí cada mañana las oportunidades más relevantes para tu empresa en Bolivia.",
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: "SICOES Monitor — Licitaciones Bolivia con IA",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SICOES Monitor · Licitaciones Bolivia con IA",
    description:
      "Monitoreá las licitaciones de SICOES automáticamente con IA. Alertas diarias para empresas bolivianas.",
    images: [`${siteUrl}/og.png`],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SICOES Monitor",
  description:
    "Sistema de monitoreo automático de licitaciones del portal SICOES (sicoes.gob.bo) con análisis de Inteligencia Artificial para empresas bolivianas. Envía alertas diarias personalizadas por email a las 9am hora Bolivia.",
  url: siteUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BOB", availability: "https://schema.org/InStock" },
  creator: { "@type": "Organization", name: "Ribentek", url: "https://ribentek.com" },
  keywords: "SICOES, licitaciones Bolivia, contrataciones estatales, sicoes.gob.bo, licitaciones públicas Bolivia",
  inLanguage: "es-BO",
  availableLanguage: "Spanish",
  areaServed: { "@type": "Country", name: "Bolivia" },
  featureList: [
    "Escaneo diario del portal SICOES",
    "Análisis con Inteligencia Artificial Claude",
    "Alertas por email a las 9am hora Bolivia",
    "Score de relevancia por empresa",
    "Filtros por rubro y palabras clave",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SICOES Monitor",
  url: siteUrl,
  description: "Monitor automático de licitaciones y convocatorias del portal SICOES Bolivia con Inteligencia Artificial.",
  inLanguage: "es-BO",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/licitaciones?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ribentek",
  url: "https://ribentek.com",
  email: "jbendek@ribentek.com",
  brand: { "@type": "Brand", name: "SICOES Monitor", url: siteUrl },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "jbendek@ribentek.com",
    areaServed: "BO",
    availableLanguage: "Spanish",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className={ibmPlexMono.variable}>{children}</body>
    </html>
  );
}
