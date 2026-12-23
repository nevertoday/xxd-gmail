// 查译文和英文结构一不一样（node scripts/l10n.mjs check）。出错的地方写成「文件:行」或「文件 键路径」。
// 数据（src/l10n/<语言>/*.json）：键一样、数组一样长、{占位} 一样、不能空；链接个数和地址一样，站内 /en/X 写成这种语言的地址（中文是 /X）；
//   行内代码一字不差；和英文一字不差的整句（四个词以上）算没翻。
// 正文（MDX）：frontmatter 的键一样，layout / step / slug / lesson / checked 原样；import 一样；标题层级一样；组件按顺序一样
//   （Copy、Checkpoint、Fig、Tabs 的 id，Callout 的 type，Term 的 k）；每个 Term 都要写 text="…"；代码块、行内代码、链接同上；
//   正文里不能有裸的 < { }；<mark> 不比英文多；能编译。
// 汉字：中日文以外不能有汉字；日语里六个汉字以上却没有假名的句子算没翻干净；繁体里不能有只有简体才用的字，简体里不能有只有繁体才用的常见字。
// 除了俄语，不能用破折号。引号：不能有直引号；中文、日文用「」，德文用 „…“，不混进别的。
// 屏幕上的字（**加粗**）：照 docs/l10n/glossary/<语言>.md 里 On-screen names 那张表，一页里该有几个就有几个。表里没有的英文名要先补进表。
// 单独成行的 <mark>、<strong> 外面要套 <p>，不然和前后没有间距。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { compile } from "@mdx-js/mdx";
import { ROOT, isLive, pagesDir } from "../src/l10n/langs.js";
import { L10N_DIR } from "../src/l10n/load.js";
import { templates, pageUnits, shells, PAGE_DIRS } from "./l10n-units.mjs";
import { scan, sig, components, frontmatter } from "./l10n-mdx.mjs";

