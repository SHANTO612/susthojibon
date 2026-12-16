import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID || "494c08edcc36144a6d2e8249d06e88ba",
  worker: defineWorker({
    name: "susthojibon",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-16",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ name: "susthojibon-db" }),
      APP_TIMEZONE: bindings.text("Asia/Dhaka"),
      DEFAULT_LOCALE: bindings.text("bn"),
      AI_PROVIDER: bindings.text("auto"),
    },
  }),
});
