/**
 * Diagnostic rapide du viewport : vérifie que l'émulation de largeur
 * fonctionne et que les media queries Tailwind répondent comme attendu.
 *   node scripts/probe.mjs [url] [largeur]
 */
import { spawn } from "node:child_process";
import { mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url = "http://localhost:3000", width = "414"] = process.argv.slice(2);
const W = Number(width);
const PORT = 9334;

const candidates = [
  `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env["ProgramFiles(x86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
];
const bin = candidates.find((p) => p && existsSync(p));
if (!bin) process.exit(1);

const profile = mkdtempSync(join(tmpdir(), "dsh-probe-"));
const chrome = spawn(
  bin,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i += 1) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {
    /* démarrage */
  }
  if (!wsUrl) await sleep(400);
}

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(m.error.message)) : resolve(m.result);
  }
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    id += 1;
    pending.set(id, { resolve: res, reject: rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: W,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url });
await sleep(5000);

const { result } = await send("Runtime.evaluate", {
  expression: `JSON.stringify({
    innerWidth: window.innerWidth,
    clientWidth: document.documentElement.clientWidth,
    devicePixelRatio: window.devicePixelRatio,
    lg: matchMedia('(width >= 64rem)').matches,
    sm: matchMedia('(width >= 40rem)').matches,
    bodyScrollWidth: document.body.scrollWidth,
    docScrollWidth: document.documentElement.scrollWidth,
    headerRight: (() => {
      const el = [...document.querySelectorAll('header a')].find(a => a.textContent.includes('Je veux un devis'));
      if (!el) return 'introuvable';
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), right: Math.round(r.right), width: Math.round(r.width), display: getComputedStyle(el).display };
    })(),
  })`,
  returnByValue: true,
});

console.log(JSON.parse(result.value));

ws.close();
chrome.kill();
process.exit(0);