const HAN_RUN = /[\u3400-\u9fff\uf900-\ufaff]+/g, KANA = /[぀-ヿ]/;
const SIMP = /[这们个为时过说还对开关设见现间问题边从进远选连运长门发东车书习买话语请读写觉观让认记许论识译该详试误课调谁资输转软较达适递钟钱错键锁队阶际难顶项顺须预领频颜风飞验应带帮库广异张强录归总惯户护报择损换据无旧显术机权条来极构标样档检历测浏满灯灵热爱状独环电监盘码确离种积稳笔简类纪约级线组细终经结给统继续维编网联脑节获虽补装规视览计订讨访证评词贴费]/g;
const TRAD = /[這們個為時過說還對開關設見現間問題邊從進遠選連運長門發東車書習買話語請讀寫覺觀讓認記許論識譯該詳試誤課調誰資輸轉軟較達適遞鐘錢錯鍵鎖隊階際難頂項順須預領頻顏風飛驗應帶幫庫廣異張強錄歸總慣戶護報擇損換據無舊顯術機權條來極構標樣檔檢歷測瀏滿燈靈熱愛狀獨環電監盤碼確離種積穩筆簡類紀約級線組細終經結給統繼續維編網聯腦節獲雖補裝規視覽計訂討訪證評詞貼費]/g;
const flat = (s, n = 46) => { const t = String(s).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n) + "…" : t; };
const bare = (s) => String(s).replace(/`[^`]*`/g, " ").replace(/\]\([^)]*\)/g, "]").replace(/<[^>]+>/g, " ").replace(/https?:\/\/\S+/g, " ").replace(/\{\w+\}/g, " ");
/** 去掉代码、链接、占位以后还剩四个以上英文词：是一句要翻的话 */
const isProse = (s) => (bare(s).match(/[A-Za-z]{2,}/g) || []).length >= 4;
const codeSpans = (s) => [...String(s).matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const linksOf = (s) => [...String(s).matchAll(/\]\(([^)\s]+)\)|href="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
const count = (s, re) => (String(s).match(re) || []).length;
/** 多重集合差：a 里有、b 里没有的 */
const minus = (a, b) => { const left = [...b]; return a.filter((x) => { const i = left.indexOf(x); if (i < 0) return true; left.splice(i, 1); return false; }); };

const QUOTE = { zh: /["“”]/, "zh-hant": /["“”]/, ja: /["“”]/, de: /["”«»]/ };
/** 用词表里屏幕上的字：英文 → 这种语言（一格里可以用「 / 」写两种官方都用的写法） */
function screenNames(lang) {
  const p = `docs/l10n/glossary/${lang}.md`, t = existsSync(p) ? readFileSync(p, "utf8").split(/^## On-screen names.*$/m)[1] : "";
  return new Map([...(t ?? "").matchAll(/^\| ([^|]+?) \| ([^|]+?) \|/gm)].filter((m) => !/^(-+|English)$/.test(m[1])).map((m) => [m[1], m[2].split(" / ")]));
}
const boldOf = (s) => [...String(s).matchAll(/\*\*([^*\n]+)\*\*/g)].map((m) => m[1].trim());
function compareNames(en, tr, names) {
  const out = [], left = boldOf(tr);
  if (!names.size) return out;
  for (const n of boldOf(en)) {
    const want = names.get(n);
    if (!want) { out.push(`用词表的 On-screen names 里没有「${n}」`); continue; }
    const i = left.findIndex((x) => want.includes(x));
    if (i < 0) out.push(`on-screen name **${n}** 要写成 **${want.join("** 或 **")}**`); else left.splice(i, 1);
  }
  return [...out, ...left.map((x) => `多出来的加粗 **${x}**：屏幕上没有这个字，或者写法和用词表不一样`)];
}

/** 一段译文的用字：空、破折号、引号、汉字 */
function wording(tr, en, lang) {
  const out = [], s = String(tr);
  const slots = /\[\[[^\[\]]+\]\]/g;
  if (count(en, slots) !== count(s, slots)) out.push(`[[…]] 的空有 ${count(s, slots)} 个，英文是 ${count(en, slots)} 个`);
  const dash = s.search(/—|\s–\s/);
  if (lang !== "ru" && dash >= 0) out.push(`有破折号：${flat(s.slice(Math.max(0, dash - 20)))}`);
  const words = s.replace(/`[^`]*`/g, "").replace(/<[^>]*>/g, ""), q = words.match(QUOTE[lang] ?? /"/) ?? words.match(/(?<=\p{L})'(?=\p{L})/u);
  if (q) out.push(`引号或撇号写法不对（${q[0]}）：${flat(words.slice(Math.max(0, q.index - 15)), 36)}`);
  const han = lang === "zh-hant" ? s.match(SIMP) : lang === "zh" ? s.match(TRAD)
    : lang === "ja" ? s.split(/[。！？\n]/).filter((x) => count(x, /[㐀-鿿]/g) >= 6 && !KANA.test(x)).map((x) => flat(x, 24))
    : s.match(HAN_RUN);
  if (han?.length) out.push(`${lang === "zh-hant" ? "有简体字" : lang === "zh" ? "有繁体字" : "有没翻的中文"}：${[...new Set(han)].slice(0, 8).join("、")}`);
  return out;
}
/** 站内链接在这种语言里的写法：/en/guide/ → /ja/guide/，中文是 /guide/ */
const localize = (u, lang) => (u.startsWith("/en/") ? (lang === ROOT ? u.slice(3) : `/${lang}${u.slice(3)}`) : u);
/** 比两组链接。官方帮助页可以把 hl=en 换成这种语言，不算不同 */
const norm = (u) => u.replace(/([?&])hl=[\w-]+/, "$1hl=");
function compareLinks(en, tr, lang) {
  const want = en.map((u) => norm(localize(u, lang))), got = tr.map(norm);
  return [...minus(want, got).map((u) => `少了链接 ${u}`), ...minus(got, want).map((u) => `多了或写错的链接 ${u}`)];
}

