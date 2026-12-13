"use client";

import { useEffect, useRef, useState } from "react";
import "../public/assets/gia-corporate/lower/fonts.css";
import "../public/assets/gia-corporate/shared/cta.css";

const navigation = [
  { href: "/business", label: "事業紹介" },
  { href: "/about#founder", label: "代表について" },
  { href: "/company", label: "会社概要" },
];

export function CorporateHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        close();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("click", handleOutsideClick);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("click", handleOutsideClick);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-[#e4e9df] bg-[#fffefb] text-[#252b28] [font-family:GIA,sans-serif]">
      <div className="site-header relative mx-auto flex h-[78px] max-w-[1440px] items-center gap-3 px-6 max-[359px]:gap-2 max-[359px]:px-[18px] min-[600px]:px-12 lg:h-28 lg:gap-5 min-[1280px]:gap-[30px] min-[1280px]:px-[94px]">
        {/* The corporate destinations are served as static HTML by rewrites. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" aria-label="GIA トップ" className="text-[34px] font-black leading-none tracking-[-0.075em] [font-family:Arial,sans-serif] max-[359px]:text-[32px] lg:text-[37px]">
          GIA
        </a>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-nav"
          className="order-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#bdc9bf] lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="size-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? "M6 6L18 18M18 6L6 18" : "M4 7H20M4 12H20M4 17H20"} />
          </svg>
        </button>

        <nav
          id="mobile-site-nav"
          aria-label="サイト内ナビゲーション"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-6 top-[72px] flex-col divide-y divide-[#e4e9df] rounded-3xl border border-[#d3ddd0] bg-[#fffefb] px-[22px] py-3.5 text-base font-semibold shadow-[0_12px_32px_#25392f14] max-[359px]:inset-x-[18px] min-[600px]:inset-x-12 lg:static lg:flex lg:flex-row lg:gap-[18px] lg:divide-none lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-sm lg:tracking-[0.025em] lg:shadow-none min-[1280px]:gap-[26px] min-[1280px]:text-[15px]`}
        >
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} className="block py-4 leading-[1.7] lg:py-0">
              {label}
            </a>
          ))}
        </nav>

        <a
          className="gia-cta gia-cta--cv gia-cta--compact ml-auto whitespace-nowrap lg:ml-[3px]"
          href="https://page.line.me/131liqrt"
        >
          <span className="cta-label">LINEで相談</span>
          <svg className="cta-arrow" viewBox="0 0 24 24" aria-hidden="true">
            <use href="/assets/gia-corporate/top/artwork/illustrations.svg#arrow-right" />
          </svg>
        </a>
      </div>
    </header>
  );
}
