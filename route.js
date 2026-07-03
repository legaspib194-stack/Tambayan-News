import { NextResponse } from "next/server";
import { getNews } from "@/lib/getNews";

// Re-fetch feeds at most once every 5 minutes; served from cache otherwise.
export const revalidate = 300;

export async function GET() {
  const data = await getNews({ limit: 40 });
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600"
    }
  });
}
