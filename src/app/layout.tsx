import type { Metadata } from "next";
import { Inter, Poppins, Montserrat } from 'next/font/google'

import "./globals.css";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Analytics from "@/components/analytics/analytics";
import WhatsappFlutuante from "@/components/whatsapp-flutuante/whatsapp-flutuante";

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'], 
  variable: '--font-inter-next',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'], 
  variable: '--font-poppins-next',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'], 
  variable: '--font-montserrat-next',
})

export const metadata: Metadata = {
  title: "J.A Segurança Eletrônica",
  description: "J.A Segurança Eletrônica: Especialistas em CFTV, alarmes, cercas elétricas e automação residencial em Canoas. Proteja seu patrimônio com tecnologia de ponta e instalação profissional. Solicite um orçamento gratuito!",
  
  robots: {
    index: true,
    follow: true,
  },

    // ── Open Graph (WhatsApp, Facebook, LinkedIn)  
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.jasegurancars.com.br",
    siteName: "J.A Segurança Eletrônica",
    title: "J.A Segurança Eletrônica | J.A Segurança Eletrônica Canoas",
    description:
      "J.A Segurança Eletrônica: Especialistas em CFTV, alarmes, cercas elétricas e automação residencial em Canoas. Proteja seu patrimônio com tecnologia de ponta e instalação profissional. Solicite um orçamento gratuito!",
    images: [
      {
        url: "/illustrative/leo-cartoon.png",
        width: 1200,
        height: 630,
        alt: "J.A Segurança Eletrônica em Canoas",
      },
    ],
  },

  manifest: "/manifest.json",
  icons: {
    icon: ["/icon-96x96.png", "/favicon.ico"],
    apple: "/apple-icon.png"
  },
  verification: {
    google: 'iL8GGNdY0-dc9ScKKmxaftJsOzKpaORLP1wbRZFuJEU'
  }
};

const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  name: "J.A Segurança Eletrônica",
  description:
    "Empresa especializada em segurança eletrônica em Canoas e região metropolitana. Instalação de câmeras de segurança, alarmes, cercas elétricas e automação de portões para residências, empresas e condomínios.",
  url: "https://www.jasegurancars.com.br",  
  telephone: "+55-51-98349-0527",  
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Boqueirão, 3100 - Estância Velha",
    addressLocality: "Canoas",
    addressRegion: "RS",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Canoas" },
    { "@type": "City", name: "Esteio" },
    { "@type": "City", name: "Nova Santa Rita" },
    { "@type": "City", name: "Sapucaia do Sul" },
    { "@type": "City", name: "São Leopoldo" },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: -29.9176,
    longitude: -51.1836,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    }
  ],
  sameAs: [
    "https://www.instagram.com/j.a.segurancars/",
  ],
  priceRange: "$$",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}>
        <Header/>
        {children}
        <Footer/>
        <WhatsappFlutuante/>
        <Analytics/>
      </body>
    </html>
  );
}
