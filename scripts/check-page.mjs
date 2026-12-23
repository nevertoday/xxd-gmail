// 查英文原文的 MDX，不用构建整站。不写文件就查全部：
//   node scripts/check-page.mjs [src/pages/en/start/1-xxx.mdx …]
// 查：frontmatter 读得出来，checked 是加引号的日期；MDX 能编译；<mark> 最多一处；组件都 import 了；Term、Fig 的名字在表里；
//     站内链接都是 /en/ 开头、指向写好的页面、不带锚点（常见问题除外）；检查点的 id 对；outline.js 里写好的每一篇都有文件。
import { existsSync, readFileSync } from "node:fs";
import { compile } from "@mdx-js/mdx";
import { load as yaml } from "js-yaml";
import { GLOSSARY, LESSONS, STEPS, HOWTO_FLAT } from "../src/data/nav.js";
import { WIKI } from "../src/data/wiki.js";
import { FIGS } from "../src/data/figs.js";
import { COMPONENTS } from "./l10n-mdx.mjs";

const ready = (l) => l.filter((x) => !x.todo);
const PAGES = [...ready(LESSONS).map((s) => ["start", s.slug, `lesson-${s.n}`]), ...ready(STEPS).map((s) => ["guide", s.slug, `guide-${s.n}`]), ...ready(HOWTO_FLAT).map((h) => ["howto", h.slug, h.slug])];
const FILES = new Map(PAGES.map(([d, s, id]) => [`src/pages/en/${d}/${s}.mdx`, id]));
const PATHS = new Set(["/", "/howto/", "/wiki/", "/faq/", ...PAGES.map(([d, s]) => `/${d}/${s}/`), ...ready(WIKI).map((w) => `/wiki/${w.slug}/`)]);
const files = process.argv.length > 2 ? process.argv.slice(2) : [...FILES.keys()];
const bad = [];
const links = (where, text) => {
  for (const m of text.matchAll(/\]\((\/[^)#\s]*)(#[^)\s]*)?\)|href="(\/[^"#]*)/g)) {
    const p = m[1] ?? m[3], rel = p.replace(/^\/en(?=\/)/, "");
    if (!p.startsWith("/en/")) bad.push(`${where}：站内链接 ${p} 要以 /en/ 开头`);
    if (!PATHS.has(rel)) bad.push(`${where}：站内链接 ${p} 指向的页面不存在或还没写好`);
    if (m[2] && rel !== "/faq/") bad.push(`${where}：站内链接 ${p}${m[2]} 带了锚点。小标题会改，只链到页面`);
  }
};
await Promise.all(files.map(async (f) => {
  if (!existsSync(f)) return bad.push(`${f}：文件不存在`);
  const src = readFileSync(f, "utf8"), fm = src.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "", body = src.slice(fm.length);
  try { await compile("\n".repeat(fm.split("\n").length - 1) + body); } catch (e) { return bad.push(`${f}:${e.line ?? e.place?.line ?? "?"}  MDX 编译不过：${String(e.message).split("\n")[0]}`); }
  let meta = {};
  try { meta = yaml(fm.replace(/^---\n|\n---\n$/g, "")); } catch (e) { bad.push(`${f}：frontmatter 读不出来：${String(e.message).split("\n")[0]}`); }
  if (!/^\d{4}-\d\d-\d\d$/.test(meta.checked) || typeof meta.checked !== "string") bad.push(`${f}：frontmatter 要有 checked: "2026-12-22" 这样加引号的日期`);
  for (const k of ["tldr", "description"]) if (!meta[k]) bad.push(`${f}：frontmatter 缺 ${k}`);
  if (/待写|待定|TBD|TODO/.test(src)) bad.push(`${f}：还留着占位字`);
  if ((body.match(/<mark[\s>]/g) ?? []).length > 1) bad.push(`${f}：<mark> 最多一处`);
  // MDX 把单独成行的标签当成块，不包 <p>，和前后的段落就没有间距
  for (const m of body.matchAll(/^<(mark|strong)>.*<\/\1>$/gm)) bad.push(`${f}：单独成行的 <${m[1]}> 外面要套 <p>：${m[0].slice(0, 50)}`);
  for (const c of COMPONENTS) if (new RegExp(`<${c}[\\s/>]`).test(body) !== new RegExp(`^import ${c} from "@/components/${c}\\.astro";`, "m").test(body)) bad.push(`${f}：<${c}> 用了没 import、import 了没用，或者没写成 import ${c} from "@/components/${c}.astro"（各语言目录深浅不同，一律用 @/）`);
  for (const m of body.matchAll(/<Term\s+k="([^"]+)"/g)) if (!GLOSSARY[m[1]]) bad.push(`${f}：<Term k="${m[1]}"> 不在 outline.js 的 GLOSSARY 里`);
  for (const m of body.matchAll(/<Fig\s+id="([^"]+)"/g)) if (!FIGS[m[1]]) bad.push(`${f}：<Fig id="${m[1]}"> 不在 figs.js 里`);
  const id = FILES.get(f), cp = [...body.matchAll(/<Checkpoint\s+id="([^"]+)"/g)].map((m) => m[1]);
  if (id && cp.join() !== id) bad.push(`${f}：要有一个 <Checkpoint id="${id}">，现在是 ${cp.join("、") || "没有"}`);
  links(f, body);
}));
if (process.argv.length <= 2) for (const f of ["wiki", "faq"]) links(`src/data/${f}.js`, readFileSync(`src/data/${f}.js`, "utf8").replace(/^\/\/.*$/gm, ""));
for (const [id, f] of Object.entries(FIGS)) if (!f.en?.cap) bad.push(`src/data/figs.js：图「${id}」没有 cap（图下面那句说明），页面上会空着`);
console.log(bad.length ? `✗ 正文 ${bad.length} 个问题\n  ${bad.join("\n  ")}` : `✓ 正文 ${files.length} 篇：能编译，组件、术语、图、站内链接都对`);
process.exitCode = bad.length ? 1 : 0;
