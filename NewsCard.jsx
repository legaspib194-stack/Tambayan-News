function timeAgo(isoDate) {
  if (!isoDate) return "";
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return "ngayon lang";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export default function NewsCard({ item, fbPageUrl }) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between text-xs text-ink/50">
        <span className="rounded-full bg-ocean/10 px-2 py-0.5 font-semibold text-ocean-deep">
          {item.category}
        </span>
        <time dateTime={item.publishedAt || undefined}>{timeAgo(item.publishedAt)}</time>
      </div>

      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ocean-deep"
        >
          {item.title}
        </a>
      </h3>

      {item.snippet && (
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink/70">{item.snippet}</p>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-3 text-xs">
        <span className="text-ink/40">{item.source}</span>
        <a
          href={fbPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-coral hover:underline"
        >
          Pag-usapan sa FB →
        </a>
      </div>
    </article>
  );
}
