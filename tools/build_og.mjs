// 分享大图：开一个 Chrome（干净的临时配置），给 tools/og.html 一张张截图，1280×640。npm run og
// 截哪些卡、填什么字都在 src/data/og.js。指纹没变的不重截；public/og/ 下不在表里的图会删掉。
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { ROOT, MANIFEST, OG_SIZE, ogCards } from "../scripts/og-cards.mjs";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TABS = 3;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cards = ogCards(), manifestFile = join(ROOT, MANIFEST);
const old = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : {};
const manifest = Object.fromEntries(Object.entries(old).filter(([p]) => cards.some((c) => c.path === p)));
const outputs = (c) => [join(ROOT, "public", c.path), ...c.copies.map((x) => join(ROOT, x.path))];
const todo = cards.filter((c) => manifest[c.path] !== c.hash || !outputs(c).every(existsSync));
const save = (f, data) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data); };
const total = todo.length;

if (total) {
  const profile = mkdtempSync(join(tmpdir(), "og-"));
  const chrome = spawn(CHROME, ["--headless=new", "--hide-scrollbars", "--no-first-run", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  try {
    let port;
    for (let i = 0; i < 80 && !port; i++) { await sleep(150); try { port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
    if (!port) throw new Error("Chrome 没有启动");
    await Promise.all(Array.from({ length: Math.min(TABS, total) }, async () => {
      const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
      const ws = new WebSocket(tab.webSocketDebuggerUrl), wait = new Map(), events = new Map();
      await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
      ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } else events.get(m.method)?.(); };
      let n = 0;
      const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method, params })); });
      await send("Page.enable");
      await send("Emulation.setDeviceMetricsOverride", { ...OG_SIZE, deviceScaleFactor: 1, mobile: false });
      for (let c; (c = todo.shift());) {
        const loaded = new Promise((r) => events.set("Page.loadEventFired", r));
        await send("Page.navigate", { url: `${pathToFileURL(join(ROOT, "tools/og.html"))}?${new URLSearchParams(c.query)}` });
        await loaded;
        const fit = await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => window.fits())", awaitPromise: true, returnByValue: true });
        if (fit.result.value !== true) throw new Error(`字放不下：${c.path}`);
        const shot = async (format) => Buffer.from((await send("Page.captureScreenshot", { format, ...(format === "jpeg" && { quality: 86 }) })).data, "base64");
        for (const f of outputs(c)) save(f, await shot(f.endsWith(".png") ? "png" : "jpeg"));
        manifest[c.path] = c.hash;
      }
      ws.close();
    }));
  } finally {
    const gone = new Promise((r) => chrome.once("exit", r));
    chrome.kill(); await Promise.race([gone, sleep(3000)]);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    save(manifestFile, JSON.stringify(manifest, Object.keys(manifest).sort(), 2) + "\n");
  }
}
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])) : []);
const want = new Set(cards.map((c) => join(ROOT, "public", c.path)));
const extra = walk(join(ROOT, "public/og")).filter((f) => !want.has(f));
for (const f of extra) rmSync(f);
if (JSON.stringify(manifest) !== JSON.stringify(old)) save(manifestFile, JSON.stringify(manifest, Object.keys(manifest).sort(), 2) + "\n");
console.log(`✓ 分享大图 ${cards.length} 张：重截 ${total} 张${extra.length ? `，删掉 ${extra.length} 张不用的` : ""}`);
process.exit(0);
