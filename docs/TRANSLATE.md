# Translation brief

维护的人看最后一节。上面给翻译的人（多半是模型）看，用英文写。

---

This is an unofficial beginner's guide to Gmail and the Google Account behind it. **English is the only source.** Every other language, Chinese included, is translated from the English.

## Who reads it

People who are not technical: they read and send mail, and have never opened a security setting. Write the way a patient friend explains it, in the everyday language of a native speaker. Not word for word.

## Voice

- ja です／ます, ko 해요체, zh and zh-hant 你, es tú, pt (Brazil) você, fr vous, de du, ru вы.
- Short sentences and plain words. No marketing, no jokes, no fear.
- Same facts, steps, numbers and warnings as the source. Add nothing, drop nothing. "May", "might" and "can" are facts: keep the doubt.
- Speak as this site, never as Google.
- No em dashes (—), except where Russian grammar needs one.
- Never give a person a gender the source doesn't state.

## Names of buttons

Text in **bold** is what the reader sees on the screen. Don't translate it yourself. Open the same Google help page in your language (change `hl=en` in the address, for example `hl=ja`) and use the words Google uses there. The addresses are in [SOURCES.md](./SOURCES.md). If the page isn't available in your language, keep the English.

## Never change

- Inline code, addresses, `{placeholders}`, the values of `id`, `k`, `type`, `answer`, `slug`, `layout`, `checked`, and `import` lines.
- Product names: Gmail, Google, YouTube, Android, iPhone, Chrome.
- The number and order of headings, components, list items and links.
- `[[…]]` in text to copy: keep the brackets, translate the words inside.

## Do change

- Links inside the site: `/en/…` becomes `/<lang>/…`. For Simplified Chinese it becomes `/…`, with no language part. A link's text is the title of that page in your language (`nav.json`, `wiki.json`).
- `hl=en` in links to Google's help pages becomes your language.
- Every `<Term k="…" />` gets `text="…"` with your word, in the form the sentence needs.
- A frontmatter value that contains `: ` or starts with a quote or bracket goes in double quotes.

## Files

| Yours | Template |
| --- | --- |
| `src/l10n/<lang>/{ui,copy,nav,wiki,faq,figs}.json` | the same names in `src/l10n/en/` |
| `src/pages/<lang>/{start,guide,howto}/*.mdx` (Simplified Chinese: `src/pages/{start,guide,howto}/`) | `src/pages/en/…` |

Order: the term list `docs/l10n/glossary/<lang>.md` first, then `nav.json`, then the rest.

---

## 维护的人怎么做

1. 英文改过先跑 `node scripts/l10n.mjs export`。`src/l10n/en/` 不手改。
2. 开始一种语言：`node scripts/l10n.mjs pages <语言>` 生成页面外壳。语言已经登记在 `src/l10n/langs.js`，`live` 先不动，翻了一半也可以提交，线上看不到。
3. `node scripts/l10n.mjs check <语言>` 查到干净，`status` 看进度。
4. `L10N_FULL=<语言> npm run build && OG_PENDING=1 L10N_FULL=<语言> npm run check` 预览成 live 的样子，再用浏览器看亮暗、1440 和 400 宽。
5. 对照英文通读一遍，把 `live` 改成 `true`，跑 `npm run og`，再 build、check。
6. 中文第一个翻：它在根路径，没有它不能发布。
