import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Admins can paste any poster URL, so we allow any https host here.
    // For a production site, swap this for a specific allow-list of
    // domains you trust (e.g. your Supabase Storage / TMDB image CDN).
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
