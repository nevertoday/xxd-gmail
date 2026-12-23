// 构建后处理（astro build 之后）：
// 1. 还没 live 的语言（src/l10n/langs.js）：页面可以先提交，但是从 dist/ 里删掉，线上看不到。根路径的语言（中文）没 live 时，删掉根路径下它的那几个目录。
// 2. live 的语言：页面里指向这种语言没有的页面（英文新加了一篇、还没翻），改成指向英文版。
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TARGETS, ROOT, SOURCE, isLive } from "../src/l10n/langs.js";

const base = (process.env.BASE_PATH || "/").replace(/\/$/, "");
const SECTIONS = ["start", "guide", "howto", "wiki", "faq"];
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
let pruned = 0, fixed = 0;
for (const l of TARGETS) {
  const root = l === ROOT, dirs = root ? SECTIONS.map((s) => join("dist", s)) : [join("dist", l)];
  if (!isLive(l)) { for (const d of dirs) if (existsSync(d)) { rmSync(d, { recursive: true }); pruned++; } continue; }
  const files = [...dirs.filter(existsSync).flatMap(walk), ...(root ? ["dist/index.html", "dist/404.html"] : [])].filter((f) => f.endsWith(".html"));
  // 根路径的语言没有语言段，只认那几个栏目
  const re = root ? new RegExp(`(href=")${base}/()((?:${SECTIONS.join("|")})/[^"#?]*)`, "g") : new RegExp(`(href=")${base}/(${l}/)([^"#?]*)`, "g");
  for (const f of files) {
    const html = readFileSync(f, "utf8");
    const out = html.replace(re, (m, pre, seg, rest) => {
      if (existsSync(join("dist", seg, rest, rest === "" || rest.endsWith("/") ? "index.html" : ""))) return m;
      fixed++;
      return `${pre}${base}/${SOURCE}/${rest}`;
    });
    if (out !== html) writeFileSync(f, out);
  }
}
console.log(`✓ 语言：线上有 ${[SOURCE, ...TARGETS.filter(isLive)].join("、")}；删掉 ${pruned} 个还没翻好的目录，${fixed} 个链接改指英文版`);
