// 构建后处理：把 dist 里英文页面剩下的直引号变成弯引号，正文、组件、数据文件里的字看起来一样。源文件照旧写直引号。
// 不动：代码、要复制的话（pre、code）、脚本、样式、输入框。属性里只改读者会看到或听到的那几个。
// 只管英文：别的语言引号规矩不同，由译文自己写对。在 search-sections.mjs 之前运行，搜索数据才一致。
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { curl } from "../src/lib/quotes.js";
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const SKIP = /^(script|style|pre|code|textarea|svg)$/, INLINE = /^(a|b|strong|em|i|u|mark|span|small|sup|sub)$/;
const plain = (s) => s.replace(/&quot;|&#34;/g, '"').replace(/&#39;|&#x27;|&apos;/gi, "'");
const ATTR = /\s(content|title|alt|aria-label|placeholder|data-tooltip|data-right|data-wrong)="([^"]*)"/g;
let n = 0;
for (const file of walk("dist").filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8");
  if (!/<html[^>]*\slang="?en\b/.test(html)) continue;
  let skip = "", prev = " ";
  const out = html.replace(/<!--[\s\S]*?-->|<!?\/?([a-zA-Z][\w-]*)?(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g, (tok, tag) => {
    if (tok[0] !== "<") {
      if (skip) return tok;
      const t = plain(tok), c = curl(t, prev);
      prev = c.at(-1);
      if (c !== t) { n++; return c; }
      return tok;
    }
    if (!tag) return tok;
    const name = tag.toLowerCase(), close = tok[1] === "/";
    if (skip) { if (close && name === skip) { skip = ""; prev = "x"; } return tok; }
    if (!close && SKIP.test(name) && !tok.endsWith("/>")) { skip = name; return tok; }
    if (!INLINE.test(name)) prev = " ";
    return close ? tok : tok.replace(ATTR, (m, k, v) => { const t = plain(v), c = curl(t); if (c === t) return m; n++; return ` ${k}="${c}"`; });
  });
  if (out !== html) writeFileSync(file, out);
}
console.log(`✓ 引号：改了 ${n} 处`);
