// import { getTrendingPools } from "@/lib/services/pools";
// import { getOHLCV } from "@/lib/services/ohlcv";

// function sleep(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

export default async function Home() {
  // const pools = await getTrendingPools("base");

  // const chunkSize = 5;
  // const results: any[] = [];

  // for (let i = 0; i < pools.length; i += chunkSize) {
  //   const chunk = pools.slice(i, i + chunkSize);

  //   const chunkResults = await Promise.all(
  //     chunk.map(async (pool) => {
  //       try {
  //         const poolAddress = pool.attributes.address;

  //         if (!poolAddress) return null;

  //         const ohlcv = await getOHLCV("base", poolAddress);

  //         return {
  //           name: pool.attributes.name,
  //           poolAddress,
  //           ohlcv,
  //         };
  //       } catch (err) {
  //         console.log("ERROR:", pool.id);
  //         return null;
  //       }
  //     }),
  //   );

  //   results.push(...chunkResults.filter(Boolean));

  //   console.log("CHUNK DONE:", chunkResults);

  //   await sleep(400);
  // }

  // console.log("FINAL:", results);

  return (
    <div>
      <h1>Check console bro 🔥</h1>
    </div>
  );
}
