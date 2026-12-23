// 这个站是谁：名字、域名、端口、官方链接。换一个站照用骨架时先改这里（清单见 docs/NEW-SITE.md）。
// 要翻译的字不放这里：放 copy.js（这个站自己的话）和 ui.js（各站通用的界面字）。
export const SITE = {
  /** 项目名。浏览器里的学习记录键名用它开头；Worker 叫 <key>-site。package.json、wrangler.jsonc 要一致，scripts/check-site.mjs 会查 */
  key: "xxd-gmail",
  domain: "gmail.xiaoxiaodong.ai",
  /** 本地预览端口。package.json 的 dev、preview 要一致 */
  port: 4551,
  /** 以后开源用的仓库地址。REPO_PUBLIC 是 false 时，整站不出现它，提问入口是作者的 X（见 docs/MAINTAINING.md「以后开源的时候」） */
  repo: "https://github.com/nevertoday/xxd-gmail",
  repoPublic: false,
  author: "https://x.com/xiaoxiaodong",
  /** 全站资料核对到哪一天（页脚、Wiki 和常见问题页尾）。单篇的日期写在各篇 frontmatter 的 checked */
  checked: "2026-12-22",
  /** 官方资料，顶栏菜单和首页「官方资料」用。名字和说明在 copy.js 的 officials，键要对上；第一个也是页脚里那个链接 */
  officials: {
    help: "https://support.google.com/mail/",
    account: "https://support.google.com/accounts/",
    security: "https://myaccount.google.com/security",
    recovery: "https://accounts.google.com/signin/recovery",
  },
};
export const URL_BASE = `https://${SITE.domain}`;
