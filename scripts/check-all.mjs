// npm run check：几项检查互不相干，同时跑，按顺序打印。有一项不过就算不过。要先 npm run build。
import { spawn } from "node:child_process";
const CHECKS = [["l10n.mjs", "check"], ["check-page.mjs"], ["check-words.mjs"], ["check-sources.mjs"], ["check-site.mjs"]];
const run = (args) => new Promise((done) => {
  const p = spawn(process.execPath, [`scripts/${args[0]}`, ...args.slice(1)]);
  let out = "";
  p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => done({ out, code }));
});
let bad = 0;
for (const r of await Promise.all(CHECKS.map(run))) { process.stdout.write(r.out); if (r.code) bad++; }
process.exitCode = bad ? 1 : 0;
