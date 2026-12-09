/**
 * Static export build for GitHub Pages.
 *
 * GitHub Pages serves files only — there is no Node runtime — so this script
 * builds the site as a fully static export:
 *
 *   1. Temporarily moves `src/app/api` out of the tree (route handlers are not
 *      exportable). The directory is always restored, even on failure.
 *   2. Runs `next build` with `STATIC_EXPORT=true` to emit `out/`.
 *   3. Writes `out/.nojekyll` so the `_next` asset folder is served.
 *   4. Writes a Pages-friendly `out/404.html` from the exported not-found page.
 *
 * On GitHub Pages a project site is served from `/<repo>/`, so set
 * `NEXT_PUBLIC_BASE_PATH=/<repo>` (the workflow does this) to prefix assets and
 * links. Leave it unset for a custom domain or a user/org site.
 *
 * Usage: NEXT_PUBLIC_BASE_PATH=/ufvsystems node scripts/export-static.mjs
 */
import { existsSync, renameSync, writeFileSync, copyFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const apiDir = join(root, "src", "app", "api");
const apiStash = join(root, ".api-stash");
const outDir = join(root, "out");

let restored = false;
function restoreApi() {
  if (restored) return;
  if (existsSync(apiStash)) renameSync(apiStash, apiDir);
  restored = true;
}

try {
  if (existsSync(apiDir)) renameSync(apiDir, apiStash);

  console.log("→ static export: building with STATIC_EXPORT=true");
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "true" },
  });

  if (!existsSync(outDir)) throw new Error("Build finished but `out/` was not produced.");

  // GitHub Pages runs Jekyll unless this marker exists, and Jekyll hides _next.
  writeFileSync(join(outDir, ".nojekyll"), "");

  // Exported 404 page for GitHub Pages' built-in not-found handling.
  const notFound = join(outDir, "404.html");
  const notFoundSource = join(outDir, "404", "index.html");
  if (!existsSync(notFound) && existsSync(notFoundSource)) {
    copyFileSync(notFoundSource, notFound);
  }

  console.log("✓ static export complete → out/");
} catch (error) {
  console.error("✗ static export failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  restoreApi();
}
