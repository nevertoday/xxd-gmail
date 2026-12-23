// 常见问题：每组 { id, title, items: [[问, 答], …] }。直接写英文，其他语言在 src/l10n/<语言>/faq.json。
// 组的 id 是锚点的一部分（/faq/#start-1），定了就不改。答案的行内格式见 src/lib/md.js
export const FAQ = [
  { id: "start", title: "Getting started", items: [
    ["Is this a Google site?", "No. It is an unofficial guide. Google doesn't make it, check it or support it. For anything about your own account, Google's help pages are the authority."],
  ] },
];
