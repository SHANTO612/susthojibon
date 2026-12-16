import fs from "node:fs";
import path from "node:path";

export interface DbRunResult {
  success: boolean;
  changes?: number;
}

export interface UnifiedDb {
  all<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
  first<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T | null>;
  run(sql: string, params?: unknown[]): Promise<DbRunResult>;
  exec(sql: string): Promise<void>;
}

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
  exec(query: string): Promise<unknown>;
}

function wrapD1(d1: D1DatabaseLike): UnifiedDb {
  return {
    async all<T = Record<string, unknown>>(sql: string, params: unknown[] = []) {
      const stmt = params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      const res = await stmt.all<T>();
      return res.results ?? [];
    },
    async first<T = Record<string, unknown>>(sql: string, params: unknown[] = []) {
      const stmt = params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      const row = await stmt.first<T>();
      return row ?? null;
    },
    async run(sql: string, params: unknown[] = []) {
      const stmt = params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      const res = await stmt.run();
      return { success: res.success, changes: res.meta?.changes };
    },
    async exec(sql: string) {
      await d1.exec(sql);
    },
  };
}

let localDbInstance: UnifiedDb | null = null;
let localInitialized = false;

async function getLocalSqliteDb(): Promise<UnifiedDb> {
  if (localDbInstance) return localDbInstance;

  const sqliteMod = await import(/* webpackIgnore: true */ "node:sqlite");
  const DatabaseSync = sqliteMod.DatabaseSync as new (p: string) => {
    exec(sql: string): void;
    prepare(sql: string): {
      all(...params: unknown[]): unknown[];
      get(...params: unknown[]): unknown;
      run(...params: unknown[]): { changes?: number };
    };
  };

  const dbPath = process.env.LOCAL_DB_PATH || path.join(process.cwd(), "data", "susthojibon.db");
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const rawDb = new DatabaseSync(dbPath);
  rawDb.exec("PRAGMA journal_mode = WAL;");
  rawDb.exec("PRAGMA foreign_keys = ON;");

  const wrapped: UnifiedDb = {
    async all<T = Record<string, unknown>>(sql: string, params: unknown[] = []) {
      const stmt = rawDb.prepare(sql);
      const rows = stmt.all(...params) as Record<string, unknown>[];
      return rows.map((r) => ({ ...r })) as T[];
    },
    async first<T = Record<string, unknown>>(sql: string, params: unknown[] = []) {
      const stmt = rawDb.prepare(sql);
      const row = stmt.get(...params) as Record<string, unknown> | undefined;
      return (row ? { ...row } : null) as T | null;
    },
    async run(sql: string, params: unknown[] = []) {
      const stmt = rawDb.prepare(sql);
      const res = stmt.run(...params);
      return { success: true, changes: res.changes };
    },
    async exec(sql: string) {
      rawDb.exec(sql);
    },
  };

  if (!localInitialized) {
    const migrationPath = path.join(process.cwd(), "migrations", "0001_init.sql");
    if (fs.existsSync(migrationPath)) {
      const migrationSql = fs.readFileSync(migrationPath, "utf8");
      rawDb.exec(migrationSql);
    }
    localInitialized = true;
  }

  localDbInstance = wrapped;
  return wrapped;
}

export async function getDb(): Promise<UnifiedDb> {
  try {
    const cfMod = await import("@opennextjs/cloudflare");
    const ctx = await cfMod.getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    if (env && env.DB) {
      return wrapD1(env.DB as D1DatabaseLike);
    }
  } catch {
    // Not inside Cloudflare Workers context; fall back to local Node.js SQLite
  }

  return getLocalSqliteDb();
}

export function getD1FromEnv(env?: { DB?: D1DatabaseLike }): UnifiedDb | null {
  if (env?.DB) return wrapD1(env.DB);
  return null;
}
