// 这个站有哪些页：三课、教程、How-to、术语。左侧导航、首页、上一步 / 下一步、目录、搜索、分享大图都从这里来。
// 直接写英文，其他语言在 src/l10n/<语言>/nav.json。slug 所有语言共用，定了就不改。
// 还没写好的先带 todo: true：整站哪里都不出现，也不进翻译检查以外的地方。写好再删掉。
// sum 是「做完这一页，读者能做到什么」，写的人要兑现它。

export const LESSONS = [
  { n: 1, slug: "1-your-account", minutes: "About 15 minutes", title: "Create your own account", sum: "You have your own Gmail address, and you know which account it belongs to." },
  { n: 2, slug: "2-lock-it", todo: true, minutes: "About 15 minutes", title: "Lock it", sum: "" },
  { n: 3, slug: "3-lost-phone", todo: true, minutes: "About 15 minutes", title: "Practise losing your phone", sum: "" },
];

export const STEPS = [
  { n: 0, slug: "0-what-it-holds", minutes: "About 6 minutes", title: "What your account holds", sum: "You can say what one Google Account opens, and why losing it is worse than losing your mail." },
];

// How-to：一篇只讲一件事，标题写读者想做的事。step 是它属于完整教程的哪一步。每组的 id 用来对上译文
export const HOWTO = [
  { id: "mail", group: "Everyday mail", items: [
    { slug: "hide-addresses", title: "Email many people without showing their addresses", sum: "Everyone gets the message, and nobody sees who else got it." },
  ] },
];

// 正文里虚线标出的术语：悬停看一句话解释（Term 组件）。wiki 是对应的 Wiki 条目 slug，没有条目的可以不写
export const GLOSSARY = {
  "google-account": { label: "Google Account", tip: "The account you sign in to Google with. Gmail is one of the services inside it.", wiki: "google-account" },
};
