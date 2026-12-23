# 维护说明

Gmail 新手站，写给不懂技术、只会收发邮件的人。**非官方**：和 Google 没有关系，不用它的标志，不替它说话。首页、页脚、README 都写明。

骨架从 xxd-three 来，去掉了 3D 的部分，源语言换成了英文。别的站照用见 [NEW-SITE.md](./NEW-SITE.md)。

## 硬规矩

1. **事实只来自 Google 的官方页面**，逐条记进 [SOURCES.md](./SOURCES.md)。别的网站和论坛只能当线索。查不到官方依据的不写。
2. **没有登录过任何账号**。按钮名照官方帮助页写，页面注明核对日期。不写「我们试过」。
3. 会变的数字（价格、限额）只说去哪查。
4. 不教假地址、借来或买来的身份和账号、接码平台、伪装位置。讲清风险和正规做法。
5. 不出现真实的邮箱、电话、姓名。例子里能用的邮箱在 `words.json`。
6. 示意图用 `Fig` 自己画，不放仿官方界面的截图。

## 哪些字在哪

| 要改的 | 在哪 |
| --- | --- |
| 名字、域名、端口、官方链接、全站核对日期 | `src/data/site.js` |
| 首页、页脚、求助那段话 | `src/data/copy.js` |
| 通用界面字（各站一样） | `src/data/ui.js` |
| 有哪些页、标题、一句话、术语 | `src/data/outline.js` |
| Wiki、常见问题、图示 | `src/data/wiki.js`、`faq.js`、`figs.js` |
| 正文 | `src/pages/en/{start,guide,howto}/` |

都直接写英文。改完跑 `node scripts/l10n.mjs export` 更新翻译模板；有译文以后，同一次把各语言那一句也改掉。只改了字、结构没变的，检查脚本看不出来，要照 `git diff` 自己找。

新加的条目还没写好时带 `todo: true`，整站哪里都不出现。

## 写作规矩

1. 一页一件事。先讲不这么做会出什么事，再讲怎么做，说清会看到什么。
2. 用 you，短句，常用词。英文是唯一的源文，要好翻：不用双关、俚语、省略太多的说法，不用破折号。
3. 新词第一次出现用 `<Term k="…" />` 或当场解释。
4. **加粗只给屏幕上看得到的字**，要强调用 `<strong>`。`<mark>` 每页最多一处。单独成行的 `<mark>`、`<strong>` 外面套 `<p>`，不然和前后没有间距。
5. 每页末尾有检查点，id 是 `lesson-<n>`、`guide-<n>`、How-to 的 slug。
6. 站内链接写 `/en/…`，链接的字用那一页的标题。

## 核对和更新

官方页面会改。复查时照 SOURCES.md 逐条打开网址，对「原文」那一句。改了的，正文、出处和 `checked` 一起改。没重新核对的页不改日期。
官方帮助页用普通 Chrome 能打开，不用登录。

## 语言

登记处是 `src/l10n/langs.js`。怎么翻见 [TRANSLATE.md](./TRANSLATE.md)。中文在根路径，还没翻好时根路径临时跳到 `/en/`，`npm run release` 会拦住。

## 检查

`npm run build && npm run check`。五项同时跑：译文、正文、用词、出处、整站。还没统一截大图时用 `OG_PENDING=1 npm run check`。

## 发布

域名 `gmail.xiaoxiaodong.ai`，Cloudflare Workers 静态资源，Worker 叫 `xxd-gmail-site`。2026-12-22 第一次发布。每次都要站长同意：

1. `git status` 干净，`npm ci`。
2. `node scripts/l10n.mjs export`、`npm run og`，有改动先提交。
3. 真浏览器看改过的页：亮暗、1440 和 400 宽，控制台没有报错。
4. `npx wrangler deploy --dry-run`。
5. `npm run release`。
6. 看线上每种语言的首页、一篇内页、打错的地址、`/sitemap.xml`。
7. 出了问题：`npx wrangler rollback --name xxd-gmail-site`。

## 公开仓库

仓库是公开的：<https://github.com/nevertoday/xxd-gmail>。推送之前看一遍要推的提交，不能有密钥、邮箱、本机路径和内部说明。

`src/data/site.js` 的 `repoPublic` 管页脚、顶栏、提问入口的仓库链接：`true` 一起出现，`false` 整站都不出现。

不要加预取（speculation rules、`rel=prefetch`）：Cloudflare 对 Worker 托管的站会拒绝。
