import { getTrendingPools } from "@/lib/services/pools";
import { getOHLCV } from "@/lib/services/ohlcv";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function RunBot() {
  console.log("🚀 BOT START");

  const pools = (await getTrendingPools("base")).slice(0, 10);

  const results: any[] = [];

  for (const pool of pools) {
    try {
      const address = pool.attributes.address;

      if (!address) {
        console.log("⚠️ NO ADDRESS:", pool.id);
        continue;
      }

      const ohlcv = await getOHLCV("base", address);

      // skip kalau gak ada data
      if (!ohlcv || ohlcv.length === 0) {
        console.log("⚠️ EMPTY:", pool.attributes.name);
        continue;
      }

      // skip kalau data terlalu sedikit
      if (ohlcv.length < 5) {
        console.log("⚠️ TOO SHORT:", pool.attributes.name);
        continue;
      }

      results.push({
        name: pool.attributes.name,
        poolAddress: address,
        ohlcv,
      });

      console.log("✅ SUCCESS:", pool.attributes.name);

      // delay biar aman dari 429
      await sleep(1500 + Math.random() * 1000);

    } catch (err: any) {
      if (err?.message?.includes("429")) {
        console.log("🚨 RATE LIMIT:", pool.id);
        await sleep(1500); // kasih napas
      } else {
        console.log("❌ ERROR:", pool.id, err?.message);
      }
    }
  }

  console.log("🔥 FINAL RESULT:", results.length);

  return results;
}