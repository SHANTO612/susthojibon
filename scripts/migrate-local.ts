import { getDb } from "../src/lib/db";

async function main() {
  await getDb();
  console.log("Local SQLite database migrated successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
