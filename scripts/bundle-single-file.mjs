/**
 * Folds the static export into one self-contained HTML file (dist/star-water-deck.html)
 * so the deck opens with a double-click, offline, on any laptop. Run via `npm run build:single`.
 * The print version lives at the same file with #print on the end.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const OUT = resolve("out");
const DIST = resolve("dist");
const FILE_NAME = "star-water-deck.html";

const MIME = {
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
};

function outPath(publicPath) {
  return join(OUT, publicPath.replace(/^\//, "").split("?")[0]);
}

function toDataUri(filePath) {
  const extension = filePath.slice(filePath.lastIndexOf(".")).toLowerCase();
  const type = MIME[extension] ?? "application/octet-stream";
  return `data:${type};base64,${readFileSync(filePath).toString("base64")}`;
}

function inlineCss(publicPath) {
  const cssPath = outPath(publicPath);
  const css = readFileSync(cssPath, "utf8");
  return css.replace(/url\(([^)]+)\)/g, (match, raw) => {
    const url = raw.replace(/["']/g, "");
    if (url.startsWith("data:") || url.startsWith("#")) return match;
    const target = url.startsWith("/") ? outPath(url) : resolve(dirname(cssPath), url.split("?")[0]);
    return existsSync(target) ? `url(${toDataUri(target)})` : match;
  });
}

function safeScript(code) {
  return code.replace(/<\/script/gi, "<\\/script");
}

/** Team images and videos referenced from public/team get inlined too, so nothing is left behind. */
function inlineTeamAssets(html) {
  return html.replace(/\/team\/[A-Za-z0-9._\-/ ]+\.(png|jpe?g|webp|svg|mp4)/g, (path) => {
    const file = outPath(path);
    return existsSync(file) ? toDataUri(file) : path;
  });
}

let html = readFileSync(join(OUT, "index.html"), "utf8");
const chunkScripts = [];
const inlinedCss = new Set();

html = html.replace(/<link rel="stylesheet" href="([^"]+)"[^>]*\/?>/g, (_, href) => {
  inlinedCss.add(href);
  return `<style>${inlineCss(href)}</style>`;
});
html = html.replace(/<link rel="(preload|preconnect|modulepreload)"[^>]*\/?>/g, "");
html = html.replace(/(<link rel="icon" href=")([^"?]+)(\?[^"]*)?"/g, (_, start, href) => `${start}${toDataUri(outPath(href))}"`);
html = html.replace(/<script src="([^"]+)"[^>]*noModule[^>]*><\/script>/gi, "");
html = html.replace(/<script src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  chunkScripts.push(`<script>${safeScript(readFileSync(outPath(src), "utf8"))}</script>`);
  return "";
});
html = html.replace("</body>", `${chunkScripts.join("\n")}</body>`);

// The React payload still names the original stylesheet files; point those at the already-inlined content.
for (const href of inlinedCss) html = html.split(href).join("data:text/css,");
html = html.replace(/\/icon\.svg\?[a-z0-9]+/g, () => toDataUri(join(OUT, "icon.svg")));
html = inlineTeamAssets(html);

// A plain description for search inside claude.ai, where the one-file deck can be hosted as an artifact.
const SEARCH =
  "A one-minute animated pitch deck for Star Water, a Los Angeles water brand made from purified water. Press A to auto-present, arrow keys to step, N for speaker notes. Night-sky slides with a traveling gold star, a glowing bottle, neighborhood labels and a launch plan.";
html = html.replace("</title>", `</title><meta name="claude:search" content="${SEARCH}"/>`);

mkdirSync(DIST, { recursive: true });
writeFileSync(join(DIST, FILE_NAME), html);
console.log(`Wrote dist/${FILE_NAME} (${(html.length / 1024).toFixed(0)} KB, ${chunkScripts.length} scripts inlined).`);
