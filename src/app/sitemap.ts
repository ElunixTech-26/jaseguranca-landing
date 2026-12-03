import { sitemapFrom } from "@/lib/seo";
import { site } from "@/lib/seo.config";

// URLs mantidas como estão (o Google Ads aponta pra elas)
export default function sitemap() {
  return sitemapFrom(site, [
    { path: "/", priority: 1.0, changeFrequency: "monthly" },
    { path: "/services/cameras", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/alarmes_e_sensores", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/cercas_eletronicas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/automacao", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/portoes_eletronicos", priority: 0.8, changeFrequency: "monthly" },
  ]);
}
