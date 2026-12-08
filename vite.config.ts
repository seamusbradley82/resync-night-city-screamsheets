// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Every page is prerendered to static HTML so the site runs on GitHub Pages or Vercel with no server.
// BASE_PATH lets GitHub Pages serve it from /<repo-name>/.
const rawBase = process.env["BASE_PATH"] ?? "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

const slugs = (dir: string) =>
  readdirSync(`content/${dir}`)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""));

const tags = new Set<string>();
for (const f of readdirSync("content/screamsheets").filter((x) => x.endsWith(".md"))) {
  const src = readFileSync(`content/screamsheets/${f}`, "utf8");
  const m = /^tags:\s*\[(.*)\]/m.exec(src);
  m?.[1]?.split(",").forEach((t) => {
    const s = t.trim().replace(/^["']|["']$/g, "").replace(/^#/, "").toLowerCase().replace(/\s+/g, "-");
    if (s) tags.add(s);
  });
}

const pages = [
  "/",
  "/archive",
  "/tags",
  "/about",
  "/freelancers",
  ...slugs("screamsheets").map((s) => `/screamsheets/${s}`),
  ...slugs("freelancers").map((s) => `/freelancers/${s}`),
  ...[...tags].map((t) => `/tags/${t}`),
].map((path) => ({ path }));

export default defineConfig({
  vite: { base },
  // Pin the output folders: outside Lovable (GitHub Actions, Vercel) the default is .output/,
  // and the deploy workflow and README publish dist/client.
  nitro: {
    output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    pages,
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
