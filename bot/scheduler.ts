import cron from "node-cron";
import { RunBot } from "./run-bot";

declare global {
  var isCronStarted: boolean | undefined;
}

if (!global.isCronStarted) {
  global.isCronStarted = true;

  console.log("🟢 CRON INITIALIZED");

  let isRunning = false;

  cron.schedule("* * * * *", async () => {
    if (isRunning) {
      console.log("⏳ SKIP — still running");
      return;
    }

    try {
      isRunning = true;
      console.log("🕐 CRON TRIGGERED");

      await RunBot();
    } catch (err) {
      console.error("💥 BOT ERROR:", err);
    } finally {
      isRunning = false;
    }
  });
}