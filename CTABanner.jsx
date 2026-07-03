"use client";

import { trackLeadClick } from "./Analytics";

const FB_PAGE_URL = process.env.NEXT_PUBLIC_FB_PAGE_URL || "#";

export default function CTABanner({ followers }) {
  return (
    <section id="usap" className="bg-coral text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-14 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          May opinyon ka ba? I-share sa amin.
        </h2>
        <p className="max-w-xl text-white/90">
          Sumali sa Tambayan sa Facebook — komento sa mga balita, magtanong,
          o mag-chat direkta sa amin sa Messenger.
        </p>

        {typeof followers === "number" && (
          <p className="text-sm font-semibold text-white/80">
            {followers.toLocaleString()} katao na ang kasapi ng Tambayan
          </p>
        )}

        <a
          href={FB_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLeadClick("mid_page_cta")}
          className="rounded-full bg-ocean-deep px-8 py-4 font-semibold text-white shadow-lg transition-transform hover:scale-105"
        >
          Bisitahin ang Facebook Page
        </a>
      </div>
    </section>
  );
}
