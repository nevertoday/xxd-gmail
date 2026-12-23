// 语言登记处，只有这一份。
//   SOURCE  源语言：src/data/ 和 src/pages/en/ 里直接写它，其他语言（含中文）都从它翻
//   ROOT    放在根路径的语言：简体中文。它还没翻好时，根路径临时跳到源语言（views/Root.astro、dist/_redirects），
//           npm run release 会被 scripts/check-release.mjs 拦住
// 一种语言翻好、审过以后把 live 改成 true：语言菜单、hreflang、站点地图、分享大图、全站检查同时带上它。没 live 的，线上哪里都看不到。
// 预览还没 live 的语言（逗号分隔几种）：L10N_FULL=zh npm run build
export const SOURCE = "en";
export const ROOT = "zh";
export const ALL_LANGS = [
  { code: "en", name: "English", html: "en", live: true },
  { code: "zh", name: "简体中文", html: "zh-CN", live: false },
  { code: "zh-hant", name: "繁體中文", html: "zh-Hant", live: false },
  { code: "ja", name: "日本語", html: "ja", live: false },
  { code: "ko", name: "한국어", html: "ko", live: false },
  { code: "de", name: "Deutsch", html: "de", live: false },
  { code: "fr", name: "Français", html: "fr", live: false },
  { code: "es", name: "Español", html: "es", live: false },
  { code: "pt", name: "Português", html: "pt-BR", live: false },
  { code: "ru", name: "Русский", html: "ru", live: false },
];
const PREVIEW = new Set((globalThis.process?.env?.L10N_FULL || "").split(",").map((x) => x.trim()).filter(Boolean));
/** 网站现在有的语言 */
export const LANGS = ALL_LANGS.filter((l) => l.live || PREVIEW.has(l.code));
export const isLive = (code) => LANGS.some((l) => l.code === code);
/** 根路径的语言（中文）有了没有 */
export const ROOT_LIVE = isLive(ROOT);
/** 要翻译的语言：除了源语言都是 */
export const TARGETS = ALL_LANGS.map((l) => l.code).filter((c) => c !== SOURCE);
/** 这种语言的页面放在哪个目录：根路径的语言在 src/pages/，其他在 src/pages/<语言>/ */
export const pagesDir = (code) => (code === ROOT ? "src/pages" : `src/pages/${code}`);
