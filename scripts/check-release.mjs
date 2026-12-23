// 发布前的最后一关（npm run release 会跑）。平时开发不跑它：这里拦的是「还不能上线」，不是「写错了」。
import { ROOT, ROOT_LIVE, LANGS, ALL_LANGS } from "../src/l10n/langs.js";
import { LESSONS, STEPS, HOWTO_FLAT } from "../src/data/nav.js";
import { WIKI } from "../src/data/wiki.js";
const stop = [];
if (!ROOT_LIVE) stop.push(`根路径的语言（${ROOT}，简体中文）还没有：先翻好、审过，再在 src/l10n/langs.js 里把它的 live 改成 true`);
if (process.env.L10N_FULL) stop.push("带着 L10N_FULL 构建的是预览，不能发布");
if (process.env.OG_PENDING) stop.push("带着 OG_PENDING，分享大图没有查");
if (LANGS.length !== ALL_LANGS.filter((l) => l.live).length) stop.push("语言清单和 live 对不上");
for (const x of [...LESSONS, ...STEPS, ...HOWTO_FLAT, ...WIKI]) if (x.todo) stop.push(`还没写好：${x.slug}`);
console.log(stop.length ? `✗ 还不能发布\n  ${stop.join("\n  ")}` : "✓ 可以发布");
process.exitCode = stop.length ? 1 : 0;
