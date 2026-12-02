import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return ["/science", "/methodology", "/human-cost"].map((source) => ({
      source,
      destination: "/evidence",
      permanent: true,
    }));
  },
};
export default config;
