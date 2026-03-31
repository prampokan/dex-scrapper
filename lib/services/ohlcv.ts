import { fetchGecko } from "@/lib/gecko";

export type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export async function getOHLCV(
  network: string,
  poolAddress: string
): Promise<Candle[]> {
  const res = await fetchGecko<{
    data: {
      attributes: {
        ohlcv_list: number[][];
      };
    };
  }>(
    `/networks/${network}/pools/${poolAddress}/ohlcv/minute?limit=20`
  );

  return res.data.attributes.ohlcv_list.map((c) => ({
    time: c[0],
    open: c[1],
    high: c[2],
    low: c[3],
    close: c[4],
    volume: c[5],
  }));
}