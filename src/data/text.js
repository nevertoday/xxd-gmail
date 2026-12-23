// 按语言取字：界面文字、Wiki、常见问题、图示。英文直接用 src/data/ 里写的；其他语言按英文的结构叠上 src/l10n/<语言>/ 的译文，缺的键显示英文。
// TEMPLATES 是全部翻译单元：名字 → 英文模板。scripts/l10n.mjs 用它生成 src/l10n/en/、检查译文。加一个单元在这里加一行。
import { SOURCE } from "../l10n/langs.js";
import { load, overlay } from "../l10n/load.js";
import { navTemplate } from "./nav.js";
import { UI } from "./ui.js";
import { COPY } from "./copy.js";
import { WIKI, WIKI_GROUPS } from "./wiki.js";
import { FAQ } from "./faq.js";
import { FIGS } from "./figs.js";

/** Wiki 条目里和语言无关的字段：不进翻译模板 */
const WIKI_META = ["slug", "group", "see", "step", "howto", "todo"];
const wikiText = (w) => Object.fromEntries(Object.entries(w).filter(([k]) => !WIKI_META.includes(k)));

export const TEMPLATES = {
  ui: () => UI,
  copy: () => COPY,
  nav: navTemplate,
  wiki: () => ({ groups: Object.fromEntries(WIKI_GROUPS.map((g) => [g, g])), entries: Object.fromEntries(WIKI.map((w) => [w.slug, wikiText(w)])) }),
  faq: () => Object.fromEntries(FAQ.map((g) => [g.id, { title: g.title, items: g.items }])),
  figs: () => Object.fromEntries(Object.entries(FIGS).map(([id, f]) => [id, f.en])),
};

const cache = {};
const unit = (name, lang) => (cache[`${name}/${lang}`] ??= lang === SOURCE ? TEMPLATES[name]() : overlay(TEMPLATES[name](), load(lang, name)));

/** 界面文字：ui.js（各站通用）和 copy.js（这个站自己的话）合在一起 */
export const ui = (lang) => (cache[`all/${lang}`] ??= { ...unit("ui", lang), ...unit("copy", lang) });
/** 组名：英文组名就是键 */
export const wikiGroupName = (g, lang) => unit("wiki", lang).groups[g];
export const wikiFor = (lang) => WIKI.map((w) => ({ ...w, ...unit("wiki", lang).entries[w.slug] }));
export const faqFor = (lang) => FAQ.map((g) => ({ ...g, ...unit("faq", lang)[g.id] }));
export const figsFor = (lang) => unit("figs", lang);
/** 术语在某种语言里的名字和一句话解释 */
export const termOf = (k, lang) => unit("nav", lang).glossary[k];
