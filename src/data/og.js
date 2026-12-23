// 分享大图（og:image）：每张卡一条，path 是它在 public/ 下的路径，query 是填进 tools/og.html 的参数。
// 每种语言：全站一张，每课、每步、每篇 How-to、每个 Wiki 条目各一张，都是 1280×640 的 JPG，放在 public/og/<语言>/。
// 英文全站那张另存一份 PNG 到 assets/social.png，以后给 GitHub 仓库的 Social preview 用。
// 带 todo 的（还没写好）不截。tools/build_og.mjs 照这张表截图（npm run og），scripts/check-site.mjs 照它查卡在不在、是不是最新。
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LANGS, LESSONS, STEPS, HOWTO_FLAT, SOURCE, t } from "./nav.js";
import { ui, wikiFor, wikiGroupName } from "./text.js";
import { fmt } from "../l10n/load.js";
import { plain } from "../lib/md.js";
import { curl } from "../lib/quotes.js";

export const OG_SIZE = { width: 1280, height: 640 };
export const siteOg = (lang) => `/og/${lang}/site.jpg`;
/** section 是 start / guide / howto / wiki，slug 是文件名 */
export const pageOg = (section, slug, lang) => `/og/${lang}/${section}/${slug}.jpg`;

// 图里用到的两个文件的指纹：标志或右边那张画换了，所有卡都要重截
const art = createHash("sha256").update(readFileSync(join(process.cwd(), "public/favicon.svg"))).update(readFileSync(join(process.cwd(), "tools/og-art.svg"))).digest("hex").slice(0, 8);
function langCards(lang) {
  const U = ui(lang), C = U.og;
  const nice = (q) => (lang === "en" ? Object.fromEntries(Object.entries(q).map(([k, v]) => [k, curl(v)])) : q);
  const card = (path, query, copies = []) => ({ path, copies, query: { ...nice(query), lang, brand: U.brand.name, v: art } });
  const page = (section, x, group) => card(pageOg(section, x.slug, lang), { kind: "page", title: t(x, "title", lang), one: t(x, "sum", lang), group });
  const ready = (list) => list.filter((x) => !x.todo);
  return [
    card(siteOg(lang), { kind: "site", l1: C.l1, l2: C.l2, sub: C.sub }, lang === SOURCE ? [{ path: "assets/social.png" }] : []),
    ...ready(LESSONS).map((s, _, a) => page("start", s, fmt(U.lesson.eyebrow, { n: s.n, total: a.length }))),
    ...ready(STEPS).map((s, _, a) => page("guide", s, fmt(U.guide.eyebrow, { n: s.n, last: a.at(-1).n }))),
    ...ready(HOWTO_FLAT).map((h) => page("howto", h, `${U.howto.name} · ${t(h.grp, "group", lang)}`)),
    ...ready(wikiFor(lang)).map((w) => card(pageOg("wiki", w.slug, lang), { kind: "page", title: w.title, one: plain(w.one), group: `${U.site.wiki} · ${wikiGroupName(w.group, lang)}` })),
  ];
}
export const OG_CARDS = LANGS.map((l) => l.code).flatMap(langCards);
