import { NextRequest } from "next/server";
import { fetchFromNewsAPI } from "@/src/lib/newsapi";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Revalidate search results every 10 minutes (600 seconds)
  return fetchFromNewsAPI("/everything", searchParams, 600);
}
