/**
 * Feed configuration.
 *
 * We aggregate via Google News' regionalized RSS endpoint. It's a stable,
 * publicly documented format, it stays live even when individual publishers
 * change their own RSS paths, and — importantly for copyright — it only ever
 * gives us a headline, a short snippet, and a link back to the original
 * publisher. We never fetch or store full article bodies.
 *
 * If you want to pull directly from a specific outlet's own RSS feed instead
 * (e.g. Rappler, Inquirer, GMA News, Philstar, Straits Times, CNA), add it
 * below — just verify the feed URL still resolves first, since publishers
 * change these without notice.
 */

const REGION = { hl: "en-PH", gl: "PH", ceid: "PH:en" };

function googleNewsQuery(query) {
  const params = new URLSearchParams({ q: query, ...REGION });
  return `https://news.google.com/rss/search?${params.toString()}`;
}

function googleNewsTopic(topic) {
  // topic: one of WORLD, NATION, BUSINESS, TECHNOLOGY, ENTERTAINMENT, SPORTS
  const params = new URLSearchParams(REGION);
  return `https://news.google.com/rss/headlines/section/topic/${topic}?${params.toString()}`;
}

export const FEEDS = [
  {
    id: "ph-top",
    label: "Philippines",
    url: googleNewsTopic("NATION")
  },
  {
    id: "sea",
    label: "Southeast Asia",
    url: googleNewsQuery("Southeast Asia")
  },
  {
    id: "world",
    label: "World",
    url: googleNewsTopic("WORLD")
  },
  {
    id: "business",
    label: "Business",
    url: googleNewsTopic("BUSINESS")
  },
  {
    id: "technology",
    label: "Technology",
    url: googleNewsTopic("TECHNOLOGY")
  }
];

// Optional direct-publisher feeds. Commented out until verified — see note above.
// export const DIRECT_FEEDS = [
//   { id: "rappler", label: "Rappler", url: "https://www.rappler.com/feed/" },
//   { id: "inquirer", label: "Inquirer", url: "https://www.inquirer.net/fullfeed" },
// ];
