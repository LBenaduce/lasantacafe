import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All demo assets are bundled locally. Serving them directly also keeps
    // localhost independent from the Cloudflare Images binding.
    unoptimized: true,
  },
  typescript: {
    // The default project config also covers the Cloudflare worker and D1
    // examples. Vercel's Next.js build should type-check only the Next app.
    tsconfigPath: "tsconfig.next.json",
  },
};

export default nextConfig;
