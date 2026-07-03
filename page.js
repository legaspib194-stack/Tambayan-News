import { getNews } from "@/lib/getNews";
import { getFacebookStats } from "@/lib/getFacebookStats";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrendingTicker from "@/components/TrendingTicker";
import NewsGrid from "@/components/NewsGrid";
import CTABanner from "@/components/CTABanner";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

// Matches the API route's cadence: re-fetch feeds at most every 5 minutes.
export const revalidate = 300;

export default async function HomePage() {
  const [{ items, totalSources }, fbStats] = await Promise.all([
    getNews({ limit: 30 }),
    getFacebookStats()
  ]);

  const tickerItems = items.slice(0, 10);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.slice(0, 15).map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: item.link,
      name: item.title
    }))
  };

  return (
    <main className="min-h-screen bg-sand">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <Header />
      <Hero storyCount={items.length} sourceCount={totalSources} />
      <TrendingTicker items={tickerItems} />
      <NewsGrid items={items} />
      <CTABanner followers={fbStats?.followers} />
      <Newsletter />
      <Footer />
    </main>
  );
}
