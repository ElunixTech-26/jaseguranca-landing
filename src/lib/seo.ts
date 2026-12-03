// Motor de SEO da Elunix: igual em todo site, nunca muda por cliente.
// Os dados do site ficam em seo.config.ts.
import type { Metadata, MetadataRoute } from "next";

export type Servico = { nome: string; descricao: string; path?: string };

export type SiteConfig = {
  name: string;
  url: string; // sem barra no final
  title: string; // title da home (absoluto)
  titleSuffix?: string; // o que vai depois do "|" nas outras páginas (padrão: name)
  description: string;
  locale: string;
  ogImage: string; // em /public, ideal 1200x630
  ogImageSize?: { width: number; height: number }; // quando a imagem não é 1200x630
  telephone: string; // E.164
  themeColor: string;
  backgroundColor: string;
  type: string | string[];
  address: { locality: string; region: string; country: string; street?: string; postalCode?: string };
  geo?: { latitude: number; longitude: number };
  openingHours?: { days: string[]; opens: string; closes: string }[];
  areaServed: string[];
  sameAs: string[];
  priceRange?: string;
  services: Servico[];
  googleVerification?: string;
  extra?: Record<string, unknown>;
};

export type OgImage = { url: string; width: number; height: number };

// Declara o tamanho real da imagem. Tamanho errado no og:image confunde as prévias.
const ogImage = (site: SiteConfig, image?: OgImage) =>
  image
    ? { ...image, alt: site.title }
    : { url: site.ogImage, ...(site.ogImageSize ?? { width: 1200, height: 630 }), alt: site.title };

// Layout: base de tudo. Sem canonical aqui, senão toda página herda o da home.
export function rootMetadata(site: SiteConfig): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s | ${site.titleSuffix ?? site.name}` },
    description: site.description,
    applicationName: site.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: site.url,
      title: site.title,
      description: site.description,
      images: [ogImage(site)],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
      images: [site.ogImage],
    },
    verification: site.googleVerification ? { google: site.googleVerification } : undefined,
  };
}

// Página: canonical próprio e Open Graph COMPLETO (o da página substitui o do layout inteiro).
export function pageMetadata(
  site: SiteConfig,
  opts: { title?: string; description: string; path: string; image?: OgImage }
): Metadata {
  const fullTitle = opts.title ? `${opts.title} | ${site.titleSuffix ?? site.name}` : site.title;
  return {
    title: opts.title ?? { absolute: site.title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: opts.path,
      title: fullTitle,
      description: opts.description,
      images: [ogImage(site, opts.image)],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [opts.image?.url ?? site.ogImage],
    },
  };
}

export function localBusinessJsonLd(site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": site.type,
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: `${site.url}${site.ogImage}`,
    description: site.description,
    telephone: site.telephone,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
      ...(site.address.street && { streetAddress: site.address.street }),
      ...(site.address.postalCode && { postalCode: site.address.postalCode }),
    },
    ...(site.geo && {
      geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    }),
    ...(site.openingHours && {
      openingHoursSpecification: site.openingHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    sameAs: site.sameAs,
    ...(site.priceRange && { priceRange: site.priceRange }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.nome,
          description: s.descricao,
          ...(s.path && { url: `${site.url}${s.path}` }),
        },
      })),
    },
    ...site.extra,
  };
}

export function sitemapFrom(
  site: SiteConfig,
  rotas: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[]
): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return rotas.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

export function robotsFrom(site: SiteConfig): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

export function manifestFrom(site: SiteConfig): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.titleSuffix ?? site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