class Report {
  constructor(lang) { this.lang = lang; this.names = screenNames(lang); this.full = isLive(lang); this.errors = []; this.missing = []; this.same = new Map(); }
  err(where, msg) { this.errors.push(`${where}：${msg}`); }
  miss(where) { if (this.full) this.err(where, "缺"); else this.missing.push(where); }
  /** 和英文一字不差：同一个文件只列前 3 处 */
  untranslated(file, where, what) { const n = (this.same.get(file) ?? 0) + 1; this.same.set(file, n); if (n <= 3) this.err(where, `${what}和英文一字不差，还没翻`); }
  finish() { for (const [f, n] of this.same) if (n > 3) this.err(f, `还有 ${n - 3} 处和英文一字不差`); }
}

function walkData(R, file, en, tr, path) {
  const at = `${file} ${path || "（整个文件）"}`;
  if (tr === undefined || tr === null || (typeof en === "string" && en.trim() && typeof tr === "string" && !tr.trim())) return R.miss(at);
  if (Array.isArray(en)) {
    if (!Array.isArray(tr) || tr.length !== en.length) return R.err(at, `应该是 ${en.length} 项的数组`);
    return en.forEach((e, i) => walkData(R, file, e, tr[i], `${path}[${i}]`));
  }
  if (en && typeof en === "object") {
    if (typeof tr !== "object" || Array.isArray(tr)) return R.err(at, "应该是对象");
    for (const k of Object.keys(tr)) if (!(k in en)) R.err(`${file} ${path ? path + "." : ""}${k}`, "英文模板里没有这个键");
    return Object.keys(en).forEach((k) => walkData(R, file, en[k], tr[k], path ? `${path}.${k}` : k));
  }
  if (typeof en !== typeof tr) return R.err(at, `应该是 ${typeof en}`);
  if (typeof en !== "string") { if (tr !== en) R.err(at, `应该和英文一样：${en}`); return; }
  const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join(" ");
  if (ph(en) !== ph(tr)) R.err(at, `占位不一样：英文 ${ph(en) || "没有"}，这里 ${ph(tr) || "没有"}`);
  for (const p of [...compareLinks(linksOf(en), linksOf(tr), R.lang), ...compareNames(en, tr, R.names), ...wording(tr, en, R.lang)]) R.err(at, p);
  const lost = minus(codeSpans(en), codeSpans(tr));
  if (lost.length) R.err(at, `行内代码要原样保留：${lost.join("、")}`);
  if (tr === en && isProse(en)) R.untranslated(file, at, "");
}

