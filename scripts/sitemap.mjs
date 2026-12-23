// 构建后处理（l10n-dist.mjs 之后）：
// 1. 带语言段的 404 页从 dist/<语言>/404/index.html 挪成 dist/<语言>/404.html。Cloudflare 找不到页面时，
//    从那个地址往上一层层找最近的 404.html，所以 /en/ 下打错的地址看到的是英文那一页。
// 2. 写 dist/sitemap.xml 和 dist/robots.txt。只列 dist 里真有的页面和真有的语言。
// 3. 根路径的语言（中文）还没翻好时，写 dist/_redirects：根路径临时（302）跳到 /en/。翻好以后这个文件就不再生成。
import { existsSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { LANGS, ROOT, ROOT_LIVE, SOURCE, stripLang, langOf, link } from "../src/data/nav.js";
import { URL_BASE } from "../src/data/site.js";

const base = (process.env.BASE_PATH || "/").replace(/\/$/, "");
const site = (process.env.SITE_URL || URL_BASE).replace(/\/$/, "");
for (const { code } of LANGS) {
  const dir = join("dist", code, "404");
  if (code === ROOT || !existsSync(dir)) continue;
  renameSync(join(dir, "index.html"), join("dist", code, "404.html"));
  rmSync(dir, { recursive: true });
}
if (!ROOT_LIVE) writeFileSync("dist/_redirects", `${base}/ ${base}/${SOURCE}/ 302\n`);
const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : f === "index.html" ? [p] : []; });
const paths = walk("dist").map((f) => ("/" + relative("dist", f)).replace(/index\.html$/, "")).filter((p) => ROOT_LIVE || p !== "/").sort();
const have = new Set(paths);
const url = (p) => `${site}${base}${p}`;
const rows = paths.map((p) => {
  const rel = stripLang(p);
  const alt = LANGS.map((l) => [l.html, link(rel, l.code)]).filter(([, q]) => have.has(q));
  return `  <url>\n    <loc>${url(p)}</loc>\n${alt.map(([h, q]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${url(q)}"/>\n`).join("")}  </url>`;
});
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${url("/sitemap.xml")}\n`);
const count = Object.entries(Object.groupBy(paths, langOf)).map(([l, x]) => `${l} ${x.length}`).join("，");
console.log(`✓ 站点地图：${paths.length} 页（${count}）；404 页就位${ROOT_LIVE ? "" : `；根路径临时跳到 /${SOURCE}/`}`);
