import { fetchGecko } from "@/lib/gecko";

export interface Pool {
  id: string;
  attributes: {
    name: string;
    address: string;
    volume_usd: string;
    reserve_in_usd: string;
  };
}

export async function getTrendingPools(network: string) {
  const data = await fetchGecko<{
    data: Pool[];
  }>(`/networks/${network}/trending_pools`);

  return data.data;
}