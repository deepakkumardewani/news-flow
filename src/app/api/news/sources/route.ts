import { NextRequest } from "next/server";
import { fetchFromNewsAPI } from "@/src/lib/newsapi";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Revalidate sources list every 1 hour (3600 seconds)
  return fetchFromNewsAPI("/top-headlines/sources", searchParams, 3600);
}
