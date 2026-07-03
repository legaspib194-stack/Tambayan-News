import NewsCard from "./NewsCard";

const FB_PAGE_URL = process.env.NEXT_PUBLIC_FB_PAGE_URL || "#";

export default function NewsGrid({ items }) {
  if (!items?.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-ink/60 md:px-6">
        <p className="font-display text-xl">Wala munang balita na-fetch.</p>
        <p className="mt-2 text-sm">
          Check the server logs — a feed source may be unreachable right now.
        </p>
      </div>
    );
  }

  return (
    <section id="latest" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h2 className="mb-6 font-display text-2xl font-bold text-ink md:text-3xl">
        Pinakabago
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} fbPageUrl={FB_PAGE_URL} />
        ))}
      </div>
    </section>
  );
}
