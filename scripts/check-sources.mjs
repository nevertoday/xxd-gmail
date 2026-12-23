// 查出处：docs/SOURCES.md 是每句事实的依据。可以混用两种写法：
//   一、表格：| 说法 | 出处 | 原文短引 |（第二列是网址，或文件里已经写过网址的简称）。每行三格都要有字。
//   二、一条一段，能查到每一页有没有依据：
//       ### S12 恢复联系人
//       - 网址：https://…
//       - 核对：2026-12-22
//       - 说法：……
//       - 原文：“……”（照抄官方）
//       - 用在：start/2-lock-it、wiki/recovery-contact、faq
//   用了第二种，就要求每篇正文、每个 Wiki 条目、常见问题和首页都至少有一条依据。
// 两种都查：页面里每个外链都在 SOURCES.md 里出现过（site.js 的官方入口除外）。
import { existsSync, readFileSync } from "node:fs";
import { LESSONS, STEPS, HOWTO_FLAT, SITE } from "../src/data/nav.js";
import { WIKI } from "../src/data/wiki.js";
const src = readFileSync("docs/SOURCES.md", "utf8"), problems = [];
const ready = (l) => l.filter((x) => !x.todo).map((x) => x.slug);
const mdx = [...ready(LESSONS).map((s) => `start/${s}`), ...ready(STEPS).map((s) => `guide/${s}`), ...ready(HOWTO_FLAT).map((s) => `howto/${s}`)];
const pages = new Set([...mdx, ...ready(WIKI).map((s) => `wiki/${s}`), "faq", "home"]);
const used = new Set(), ids = new Set();
for (const [, id, body] of src.matchAll(/^### (S\d+)[^\n]*\n([\s\S]*?)(?=^#{1,3} |$(?![\s\S]))/gm)) {
  if (ids.has(id)) problems.push(`${id} 重复了`);
  ids.add(id);
  const get = (k) => body.match(new RegExp(`^- ${k}：(.+)$`, "m"))?.[1].trim() ?? "";
  for (const k of ["网址", "核对", "说法", "原文", "用在"]) if (!get(k)) problems.push(`${id} 缺「${k}」`);
  if (!/^https:\/\//.test(get("网址")) || !/^\d{4}-\d\d-\d\d$/.test(get("核对"))) problems.push(`${id} 的网址或日期写法不对`);
  for (const p of get("用在").split(/[、,]\s*/).filter(Boolean)) if (pages.has(p)) used.add(p); else problems.push(`${id} 的「用在」里没有这一页：${p}`);
}
if (ids.size) for (const p of pages) if (!used.has(p)) problems.push(`没有任何依据的页面：${p}`);
let rows = 0;
for (const [line] of src.matchAll(/^\|.*\|$/gm)) {
  const cells = line.slice(1, -1).split(/(?<!\\)\|/).map((x) => x.trim());
  if (cells.every((x) => /^:?-+:?$/.test(x)) || /source|出处/i.test(cells[1] ?? "")) continue;
  rows++;
  if (cells.length < 3 || cells.slice(0, 3).some((x) => !x)) problems.push(`表格里这一行不齐：${line.slice(0, 70)}`);
}
if (!ids.size && !rows) problems.push("docs/SOURCES.md 里没有任何依据");
const known = new Set([...src.matchAll(/https:\/\/[^\s)>|`」、，。]+/g)].map((m) => m[0].replace(/[?#].*$/, "").replace(/\/$/, "")));
for (const u of [...Object.values(SITE.officials), SITE.author, SITE.repo]) known.add(u.replace(/[?#].*$/, "").replace(/\/$/, ""));
for (const f of [...mdx.map((p) => `src/pages/en/${p}.mdx`), "src/data/wiki.js", "src/data/faq.js"].filter(existsSync)) for (const m of readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "").matchAll(/\]\((https:\/\/[^)\s]+)\)|href="(https:\/\/[^"]+)"/g)) {
  const u = (m[1] ?? m[2]).replace(/[?#].*$/, "").replace(/\/$/, "");
  if (!known.has(u)) problems.push(`${f}：外链 ${u} 不在 docs/SOURCES.md 里`);
}
console.log(problems.length ? `✗ 出处 ${problems.length} 个问题\n  ${problems.join("\n  ")}` : `✓ 出处 ${ids.size + rows} 条：都齐全${ids.size ? "，每一页都有依据" : ""}`);
process.exitCode = problems.length ? 1 : 0;
