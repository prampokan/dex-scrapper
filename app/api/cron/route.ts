import "@/bot/scheduler";

export async function GET() {
  return Response.json({ status: "Cron running..." });
}