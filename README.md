# Tambayan News

A Philippines/Southeast Asia–focused trending news aggregator built to drive
readers into a Facebook community and Messenger conversations. Built with
Next.js 14 (App Router).

## What's in here

- **Aggregation** (`lib/getNews.js`, `lib/feeds.js`) — pulls headline +
  snippet + link from Google News' regionalized RSS feeds (Philippines,
  Southeast Asia, World, Business, Technology) every 5 minutes. It never
  fetches or stores full article text — every card links out to the original
  publisher. This matters both legally (copyright) and practically (Google
  penalizes sites that scrape full content instead of linking out).
- **CTAs** — header button, hero button, mid-page banner, and per-card
  "Pag-usapan sa FB" links all point at your Facebook Page URL and fire a
  `generate_lead` analytics event on click.
- **Messenger widget** (`components/MessengerChat.jsx`) — the real, official
  Meta Customer Chat plugin, not a fake chat bubble.
- **Newsletter** (`components/Newsletter.jsx`) — posts to a real Mailchimp
  embedded-form endpoint. Renders nothing if unconfigured.
- **SEO** — Next.js metadata API, Open Graph tags, `WebSite` + `ItemList`
  JSON-LD structured data, dynamic `sitemap.xml` and `robots.txt`.
- **Analytics** — GA4 + Meta Pixel, loaded only if you supply IDs.

## A deliberate choice: no fake numbers

You'll notice there's no "1,204 people are talking about this!" counter with
a made-up number, and no invented testimonials. The one social-proof element
on the page — the follower count in the CTA banner — only renders if you
connect a real Facebook Page Access Token (see below); otherwise that line is
simply omitted. Fabricated engagement stats are easy to add but they're
deceptive to visitors and are the kind of thing that gets a Page reported —
swap this in once you have real numbers to show, or leave it off.

## Setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Your production domain, no trailing slash |
| `NEXT_PUBLIC_FB_PAGE_URL` | yes | Already set to your Page link |
| `NEXT_PUBLIC_FB_PAGE_ID` | for Messenger widget | Numeric Page ID |
| `FB_PAGE_ACCESS_TOKEN` | optional | Only to show a real follower count |
| `NEXT_PUBLIC_GA_ID` | optional | GA4 Measurement ID |
| `NEXT_PUBLIC_FB_PIXEL_ID` | optional | Meta Pixel ID |
| `NEXT_PUBLIC_MAILCHIMP_ACTION_URL` | optional | Enables the newsletter block |

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Enabling the Messenger chat widget

1. In Meta Business Suite / developers.facebook.com, open your app (or
   create one) and add the **Messenger** product.
2. Under the Page's Messenger settings, find **Advanced Messaging** →
   **Customer Chat Plugin**, and add your production domain (and
   `localhost` while testing) to **Whitelisted Domains**.
3. Set `NEXT_PUBLIC_FB_PAGE_ID` in your env.

Without a whitelisted domain, Meta's SDK silently refuses to render the
widget — if it's not showing up, this is almost always why.

## Enabling the newsletter

1. In Mailchimp: **Audience → Signup forms → Embedded forms**.
2. Copy the `<form action="...">` URL (it looks like
   `https://yourname.usX.list-manage.com/subscribe/post?u=...&id=...`).
3. Set `NEXT_PUBLIC_MAILCHIMP_ACTION_URL` to that value.

## Deployment

This is a standard Next.js app — deploys cleanly to Vercel:

```bash
npm i -g vercel
vercel
```

Add the same environment variables in your Vercel project settings. The
`revalidate = 300` on the homepage and API route means feeds refresh at most
every 5 minutes without needing a separate cron job — Vercel's ISR handles
it automatically on incoming traffic. If your traffic is low enough that
pages might sit un-visited for hours, add a Vercel Cron Job hitting
`/api/news` every few minutes to keep the cache warm.

## Adding or changing news sources

Edit `lib/feeds.js`. The Google News RSS pattern is:

```
https://news.google.com/rss/search?q=<query>&hl=en-PH&gl=PH&ceid=PH:en
https://news.google.com/rss/headlines/section/topic/<TOPIC>?hl=en-PH&gl=PH&ceid=PH:en
```

where `<TOPIC>` is one of `WORLD`, `NATION`, `BUSINESS`, `TECHNOLOGY`,
`ENTERTAINMENT`, `SPORTS`. You can also point directly at a specific
publisher's own RSS feed (Rappler, Inquirer, GMA News, etc.) — just verify
the URL resolves first, since publishers change these without notice, and
keep pulling only headline/snippet/link, never full article bodies.

## Compliance notes

- This site is an aggregator, not a publisher of the linked stories —
  the footer says so explicitly, and every card links out.
- Respect each source's terms of service and `robots.txt` if you add direct
  publisher feeds.
- Messenger automation (auto-replies, "get updates" flows) must follow
  [Meta's Messenger Platform policies](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview) —
  in particular around the 24-hour messaging window and promotional content.
