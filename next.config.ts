import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* Static Export for Cyberfolks hosting (Spec §14) */
  output: 'export',
  trailingSlash: true,

  /* Images — unoptimized for static export */
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
