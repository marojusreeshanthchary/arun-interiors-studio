// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { cp, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isLovableSandbox =
  process.env.LOVABLE_SANDBOX === "1" || Boolean(process.env.DEV_SERVER__PROJECT_PATH);

if (!process.argv.includes("dev") && !process.argv.includes("development")) {
  process.env.NODE_ENV = "production";
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
      failOnError: false,
    },
  },
  nitro: {
    output: {
      dir: "dist",
      publicDir: "dist/client",
      serverDir: "dist/server",
    },
  },
  plugins: [
    {
      name: "copy-client-to-dist-root",
      apply: "build",
      enforce: "post",
      buildApp: {
        order: "post",
        async handler() {
          if (isLovableSandbox) return;
          const clientDir = resolve(process.cwd(), "dist/client");
          const distDir = resolve(process.cwd(), "dist");
          try {
            const entries = await readdir(clientDir);
            await Promise.all(
              entries.map((entry) =>
                cp(resolve(clientDir, entry), resolve(distDir, entry), {
                  recursive: true,
                  force: true,
                }),
              ),
            );
          } catch (err) {
            console.warn("Could not copy dist/client to dist/:", err);
          }
        },
      },
    },
  ],
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
  },
});
