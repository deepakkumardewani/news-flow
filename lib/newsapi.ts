import { NextResponse } from 'next/server';

const BASE_URL = 'https://newsapi.org/v2';

export async function fetchFromNewsAPI(
  endpoint: string,
  searchParams: URLSearchParams,
  revalidate: number = 300
) {
  const apiKey = process.env.NEWSAPI_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { status: 'error', code: 'apiKeyMissing', message: 'API key not configured' },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}?${searchParams.toString()}`, {
      headers: { 'X-Api-Key': apiKey },
      next: { revalidate },
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch from NewsAPI' },
      { status: 500 }
    );
  }
}
