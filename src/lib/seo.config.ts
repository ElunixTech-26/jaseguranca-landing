// Dados do site da J.A. Único arquivo de SEO que muda de projeto pra projeto.
import type { SiteConfig } from "./seo";
import { CIDADES } from "./cidades";

export const site: SiteConfig = {
  name: "J.A Segurança Eletrônica",
  titleSuffix: "J.A Segurança",
  url: "https://www.jasegurancars.com.br", // endereço oficial: sempre com www
  title: "Segurança Eletrônica em Canoas | J.A Segurança Eletrônica",
  description:
    "Câmeras, alarmes, cercas elétricas e portões eletrônicos em Canoas e região. Instalação profissional e acesso pelo celular. Peça seu orçamento.",
  locale: "pt_BR",
  ogImage: "/illustrative/leo-cartoon.png",
  ogImageSize: { width: 642, height: 805 },
  telephone: "+5551983490527",
  themeColor: "#ffffff",
  backgroundColor: "#ffffff",
  type: ["LocalBusiness", "HomeAndConstructionBusiness"],
  address: { street: "Av. Boqueirão, 3100 - Estância Velha", locality: "Canoas", region: "RS", country: "BR" },
  geo: { latitude: -29.9176, longitude: -51.1836 },
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  ],
  areaServed: CIDADES,
  sameAs: ["https://www.instagram.com/j.a.segurancars/"],
  priceRange: "$$",
  services: [
    { nome: "Instalação de câmeras de segurança", descricao: "CFTV com acesso pelo celular.", path: "/services/cameras" },
    { nome: "Alarmes e sensores", descricao: "Alarmes e sensores de barreira infravermelha.", path: "/services/alarmes_e_sensores" },
    { nome: "Cerca elétrica e concertina", descricao: "Instalação, manutenção e conserto.", path: "/services/cercas_eletronicas" },
    { nome: "Automação residencial e empresarial", descricao: "Iluminação, portões e aparelhos no celular ou por voz.", path: "/services/automacao" },
    { nome: "Portões eletrônicos", descricao: "Motores e portões de alta velocidade.", path: "/services/portoes_eletronicos" },
  ],
  googleVerification: "iL8GGNdY0-dc9ScKKmxaftJsOzKpaORLP1wbRZFuJEU",
};

// Imagens de compartilhamento das páginas de serviço (tamanho real: 1536x1024)
export const OG_CARD = (arquivo: string) => ({ url: `/illustrative/${arquivo}`, width: 1536, height: 1024 });
