import { getDb } from "../src/lib/db";
import { ensureSeeded } from "../src/lib/seed";
import { runHealthNewsIngestion } from "../src/lib/news-aggregator";

async function main() {
  const db = await getDb();
  await ensureSeeded(db);
  const result = await runHealthNewsIngestion(db, "manual");
  console.log("Ingestion summary:", JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