const FM_LITERAL = ["layout", "step", "slug", "lesson", "checked"];
/** 组件里要原样照抄的属性；其余的字符串都是要翻的 */
const LITERAL = ["id", "type", "k", "answer", "group"];
async function checkPage(R, rel) {
  const lang = R.lang, file = `${pagesDir(lang)}/${rel}`, at = (line) => `${file}:${line ?? 1}`;
  const enSrc = readFileSync(`src/pages/en/${rel}`, "utf8"), trSrc = readFileSync(file, "utf8");
  if (trSrc === enSrc) return R.err(at(1), "还是英文原样");
  const E = scan(enSrc), T = scan(trSrc), fmLen = frontmatter(trSrc).offset;
  try { await compile("\n".repeat(trSrc.slice(0, fmLen).split("\n").length - 1) + trSrc.slice(fmLen)); } catch (e) { R.err(at(e.line ?? e.place?.line ?? e.place?.start?.line), `编译不过：${String(e.reason ?? e.message).split("\n")[0]}`); }
  for (const k of E.fm.keys()) if (!T.fm.has(k)) R.err(at(1), `frontmatter 缺 ${k}`);
  for (const [k, v] of T.fm) {
    const e = E.fm.get(k)?.value;
    if (e === undefined) { R.err(at(v.line), `frontmatter 多了 ${k}`); continue; }
    if (v.yaml) R.err(at(v.line), `frontmatter ${k} 的值${v.yaml}`);
    if (FM_LITERAL.includes(k)) { if (v.value !== e) R.err(at(v.line), `frontmatter ${k} 要和英文一样：${e}`); continue; }
    if (v.value === e && isProse(e)) R.untranslated(file, at(v.line), `frontmatter ${k} `);
    for (const p of wording(v.value, e, lang)) R.err(at(v.line), `frontmatter ${k} ${p}`);
  }
  if ([...new Set(E.imports)].sort().join() !== [...new Set(T.imports)].sort().join()) R.err(at(1), `import 要和英文一样：${E.imports.join(" ")}`);
  const lv = (r) => r.headings.map((h) => h.level).join(",");
  if (lv(E) !== lv(T)) R.err(at(T.headings[0]?.line), `标题层级和英文不一样（英文 ${lv(E)}；这里 ${lv(T)}）`);

  const ce = components(E), ct = components(T), noTerm = (c) => c.filter((t) => t.name !== "Term"), se = noTerm(ce), st = noTerm(ct);
  const first = Array.from({ length: Math.max(se.length, st.length) }).findIndex((_, i) => !se[i] || !st[i] || sig(se[i]) !== sig(st[i]));
  if (first >= 0) R.err(at(st[first]?.line ?? st.at(-1)?.line), `组件顺序和英文不一样：第 ${first + 1} 个英文是 ${se[first] ? sig(se[first]) : "（没有了）"}，这里是 ${st[first] ? sig(st[first]) : "（没有了）"}`);
  const terms = (c) => c.filter((t) => t.name === "Term");
  for (const t of terms(ct)) if (!t.attrs.some((a) => a.name === "text")) R.err(at(t.line), `${sig(t)} 没写 text，页面上会显示英文`);
  for (const [a, b, w] of [[ce, ct, "少了"], [ct, ce, "多了"]]) { const d = minus(terms(a).map(sig), terms(b).map(sig)); if (d.length) R.err(at(1), `${w} ${d.join(" ")}`); }
  se.slice(0, first < 0 ? se.length : first).forEach((e, i) => {
    const t = st[i], names = (x) => x.attrs.map((a) => a.name).sort().join(" ");
    if (names(e) !== names(t)) return R.err(at(t.line), `${sig(t)} 的属性要和英文一样：${names(e)}`);
    for (const a of e.attrs) {
      const b = t.attrs.find((x) => x.name === a.name), where = `${sig(t)} 的 ${a.name}`;
      if (LITERAL.includes(a.name)) { if (b.value !== a.value) R.err(at(t.line), `${where} 要和英文一样：${a.value}`); continue; }
      if (a.strings.length !== b.strings.length) { R.err(at(t.line), `${where} 有 ${b.strings.length} 项，英文是 ${a.strings.length} 项`); continue; }
      a.strings.forEach((s, j) => {
        if (b.strings[j] === s && isProse(s)) R.untranslated(file, at(t.line), `${where} `);
        for (const p of wording(b.strings[j], s, lang)) R.err(at(t.line), `${where} ${p}`);
      });
    }
  });

  if (E.fences.map((f) => f.body).join("\0") !== T.fences.map((f) => f.body).join("\0")) R.err(at(T.fences[0]?.line), "代码块要和英文一样");
  const lost = [...new Set(minus(E.code.map((c) => c.text), T.code.map((c) => c.text)))];
  if (lost.length) R.err(at(1), `行内代码要原样保留：${lost.join("、")}`);
  for (const p of compareLinks(E.links.map((l) => l.url), T.links.map((l) => l.url), lang)) R.err(at(1), p);
  for (const b of T.bare) R.err(at(b.line), `正文里有裸的 ${b.ch}`);
  for (const p of compareNames(enSrc, trSrc, R.names)) R.err(at(1), p);
  trSrc.split("\n").forEach((l, i) => { if (/^<(mark|strong)>.*<\/\1>$/.test(l)) R.err(at(i + 1), `单独成行的 <mark> 或 <strong> 外面要套 <p>：${flat(l, 30)}`); });
  const marks = (r) => r.tags.filter((t) => t.name === "mark" && !t.closing).length;
  if (marks(T) > marks(E)) R.err(at(1), `有 ${marks(T)} 处 <mark>，英文是 ${marks(E)} 处`);
  const enParas = new Set(E.paragraphs.map((p) => p.raw));
  for (const p of T.paragraphs) {
    if (enParas.has(p.raw) && isProse(p.text)) R.untranslated(file, at(p.line), `这一段（${flat(p.raw, 30)}）`);
    for (const w of wording(p.text, "", lang)) R.err(at(p.line), w);
  }
}

