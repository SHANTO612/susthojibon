import vinextHandler from "vinext/server/fetch-handler";
import { getD1FromEnv } from "../src/lib/db";
import { ensureSeeded } from "../src/lib/seed";
import { runHealthNewsIngestion } from "../src/lib/news-aggregator";

export default {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    return (
      vinextHandler as {
        fetch: (req: Request, env: unknown, ctx: unknown) => Promise<Response>;
      }
    ).fetch(request, env, ctx);
  },

  async scheduled(
    _controller: unknown,
    env: { DB?: unknown },
    ctx: { waitUntil?: (p: Promise<unknown>) => void }
  ): Promise<void> {
    const db = getD1FromEnv(env as Parameters<typeof getD1FromEnv>[0]);
    if (!db) {
      throw new Error("D1 binding DB is not configured");
    }

    const job = (async () => {
      await ensureSeeded(db);
      const summary = await runHealthNewsIngestion(db, "cron");
      console.log("6:00 AM Asia/Dhaka daily health news sync completed:", JSON.stringify(summary));
    })();

    if (ctx?.waitUntil) {
      ctx.waitUntil(job);
    } else {
      await job;
    }
  },
};
