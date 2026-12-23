// 站点导航的公用函数：语言、链接、取字。内容清单在 outline.js（三课、步骤、How-to、术语），这里不放任何一个站自己的东西。
// 源语言是英文（src/l10n/langs.js 的 SOURCE）：outline.js 里 x.title 就是英文；其他语言叠在 x.<语言> 上，用 t(x, key, lang) 取。
// 网址：简体中文在根路径，英文在 /en/，其他语言在 /<语言>/，slug 都相同。
import { existsSync } from "node:fs";
import { join } from "node:path";
import { load, overlay } from "../l10n/load.js";
import { SOURCE, ROOT, ROOT_LIVE, ALL_LANGS, LANGS, TARGETS, isLive, pagesDir } from "../l10n/langs.js";
import { SITE } from "./site.js";
import { LESSONS, STEPS, HOWTO, GLOSSARY } from "./outline.js";

export { LANGS, ROOT, ROOT_LIVE, SOURCE, LESSONS, STEPS, HOWTO, GLOSSARY, SITE };

const BASE = (import.meta.env?.BASE_URL || "/").replace(/\/$/, "");
const PREFIX_RE = new RegExp(`^/(${ALL_LANGS.map((l) => l.code).filter((c) => c !== ROOT).join("|")})(?=/|$)`);
/** 路径开头写的语言（/en/、/ja/……）；没有前缀是 null，也就是根路径的语言 */
export const prefixOf = (pathname = "") => pathname.slice(BASE.length).match(PREFIX_RE)?.[1] ?? null;
/** 当前页面的语言。根路径是中文；中文还没翻好时，根路径只有一个跳转页和 404，按英文处理 */
export const langOf = (pathname = "") => prefixOf(pathname) ?? (ROOT_LIVE ? ROOT : SOURCE);
export const langInfo = (lang) => ALL_LANGS.find((l) => l.code === lang) ?? ALL_LANGS[0];
/** 句子之间、标点后面不空格的语言：中文、日文 */
export const noSpace = (lang) => /^(zh|ja)/.test(lang);
/** 去掉子路径和语言前缀以后的站内路径：/en/guide/1-sign-up/ → /guide/1-sign-up/ */
export const stripLang = (pathname = "") => (pathname.slice(BASE.length) || "/").replace(PREFIX_RE, "") || "/";
/** 站内链接：部署在子路径时自动加前缀；根路径的语言不加语言段 */
export const link = (path, lang = ROOT) => `${BASE}${lang === ROOT ? "" : "/" + lang}${path}`;
/** 静态文件的地址（没有语言段） */
export const file = (path) => `${BASE}${path}`;
/** 这种语言有没有这一页（path 不带语言前缀）。课、教程、How-to 要那篇 MDX 在；其余页面由数据生成，都有 */
export const hasPage = (lang, path) => {
  if (!isLive(lang)) return false;
  const m = path.match(/^\/(start|guide|howto)\/([^/]+)\/$/);
  return m ? existsSync(join(process.cwd(), pagesDir(lang), m[1], `${m[2]}.mdx`)) : true;
};
/** 链到一页：这种语言有这一页就用它，没有（英文新加的一篇还没翻）就用英文版 */
export const href = (path, lang) => link(path, hasPage(lang, path) ? lang : SOURCE);
/** 同一页在另一种语言里的地址：那种语言没有这一页，就去它的首页 */
export const langHref = (pathname, target) => {
  const rel = stripLang(pathname);
  return /\/404\/?$/.test(rel) || !hasPage(target, rel) ? link("/", target) : link(rel, target);
};
/** 取某个对象在当前语言下的字段：先找 x[lang][key]，没有就用英文 */
export const t = (x, key, lang) => (lang === SOURCE ? x[key] : x[lang]?.[key] ?? x[key]);

export const REPO_PUBLIC = SITE.repoPublic;
export const REPO = SITE.repo;
export const AUTHOR_X = SITE.author;
/** 提问去哪里 */
export const ASK = REPO_PUBLIC ? `${REPO}/issues` : AUTHOR_X;

export const lessonHref = (s, lang) => href(`/start/${s.slug}/`, lang);
export const stepHref = (s, lang) => href(`/guide/${s.slug}/`, lang);
export const howtoHref = (slug, lang) => href(`/howto/${slug}/`, lang);
export const wikiHref = (slug, lang) => href(`/wiki/${slug}/`, lang);

const text = ({ title, minutes, sum }) => ({ title, ...(minutes && { minutes }), sum });
/** 翻译模板（src/l10n/en/nav.json）：三课、教程每一步、How-to 的组名和每篇的标题与一句话、术语的名字和解释 */
export const navTemplate = () => ({
  lessons: Object.fromEntries(LESSONS.map((s) => [s.slug, text(s)])),
  steps: Object.fromEntries(STEPS.map((s) => [s.slug, text(s)])),
  howtoGroups: Object.fromEntries(HOWTO.map((g) => [g.id, g.group])),
  howto: Object.fromEntries(HOWTO.flatMap((g) => g.items).map((h) => [h.slug, text(h)])),
  glossary: Object.fromEntries(Object.entries(GLOSSARY).map(([k, { label, tip }]) => [k, { label, tip }])),
});
// 译文叠到各条目的 <语言>: {} 上（缺的键用英文），t(x, key, lang) 就能取到
const EN = navTemplate();
for (const code of TARGETS) {
  const n = load(code, "nav");
  if (!n) continue;
  const u = overlay(EN, n);
  for (const s of LESSONS) s[code] = u.lessons[s.slug];
  for (const s of STEPS) s[code] = u.steps[s.slug];
  for (const g of HOWTO) { g[code] = { group: u.howtoGroups[g.id] }; for (const it of g.items) it[code] = u.howto[it.slug]; }
  for (const [k, g] of Object.entries(GLOSSARY)) g[code] = u.glossary[k];
}
/** How-to 拉平成一列；grp 是所在的组（组名用 t(h.grp, "group", lang) 取） */
export const HOWTO_FLAT = HOWTO.flatMap((g) => g.items.map((i) => ({ ...i, grp: g })));
