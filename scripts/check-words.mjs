// 查英文原文的用词。这个站自己的规矩在 docs/words.json，换站时改那一份：
//   ban   不该出现的说法：[说明, 正则, 标志]
//   mails 例子里可以写的邮箱（其余看着像邮箱的都算真实地址）
// 通用的规矩：没有破折号；没有像真的电话号码、验证码；同一句话不出现在 3 篇以上正文里（照模板复制，读者翻几页就看出来了）。编号步骤不算：同一个操作在各篇里就该用同一句话。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const RULES = JSON.parse(readFileSync("docs/words.json", "utf8"));
const mdx = ["start", "guide", "howto"].map((d) => join("src/pages/en", d)).filter(existsSync).flatMap((d) => readdirSync(d).filter((f) => f.endsWith(".mdx") && !f.startsWith("._")).map((f) => join(d, f)));
const files = [...mdx, ...["copy", "ui", "outline", "wiki", "faq", "figs"].map((f) => `src/data/${f}.js`), "README.md"];
const mails = new Set(RULES.mails);
const problems = [];
for (const file of files) readFileSync(file, "utf8").split("\n").forEach((line, i) => {
  if (/^\s*(\/\/|import )/.test(line)) return;
  const text = line.replace(/https?:\/\/[^\s)"'`]+/g, ""), hit = (name, x) => problems.push(`${file}:${i + 1}  ${name}：${x}`);
  for (const [name, re, flags = "i"] of RULES.ban) { const m = text.match(new RegExp(re, flags)); if (m) hit(name, m[0]); }
  if (/—|\s–\s/.test(text)) hit("破折号", text.trim().slice(0, 60));
  for (const m of text.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) if (!mails.has(m[0].toLowerCase())) hit("像真的邮箱", m[0]);
  const tel = text.replace(/\d{4}-\d\d-\d\d/g, "").match(/\+?\d[\d ()-]{6,}\d/); if (tel) hit("像电话或号码", tel[0]);
});
const where = new Map();
for (const file of mdx) {
  const body = readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "").split("\n").filter((l) => !/^\s*import |^#{1,6}\s|^\s*\d+\.\s/.test(l)).join("\n");
  for (const x of new Set(body.split(/\n\s*\n/).flatMap((p) => p.split(/(?<=[.!?])\s+/)).map((x) => x.replace(/\s+/g, " ").trim()).filter((x) => x.length >= 30))) where.set(x, [...(where.get(x) ?? []), file]);
}
for (const [x, f] of where) if (f.length > 3) problems.push(`套话：${f.length} 篇正文里都有「${x}」`);
console.log(problems.length ? `✗ 用词 ${problems.length} 处\n  ${problems.join("\n  ")}` : `✓ 用词 ${files.length} 个文件：没有真实地址和号码、破折号、不该有的说法`);
process.exitCode = problems.length ? 1 : 0;
