import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Endereço oficial é com www. Sem isso o Google via duas cópias de cada página.
      // 301 mantém a query string (gclid, utm) dos anúncios.
      {
        source: "/:path*",
        has: [{ type: "host", value: "jasegurancars.com.br" }],
        destination: "https://www.jasegurancars.com.br/:path*",
        permanent: true,
      },
      {
        source: "/services/interfones",
        destination: "/#services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
