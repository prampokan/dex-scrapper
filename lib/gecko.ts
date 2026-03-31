const BASE_URL = "https://api.geckoterminal.com/api/v2";

export async function fetchGecko<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Accept: "application/json",
    },
    // penting di Next.js biar gak ke-cache
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Gecko API error: ${res.status}`);
  }

  return res.json();
}