// Wiki：一条讲一个词。直接写英文，其他语言在 src/l10n/<语言>/wiki.json。
// title 名字 · one 一句话 · like 打个比方 · here 在账号里怎么回事（几段）· list / listHead / listTitle 清单（可选）· myths 常见误区
// see 相关条目 · step 教程第几步 · howto 一篇 How-to 的 slug · todo 还没写好
// 行内格式见 src/lib/md.js：**屏幕上的字**、==全条最多一处荧光笔==、[站内链接](/en/…)。每句事实都要在 docs/SOURCES.md 找得到
/** 分组和顺序；条目的 group 写这里的英文名 */
export const WIKI_GROUPS = ["Your account"];

export const WIKI = [
  {
    slug: "google-account", group: "Your account", step: 0,
    title: "Google Account",
    one: "A Google Account is what you sign in to. Gmail is one of the services you can open with it.",
    like: "Think of a building with one front door. The account is the key to that door. Gmail is one room inside. Lose the key and you lose every room, not just one.",
    here: [
      "The same sign-in also opens YouTube, Google Play, Google Drive and Photos.",
    ],
    myths: [
      "“I only use Gmail, so I only have a Gmail account.” If you have a Gmail address, you have a Google Account.",
    ],
  },
];
