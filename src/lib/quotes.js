// 直引号变弯引号（英文的规矩：前面是空白或开括号就是左引号，其余是右引号，撇号用右单引号）。
// 正文 MDX 由 Astro 自动变，但组件参数和 src/data/ 里的字不会，所以构建后统一过一遍（scripts/quotes.mjs），分享大图也用它。
const OPEN = /[\s([{<\-/—–“‘]/;
/** prev 是这段字前面的那个字符，跨标签时用；一段的开头写空格 */
export const curl = (s, prev = " ") => s.replace(/["']/g, (q, i) => {
  const open = OPEN.test(i ? s[i - 1] : prev);
  return q === '"' ? (open ? "“" : "”") : open ? "‘" : "’";
});
