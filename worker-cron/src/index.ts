import { getD1FromEnv } from "../../src/lib/db";
import { runHealthNewsIngestion } from "../../src/lib/news-aggregator";
import { ensureSeeded } from "../../src/lib/seed";

interface WorkerEnv {
  DB: Parameters<typeof getD1FromEnv>[0] extends { DB?: infer T } ? T : never;
  GEMINI_API_KEY?: string;
  GROQ_API_KEY?: string;
  AI_PROVIDER?: string;
}

const worker = {
  async scheduled(_controller: unknown, env: WorkerEnv): Promise<void> {
    if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
    if (env.GROQ_API_KEY) process.env.GROQ_API_KEY = env.GROQ_API_KEY;
    if (env.AI_PROVIDER) process.env.AI_PROVIDER = env.AI_PROVIDER;

    const db = getD1FromEnv({ DB: env.DB });
    if (!db) {
      throw new Error("D1 binding DB is not configured");
    }

    await ensureSeeded(db);
    const summary = await runHealthNewsIngestion(db, "cron");
    console.log("6:00 AM Asia/Dhaka daily health news sync completed:", JSON.stringify(summary));
  },

  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, schedule: "0 0 * * * UTC (06:00 AM Asia/Dhaka)" });
    }
    return new Response("SusthoJibon Daily Health News Cron Worker (0 0 * * * UTC = 6:00 AM Asia/Dhaka)", {
      status: 200,
    });
  },
};

export default worker;
