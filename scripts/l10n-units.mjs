// 要翻译的东西有哪些（scripts/l10n.mjs 和 l10n-check.mjs 共用）：数据单元（src/data/text.js 的 TEMPLATES）、正文 MDX、不含文字的页面外壳。
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { TEMPLATES } from "../src/data/text.js";
import { LESSONS, STEPS, HOWTO_FLAT } from "../src/data/nav.js";
import { ROOT, pagesDir } from "../src/l10n/langs.js";

/** 全部数据单元的英文模板，从源数据现算，不读 src/l10n/en/ */
export const templates = () => Object.fromEntries(Object.entries(TEMPLATES).map(([k, f]) => [k, f()]));
export const PAGE_DIRS = ["start", "guide", "howto"];
const todo = new Set([...LESSONS, ...STEPS, ...HOWTO_FLAT].filter((x) => x.todo).map((x) => x.slug));
/** 要翻的正文（相对 src/pages/en/），还没写好的不算 */
export const pageUnits = () => PAGE_DIRS.filter((d) => existsSync(`src/pages/en/${d}`)).flatMap((d) => readdirSync(`src/pages/en/${d}`).filter((f) => f.endsWith(".mdx") && !f.startsWith("._") && !todo.has(f.slice(0, -4))).sort().map((f) => `${d}/${f}`));

/** 页面外壳：没有文字，各语言和 src/pages/en/ 下的一字不差。根路径的首页和 404 是常驻的（中文没好时要跳转），不从这里生成 */
const ALL = ["index.astro", "404.astro", "wiki/[slug].astro", "[section]/index.astro"];
export const shells = (lang) => Object.fromEntries(ALL.filter((f) => lang !== ROOT || f.includes("/")).map((f) => [`${pagesDir(lang)}/${f}`, readFileSync(`src/pages/en/${f}`, "utf8")]));
