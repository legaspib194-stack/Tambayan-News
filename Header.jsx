"use client";

import { trackLeadClick } from "./Analytics";

const FB_PAGE_URL = process.env.NEXT_PUBLIC_FB_PAGE_URL || "#";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ocean-deep text-sand">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <a href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold tracking-tight text-sand">
            Tambayan
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-mango">
            News
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="#trending" className="hover:text-mango transition-colors">
            Trending
          </a>
          <a href="#latest" className="hover:text-mango transition-colors">
            Latest
          </a>
          <a href="#usap" className="hover:text-mango transition-colors">
            Usapan
          </a>
        </nav>

        <a
          href={FB_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLeadClick("header_cta")}
          className="rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105 hover:bg-coral/90"
        >
          Sumali sa Tambayan
        </a>
      </div>
      <div className="jeepney-divider" />
    </header>
  );
}
