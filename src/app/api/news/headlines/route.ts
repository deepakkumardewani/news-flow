import { NextRequest } from "next/server";
import { fetchFromNewsAPI } from "@/src/lib/newsapi";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Revalidate top headlines every 5 minutes (300 seconds)
  return fetchFromNewsAPI("/top-headlines", searchParams, 300);
}
