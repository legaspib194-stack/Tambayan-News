"use client";

import { trackLeadClick } from "./Analytics";

const FB_PAGE_URL = process.env.NEXT_PUBLIC_FB_PAGE_URL || "#";

export default function Hero({ storyCount, sourceCount }) {
  return (
    <section className="bg-ocean-deep text-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr] md:px-6 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-ocean-deep/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-mango ring-1 ring-mango/40">
            <span className="h-2 w-2 rounded-full bg-mango animate-pulse-dot" />
            Live mula sa {sourceCount} pinagkukunan ng balita
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">
            Balita, <span className="text-mango">sabay-sabay.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-sand/85">
            {storyCount} kuwentong kasalukuyang pinag-uusapan sa Pilipinas at
            Timog-Silangang Asya — sipon hanggang ekonomiya, updated
            paminsan-minsan araw-araw. Basahin, at pagsamahin sa usapan sa
            aming Facebook page.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={FB_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLeadClick("hero_primary_cta")}
              className="rounded-full bg-coral px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105"
            >
              I-chat kami sa Messenger
            </a>
            <a
              href="#latest"
              className="rounded-full border border-sand/40 px-6 py-3 font-semibold text-sand transition-colors hover:bg-sand/10"
            >
              Basahin ang balita
            </a>
          </div>
        </div>

        <div className="hidden rounded-2xl bg-ocean/40 p-6 ring-1 ring-sand/10 md:block">
          <p className="font-display text-lg font-semibold text-mango">
            Bakit Tambayan?
          </p>
          <ul className="mt-4 space-y-3 text-sm text-sand/85">
            <li>Diretso mula sa mga kilalang balita site — hindi kami gumagawa ng sariling artikulo.</li>
            <li>Bawat headline may link pabalik sa orihinal na publisher.</li>
            <li>May totoong tao sa kabilang dulo ng aming Messenger.</li>
          </ul>
        </div>
      </div>
      <div className="jeepney-divider" />
    </section>
  );
}
