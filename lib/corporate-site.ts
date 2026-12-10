// GIAコーポレートサイト（静的HTML・2026-12 納品版）を配信する入口。
// HTML本体は public/corporate/、画像・CSS・JSは public/assets/gia-corporate/。
// ここに書いた URL だけを静的HTMLに向け、それ以外（会員・申込・法務・API など）は Next.js のまま動かす。
// next.config.ts の rewrites と app/sitemap.ts がこの一覧を読む（1か所を変えれば両方変わる）。
export const CORPORATE_PAGES = [
  { path: "/", file: "/corporate/index.html" },
  { path: "/business", file: "/corporate/business/index.html" },
  { path: "/about", file: "/corporate/about/index.html" },
  { path: "/company", file: "/corporate/company/index.html" },
] as const;
