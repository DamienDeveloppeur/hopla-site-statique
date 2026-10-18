/**
 * Vérification du menu mobile : ouvre le tiroir et capture l'écran.
 *   node scripts/check-mobile-menu.mjs [url] [largeur]
 */
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [url = "http://localhost:3000", width = "390"] = process.argv.slice(2);
const W = Number(width);
const H = 900;
const PORT = 9335;

const candidates = [
  `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env["ProgramFiles(x86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`,
];
const bin = candidates.find((p) => p && existsSync(p));
if (!bin) {
  console.error("Navigateur introuvable.");
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "dsh-menu-"));
const chrome = spawn(
  bin,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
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
    const { resolve: res, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(m.error.message)) : res(m.result);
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
  height: H,
  deviceScaleFactor: 1,
  mobile: true,
});
await send("Page.navigate", { url });
await sleep(6000);

// Neutralise les animations d'apparition, puis ouvre le tiroir.
await send("Runtime.evaluate", {
  expression: `
    (() => {
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('reveal-in');
        el.style.transition = 'none';
      });
      const toggle = document.querySelector('header button[aria-label="Ouvrir le menu"]');
      if (!toggle) return 'bouton introuvable';
      toggle.click();
      return 'ouvert';
    })();
  `,
});

await sleep(1500);

const { data } = await send("Page.captureScreenshot", { format: "png" });
const out = resolve(".preview/mobile-menu.png");
writeFileSync(out, Buffer.from(data, "base64"));
console.log(`Capture enregistrée : ${out}`);

ws.close();
chrome.kill();
process.exit(0);
