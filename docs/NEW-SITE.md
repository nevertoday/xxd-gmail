# 用这份骨架开一个新站

适合「教普通人用某个产品」的站：三课、完整教程、How-to、Wiki、常见问题、搜索、多语言、分享大图。源语言是英文，其他语言（含中文）都从英文翻。

## 取一份

```bash
git -C ../xxd-gmail archive <骨架的提交号> | tar x -C <新目录>
cd <新目录> && npm install
```

如果新目录里已经有写好的 `src/`、`docs/`、`README.md`、`LICENSE`、`.gitignore`，先把它们挪到旁边，解开骨架，再照下面的表把内容放回去。

## 要改的地方

| 文件 | 改什么 |
| --- | --- |
| `src/data/site.js` | 站名 `key`、域名、端口、仓库地址、核对日期、官方链接 |
| `src/data/copy.js` | 这个站自己的话：名字、首页、页脚、求助那段话、提问卡片、大图上的字。整份重写，键不变。`officials` 的键要和 `site.js` 的一样 |
| `src/data/outline.js` | 有哪些课、步骤、How-to，和术语 |
| `src/data/wiki.js`、`faq.js`、`figs.js` | 内容 |
| `src/pages/en/{start,guide,howto}/*.mdx` | 正文，文件名就是 `outline.js` 里的 slug |
| `src/views/Home.astro` 的 `HERO` | 首页用 `figs.js` 里的哪张图 |
| `public/favicon.svg` | 标志。只有这一份，顶栏和大图都读它。白色的部分写 `class="f"` |
| `tools/og-art.svg` | 分享大图右边那张画 |
| `docs/SOURCES.md` | 每句事实的出处 |
| `docs/words.json` | 不该出现的说法、例子里可以写的邮箱 |
| `package.json`、`package-lock.json` | `name`、`description`、`dev` 和 `preview` 的端口。改完名字跑一次 `npm install` |
| `wrangler.jsonc` | `name`（`<key>-site`）和域名 |
| `README.md`、`docs/MAINTAINING.md`、`docs/TRANSLATE.md` | 产品名和这个站自己的说明 |

其余文件不写产品的名字，不用改：`src/data/ui.js`（通用界面字）、`nav.js`、`text.js`、`og.js`、`src/l10n/langs.js`、`src/layouts/`、`src/components/`、`src/views/`、`scripts/`、`tools/og.html`、`tools/build_og.mjs`、`public/site.css`、`public/site.js`。
这些地方修了毛病，几个站都要一起改。

名字、域名、端口三处对不上时，`npm run check` 会说。

## 内容已经写好了怎么接

照 xxd-three 的格式写过英文内容的，差别只有这些：

| 原来 | 现在 |
| --- | --- |
| `nav.js` 里的 `LESSONS`、`STEPS`、`HOWTO`、`GLOSSARY` | 挪到 `outline.js`，别的（`HOWTO_FLAT`、`CHECKED`）不要 |
| `ui.js` 里自己的话 | 挪到 `copy.js`。`site.brand`、`desc`、`searchPh`、`foot` → `brand`；`home`、`faq`、`contact` 同名；`askAgent` → `askHelp`；`wikiEntry.like`、`here` → `wiki`；`site.repos` 和 `home.official` 合成 `officials`；`home.ctaLesson`、`ctaNote` → `ctaMore`、`note`。通用的界面字用骨架的 `ui.js` |
| `<产品>.js` 里的官方地址、`CHECKED` | 进 `site.js` 的 `officials`、`checked` |
| `figs.js` 的 `FIG_UI`、`LESSON_FIGS` | 不要，只留 `FIGS`。字段不变：`type`、`base`、`en`。画法有 compare、anatomy、stack、flow、ladder、hub、mail |
| `wiki.js`、`faq.js` 的 `WIKI_CHECKED`、`FAQ_CHECKED` | 不要。其余原样能用 |
| MDX 里的 `../../../layouts/`、`../../../components/` | `@/layouts/`、`@/components/`。中文页放得浅一层，用 `@/` 才能照抄 |
| `Cmd`、`Reply`、`Shot`、`Annot`、`Stage` | 没有了。要用的话从 xxd-three 拿组件和对应的样式，再登记到 `scripts/l10n-mdx.mjs` 的 `COMPONENTS` |

MDX 的引用可以一次改完：

```bash
perl -pi -e 's#^layout: \.\./\.\./\.\./(layouts/\S+)#layout: "\@/$1"#; s#"\.\./\.\./\.\./components/#"\@/components/#' src/pages/en/{start,guide,howto}/*.mdx
```

检查点的 id 固定是 `lesson-<n>`、`guide-<n>`、How-to 的 slug，首页和侧栏的「做完了」靠它。`checked` 写成加引号的日期。

引号照旧写直的（`"`、`'`），构建时 `scripts/quotes.mjs` 把英文页统一变弯，代码和要复制的话不动。其他语言的引号由译文自己写。

## 走通

```bash
node scripts/l10n.mjs export     # 英文改了就跑，生成给翻译用的模板
npm run og                       # 分享大图，要有 Google Chrome
npm run build && npm run check
npm run dev                      # 用完关掉
```

- 用 `rg -i '<旧产品名>' --glob '!public/xxd' --glob '!package-lock.json'` 确认没有残留。
- 把 `src/l10n/en/` 和 `public/og/` 重新生成，不要沿用旧站的。
- UI Kit 在 `../xxd-ui-kit` 里跑 `pnpm xxd status <目录>` 看是不是最新，`pnpm xxd sync <目录>` 更新。`public/xxd/` 不是 MIT，LICENSE 和 README 里那句说明要留着。

## 中文没翻好之前

`src/l10n/langs.js` 里 `zh` 的 `live` 是 `false`。这时语言菜单、站点地图、hreflang 只有英文，根路径临时跳到 `/en/`（线上靠 `dist/_redirects`，302），`npm run release` 会停下来说中文还没有。翻好以后改成 `true`，这些一起变过来，别的不用动。
