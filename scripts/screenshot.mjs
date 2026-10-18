/**
 * Capture d'écran de vérification visuelle.
 *
 * Lancer le serveur de dev, puis :
 *   node scripts/screenshot.mjs [url] [sortie] [largeur] [hauteur] [offsetY]
 *
 * `offsetY` décale la capture verticalement (utile pour inspecter le bas de page).
 *
 * Le script pilote Chrome via le protocole DevTools (aucune dépendance).
 * Il force l'état « révélé » des animations d'apparition, car
 * IntersectionObserver ne se déclenche pas de façon fiable en mode headless.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [
  url = "http://localhost:3000",
  out = ".preview/home.png",
  width = "1440",
  height = "2600",
  offsetY = "0",
] = process.argv.slice(2);

const W = Number(width);
const H = Number(height);
const Y = Number(offsetY);
const PORT = 9333;

const candidates = [
  `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env["ProgramFiles(x86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`,
  `${process.env["ProgramFiles(x86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`,
];

const bin = candidates.find((p) => p && existsSync(p));
if (!bin) {
  console.error("Chrome ou Edge introuvable.");
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "dsh-shot-"));
const chrome = spawn(
  bin,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    `--window-size=${W},${H}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function targetUrl() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      /* le navigateur démarre encore */
    }
    await sleep(400);
  }
  throw new Error("Impossible de joindre le navigateur.");
}

const ws = new WebSocket(await targetUrl());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve: res, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : res(msg.result);
  }
});

const send = (method, params = {}) =>
  new Promise((res, reject) => {
    id += 1;
    pending.set(id, { resolve: res, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: W,
  height: H,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url });
await sleep(6000);

// Force l'état final des révélations et neutralise animations/transitions.
await send("Runtime.evaluate", {
  expression: `
    (() => {
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('reveal-in');
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.transition = 'none';
      });
      const s = document.createElement('style');
      s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}';
      document.head.appendChild(s);
    })();
  `,
});

await sleep(1200);

const { data } = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y: Y, width: W, height: H, scale: 1 },
});

writeFileSync(resolve(out), Buffer.from(data, "base64"));
console.log(`Capture enregistrée : ${resolve(out)} (${W}x${H} @ y=${Y})`);

ws.close();
chrome.kill();
process.exit(0);
