import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Montserrat } from 'next/font/google'

import "./globals.css";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Analytics from "@/components/analytics/analytics";
import WhatsappFlutuante from "@/components/whatsapp-flutuante/whatsapp-flutuante";
import JsonLd from "@/components/seo/JsonLd";
import { rootMetadata, localBusinessJsonLd } from "@/lib/seo";
import { site } from "@/lib/seo.config";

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

export const metadata: Metadata = rootMetadata(site);

export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}>
        <JsonLd data={localBusinessJsonLd(site)} />
        <Header/>
        {children}
        <Footer/>
        <WhatsappFlutuante/>
        <Analytics/>
      </body>
    </html>
  );
}
