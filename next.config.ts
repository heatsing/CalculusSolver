import type { NextConfig } from "next";

const scriptSource = process.env.NODE_ENV === "development"
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cloud.umami.is"
  : "script-src 'self' 'unsafe-inline' https://cloud.umami.is";

const adsEnabled = /^ca-pub-\d{16}$/.test(process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() ?? "");
const adSources = adsEnabled
  ? " https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://www.google.com"
  : "";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/calculus-solver",
        destination: "/",
        permanent: true
      }
    ];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        { key: "Content-Security-Policy", value: `default-src 'self'; ${scriptSource}${adSources}; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:${adSources}; font-src 'self' data:; connect-src 'self' https://cloud.umami.is https://api-gateway.umami.is https://gateway.umami.is${adSources}; worker-src 'self' blob:; object-src 'none'; frame-src ${adSources.trim() || "'none'"}; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'` }
      ]
    }];
  }
};

export default nextConfig;
