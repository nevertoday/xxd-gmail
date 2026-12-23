// 构建以后查整站：该有的页面都在；每页最多一处 <mark>；站内链接和锚点都在；没留下占位字；没有漏渲染的 **；
// 带语言段的页面不会链到根路径的语言（语言菜单除外）；hreflang 和站点地图正好列出已有的语言；英文页里没有漏出中文；
// 名字、域名、端口在 site.js、package.json、wrangler.jsonc 里一致；分享大图都在、都是最新的。
//   npm run build && node scripts/check-site.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { LANGS, LESSONS, STEPS, HOWTO_FLAT, ROOT, ROOT_LIVE, SOURCE, SITE, prefixOf, langOf, link, stripLang, hasPage } from "../src/data/nav.js";
import { WIKI } from "../src/data/wiki.js";
import { ROOT as DIR, MANIFEST, ogCards } from "./og-cards.mjs";

const DIST = join(DIR, "dist");
if (!existsSync(DIST)) { console.log("没有 dist/，先 npm run build"); process.exit(1); }
const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : /^(index|404)\.html$/.test(f) ? [p] : []; });
const cache = new Map();
const read = (f) => cache.get(f) ?? cache.set(f, readFileSync(f, "utf8")).get(f);
const problems = [];
const fail = (file, msg) => problems.push(`/${relative(DIST, file)}：${msg}`);

// 名字、域名、端口
const pkg = JSON.parse(readFileSync(join(DIR, "package.json"), "utf8")), wr = readFileSync(join(DIR, "wrangler.jsonc"), "utf8");
if (pkg.name !== SITE.key) problems.push(`package.json 的 name 是 ${pkg.name}，site.js 的 key 是 ${SITE.key}`);
if (!wr.includes(`"name": "${SITE.key}-site"`)) problems.push(`wrangler.jsonc 的 name 应该是 ${SITE.key}-site`);
if (!wr.includes(`"pattern": "${SITE.domain}"`)) problems.push(`wrangler.jsonc 的域名应该是 ${SITE.domain}`);
for (const k of ["dev", "preview"]) if (!pkg.scripts[k].includes(`--port ${SITE.port}`)) problems.push(`package.json 的 ${k} 端口应该是 ${SITE.port}`);

// 该有的页面
const ready = (l) => l.filter((x) => !x.todo);
const PATHS = ["/", "/howto/", "/wiki/", "/faq/", ...ready(LESSONS).map((s) => `/start/${s.slug}/`), ...ready(STEPS).map((s) => `/guide/${s.slug}/`), ...ready(HOWTO_FLAT).map((h) => `/howto/${h.slug}/`), ...ready(WIKI).map((w) => `/wiki/${w.slug}/`)];
for (const { code } of LANGS) for (const p of PATHS) if (hasPage(code, p) && !existsSync(join(DIST, link(p, code), "index.html"))) problems.push(`没有生成 ${link(p, code)}`);
if (ROOT_LIVE === existsSync(join(DIST, "_redirects"))) problems.push(ROOT_LIVE ? "根路径的语言已经有了，dist/_redirects 不该还在" : "根路径的语言还没翻好，dist/_redirects 应该把 / 跳到 /en/");

const pages = walk(DIST);
const sitemap = existsSync(join(DIST, "sitemap.xml")) ? read(join(DIST, "sitemap.xml")) : "";
const locs = new Set([...sitemap.matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]));
for (const file of pages) {
  const html = read(file);
  const at = "/" + relative(DIST, file).replace(/index\.html$/, "");
  if (at === "/" && !ROOT_LIVE) { if (!html.includes(`url=/${SOURCE}/`) || !html.includes("noindex")) fail(file, "应该是跳到英文版的页面"); continue; }
  const is404 = /404\.html$/.test(at);
  const body = html.replace(/<nav[\s\S]*?<\/nav>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
  const inner = html.replace(/<head>[\s\S]*?<\/head>/, "").replace(/<div class="xxd-menu site-lang-menu"[\s\S]*?<\/div>/, "");
  if (prefixOf(at)) for (const m of inner.matchAll(/href="(\/(?:[^"#?]*\/)?)(?:#[^"]*)?"/g)) if (!prefixOf(m[1])) fail(file, `链到了根路径的语言：${m[1]}`);
  if (langOf(at) === SOURCE) { const han = inner.replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<button class="xxd-btn site-lang"[\s\S]*?<\/button>/, "").match(/[㐀-鿿]+/); if (han) fail(file, `英文页里有中文：${han[0]}`); }
  const want = is404 ? [] : LANGS.filter((l) => existsSync(join(DIST, link(stripLang(at), l.code), "index.html"))).map((l) => `${l.html} ${link(stripLang(at), l.code)}`).sort();
  const got = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/[^/"]+([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
  if (want.join() !== got.join()) fail(file, `hreflang 是 ${got.join("、") || "空的"}，应该是 ${want.join("、") || "空的"}`);
  if (!is404 && !locs.delete(at)) fail(file, "站点地图里没有这一页");
  const marks = (body.match(/<mark[\s>]/g) ?? []).length;
  if (marks > 1) fail(file, `${marks} 处 <mark>，最多一处`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:\?[^"#]*)?(#[^"]*)?"/g)) {
    const path = decodeURI(m[1]);
    if (/\.[a-z0-9]+$/i.test(path)) { if (!existsSync(join(DIST, path))) fail(file, `文件不存在：${path}`); continue; }
    const target = join(DIST, path, "index.html");
    if (!existsSync(target)) { fail(file, `链接不存在：${path}`); continue; }
    const hash = m[2] && decodeURIComponent(m[2].slice(1));
    if (hash && hash !== "main" && !read(target).includes(`id="${hash}"`)) fail(file, `锚点不存在：${path}#${hash}`);
  }
  if (!SITE.repoPublic && html.includes(SITE.repo.replace("https://", ""))) fail(file, "出现了本站仓库的地址，可是 site.js 的 repoPublic 还是 false");
  if (/待写|待定稿|TBD|TODO|still being written/.test(body)) fail(file, "留着占位字");
  if (body.replace(/<(pre|code|script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "").includes("**")) fail(file, "有没渲染出来的 **（在 ** 后加空格或改用 <strong>）");
}
if (locs.size) problems.push(`站点地图里多出来的：${[...locs].join("、")}`);

// 分支上还没统一截图时：OG_PENDING=1 npm run check，缺图和过期只提醒。发布前不带它
const manifest = existsSync(join(DIR, MANIFEST)) ? JSON.parse(readFileSync(join(DIR, MANIFEST), "utf8")) : {};
const og = ogCards().filter((c) => !existsSync(join(DIR, "public", c.path)) || manifest[c.path] !== c.hash).map((c) => `分享大图缺了或过期了：public${c.path}，跑 npm run og`);
if (!process.env.OG_PENDING) problems.push(...og);
const uniq = [...new Set(problems)];
console.log(uniq.length ? `✗ 整站 ${uniq.length} 个问题\n  ${uniq.join("\n  ")}` : `✓ 整站 ${pages.length} 页：链接、锚点、hreflang、站点地图、名字都对；分享大图${og.length ? `还差 ${og.length} 张（OG_PENDING）` : "都是最新的"}`);
process.exitCode = uniq.length ? 1 : 0;
