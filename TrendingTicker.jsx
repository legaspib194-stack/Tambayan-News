export default function TrendingTicker({ items }) {
  if (!items?.length) return null;

  // Duplicate the list so the CSS marquee loop is seamless.
  const loopItems = [...items, ...items];

  return (
    <div id="trending" className="overflow-hidden border-y border-ocean/15 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 md:px-6">
        <span className="flex-shrink-0 rounded bg-coral px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Trending
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap py-1">
            {loopItems.map((item, i) => (
              <a
                key={`${item.id}-${i}`}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-ink/80 transition-colors hover:text-coral"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
