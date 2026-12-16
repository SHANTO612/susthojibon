import { getDb } from "../src/lib/db";
import { ensureSeeded } from "../src/lib/seed";

async function main() {
  const db = await getDb();
  await ensureSeeded(db);
  const foods = await db.first<{ count: number }>("SELECT COUNT(*) as count FROM foods");
  const news = await db.first<{ count: number }>("SELECT COUNT(*) as count FROM news_articles");
  console.log(`Seeded database -> foods: ${foods?.count ?? 0}, news_articles: ${news?.count ?? 0}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