export async function check(langs) {
  const tpl = templates(), pages = pageUnits();
  let bad = 0;
  // src/l10n/en/ 是交给翻译的模板，要和源数据一致
  const stale = Object.entries(tpl).filter(([u, v]) => { const p = join(L10N_DIR, "en", `${u}.json`); return !existsSync(p) || readFileSync(p, "utf8") !== JSON.stringify(v, null, 2) + "\n"; }).map(([u]) => u);
  if (stale.length) { bad++; console.log(`✗ 英文模板过期了（${stale.join("、")}）：跑 node scripts/l10n.mjs export`); }
  else console.log(`✓ 英文模板是最新的（${Object.keys(tpl).length} 个文件，正文 ${pages.length} 篇）${langs.length ? "" : "；还没有译文"}`);
  for (const lang of langs) {
    const R = new Report(lang);
    let units = 0, have = 0;
    for (const [unit, en] of Object.entries(tpl)) {
      const file = `src/l10n/${lang}/${unit}.json`;
      if (!existsSync(file)) { R.miss(file); continue; }
      units++;
      let tr;
      try { tr = JSON.parse(readFileSync(file, "utf8")); } catch (e) { R.err(file, `不是合法的 JSON：${e.message}`); continue; }
      walkData(R, file, en, tr, "");
    }
    if (existsSync(join(L10N_DIR, lang))) for (const f of readdirSync(join(L10N_DIR, lang))) if (f.endsWith(".json") && !f.startsWith("._") && !tpl[f.slice(0, -5)]) R.err(`src/l10n/${lang}/${f}`, "英文模板里没有这个文件");
    await Promise.all(pages.map(async (rel) => { if (!existsSync(`${pagesDir(lang)}/${rel}`)) return R.miss(`${pagesDir(lang)}/${rel}`); have++; await checkPage(R, rel); }));
    for (const [f, s] of Object.entries(shells(lang))) if (!existsSync(f)) R.miss(f); else if (readFileSync(f, "utf8") !== s) R.err(f, "页面外壳过期了（node scripts/l10n.mjs pages）");
    for (const d of PAGE_DIRS) if (existsSync(`${pagesDir(lang)}/${d}`)) for (const f of readdirSync(`${pagesDir(lang)}/${d}`)) if (f.endsWith(".mdx") && !f.startsWith("._") && !pages.includes(`${d}/${f}`)) R.err(`${pagesDir(lang)}/${d}/${f}`, "英文没有这一篇");
    R.finish();
    bad += R.errors.length;
    const head = `${lang}（${R.full ? "live 或预览" : "在翻"}）：数据 ${units}/${Object.keys(tpl).length}，正文 ${have}/${pages.length}`;
    const miss = R.missing.length ? `；还缺 ${R.missing.length} 处，如 ${R.missing.slice(0, 3).join("；")}` : "";
    const max = +(process.env.L10N_MAX || 200);
    console.log(R.errors.length ? `✗ ${head}，${R.errors.length} 处要改${miss}\n${R.errors.slice(0, max).map((e) => `  ✗ ${e}`).join("\n")}` : `✓ ${head}${miss || "，齐了"}`);
  }
  return bad ? 1 : 0;
}
