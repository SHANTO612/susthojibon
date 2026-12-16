export async function getRuntimeEnv(key: string): Promise<string | undefined> {
  try {
    const cfMod = await import("cloudflare:workers");
    const envObj = cfMod.env as Record<string, unknown> | undefined;
    const val = envObj?.[key];
    if (typeof val === "string" && val.length > 0) {
      return val;
    }
  } catch {
    // Running outside Cloudflare workerd (local Node.js / tests)
  }

  if (typeof process !== "undefined" && process.env) {
    return process.env[key];
  }
  return undefined;
}
