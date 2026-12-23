// 翻译。源语言是英文，其他语言（含中文）都从它翻：
//   node scripts/l10n.mjs export            从 src/data/ 生成英文模板 src/l10n/en/（交给翻译的就是这些文件，不手改）
//   node scripts/l10n.mjs pages <语言…>     生成这些语言不含文字的页面外壳（首页、Wiki、How-to 目录、常见问题、404）
//   node scripts/l10n.mjs check [语言…]     查译文齐不齐、结构和英文一不一样。不写语言：查模板过没过期，再查 live 的和已经动手翻的
//   node scripts/l10n.mjs status            每种语言翻了多少，不判对错
// 一种语言的全部翻译 = src/l10n/<语言>/ 下和 src/l10n/en/ 同名的文件 + 和 src/pages/en/ 同名的 MDX（中文放 src/pages/，其他放 src/pages/<语言>/）。
// 还没 live 的语言，缺的文件只计数；live 以后（或者用 L10N_FULL 预览时）缺了就算错。
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { TARGETS, ROOT, ROOT_LIVE, isLive, pagesDir } from "../src/l10n/langs.js";
import { L10N_DIR } from "../src/l10n/load.js";
import { templates, pageUnits, shells } from "./l10n-units.mjs";
import { check } from "./l10n-check.mjs";

const json = (v) => JSON.stringify(v, null, 2) + "\n";
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); const same = existsSync(p) && readFileSync(p, "utf8") === s; if (!same) writeFileSync(p, s); return !same; };
const known = (langs) => { const bad = langs.filter((l) => !TARGETS.includes(l)); if (bad.length) { console.log(`不认识的语言：${bad.join("、")}（在 src/l10n/langs.js 里登记）`); process.exit(1); } return langs; };
const started = (l) => isLive(l) || existsSync(join(L10N_DIR, l));

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "export") {
  const all = Object.entries(templates()), changed = all.filter(([u, v]) => write(join(L10N_DIR, "en", `${u}.json`), json(v))).map(([u]) => u);
  console.log(`✓ 英文模板 ${all.length} 个文件，有变化的：${changed.join("、") || "没有"}`);
} else if (cmd === "pages" && args.length) {
  const n = known(args).flatMap((l) => Object.entries(shells(l))).filter(([f, s]) => write(f, s)).length;
  console.log(`✓ 页面外壳：${args.join("、")}，写了 ${n} 个文件`);
} else if (cmd === "status") {
  const units = Object.keys(templates()), pages = pageUnits();
  for (const l of TARGETS) {
    const u = units.filter((x) => existsSync(join(L10N_DIR, l, `${x}.json`))).length, p = pages.filter((x) => existsSync(`${pagesDir(l)}/${x}`)).length;
    console.log(`${l.padEnd(8)}${isLive(l) ? "live" : started(l) ? "在翻" : "没开始"}  数据 ${u}/${units.length}，正文 ${p}/${pages.length}`);
  }
  if (!ROOT_LIVE) console.log(`根路径的语言（${ROOT}）还没有：/ 临时跳到 /en/，npm run release 会拦住`);
} else if (cmd === "check") process.exitCode = await check(args.length ? known(args) : TARGETS.filter(started));
else { console.log("用法：node scripts/l10n.mjs export | pages <语言…> | check [语言…] | status"); process.exitCode = 1; }
