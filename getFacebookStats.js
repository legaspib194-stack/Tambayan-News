/**
 * Pulls REAL follower/engagement numbers from the Graph API when credentials
 * are configured. If they're not configured, this returns null and the UI
 * simply omits the stat rather than showing a made-up number — never fake
 * social proof.
 *
 * Requires a Page Access Token with the pages_read_engagement permission.
 * Set FB_PAGE_ACCESS_TOKEN and NEXT_PUBLIC_FB_PAGE_ID in your environment.
 */
export async function getFacebookStats() {
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  const pageId = process.env.NEXT_PUBLIC_FB_PAGE_ID;

  if (!token || !pageId) return null;

  try {
    const res = await fetch(
      `https://graph.facebook.com/v20.0/${pageId}?fields=followers_count&access_token=${token}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data.followers_count !== "number") return null;
    return { followers: data.followers_count };
  } catch (err) {
    console.error("[fb-stats] fetch failed:", err.message);
    return null;
  }
}
