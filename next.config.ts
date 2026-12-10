import type { NextConfig } from "next";
import { CORPORATE_PAGES } from "./lib/corporate-site";

const nextConfig: NextConfig = {
  // コーポレートサイトの4ページは静的HTMLで配信する（lib/corporate-site.ts）。
  // beforeFiles にして、同じURLの Next.js のページ（旧TOP・旧about）より先に当てる。
  async rewrites() {
    return {
      beforeFiles: CORPORATE_PAGES.map(({ path, file }) => ({ source: path, destination: file })),
      afterFiles: [],
      fallback: [],
    };
  },
  // HTMLの置き場（/corporate/...）を直接開かれたら、正しいURLへ送る（同じ中身が2つのURLに出ないように）
  async redirects() {
    return CORPORATE_PAGES.flatMap(({ path, file }) => [
      { source: file, destination: path, permanent: true },
      { source: file.replace(/\/index\.html$/, ""), destination: path, permanent: true },
    ]);
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
