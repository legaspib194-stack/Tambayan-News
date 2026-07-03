const FB_PAGE_URL = process.env.NEXT_PUBLIC_FB_PAGE_URL || "#";

export default function Footer() {
  return (
    <footer className="bg-ocean-deep text-sand/70">
      <div className="jeepney-divider" />
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-lg font-semibold text-sand">
            Tambayan News
          </p>
          <a
            href={FB_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-mango hover:underline"
          >
            facebook.com/TambayanNews
          </a>
        </div>
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-sand/50">
          Tambayan News is an aggregator: headlines, short excerpts, and links
          are pulled from third-party publishers via their public feeds. Full
          articles live on the original publisher's site — click through to
          read and to support their journalism directly. Trademarks and
          article content belong to their respective owners.
        </p>
      </div>
    </footer>
  );
}
