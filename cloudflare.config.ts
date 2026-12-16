import { bindings, defineConfig, defineWorker, triggers } from "cf/config";

export default defineConfig({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID || "e9242bc06808a43b24b984df45e639df",
  worker: defineWorker({
    name: "susthojibon",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-12-16",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    triggers: [triggers.scheduled({ schedule: "0 0 * * *" })],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ id: "36f3ed61-b52d-47f0-9b85-db1828d59ac7", name: "susthojibon-db" }),
      APP_TIMEZONE: bindings.text("Asia/Dhaka"),
      DEFAULT_LOCALE: bindings.text("bn"),
      AI_PROVIDER: bindings.text("auto"),
    },
  }),
});
