import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = resolve(import.meta.dirname, "../..");
const DIST = join(ROOT, "dist");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".json": "application/json; charset=utf-8",
};

function newestMtime(path) {
  const st = statSync(path);
  if (!st.isDirectory()) return st.mtimeMs;
  let newest = st.mtimeMs;
  for (const entry of readdirSync(path)) {
    newest = Math.max(newest, newestMtime(join(path, entry)));
  }
  return newest;
}

function ensureBuilt() {
  const index = join(DIST, "index.html");
  let distMtime = 0;
  try {
    distMtime = statSync(index).mtimeMs;
  } catch {
    distMtime = 0;
  }
  const sources = ["index.html", "package.json", "vite.config.js", "src", "public"];
  const stale = !distMtime || sources.some((p) => newestMtime(join(ROOT, p)) > distMtime);
  if (stale) {
    if (process.platform === "win32") {
      execFileSync("cmd.exe", ["/d", "/c", "vp build"], { cwd: ROOT, stdio: "inherit" });
    } else {
      execFileSync("vp", ["build"], { cwd: ROOT, stdio: "inherit" });
    }
  }
}

export default async function globalSetup() {
  ensureBuilt();
  const cache = new Map();
  const server = createServer((req, res) => {
    const pathname = new URL(req.url, "http://127.0.0.1").pathname;
    const rel = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const file = resolve(DIST, rel);
    if (!file.startsWith(DIST)) {
      res.writeHead(403).end();
      return;
    }
    try {
      let body = cache.get(file);
      if (!body) {
        body = readFileSync(file);
        cache.set(file, body);
      }
      res.writeHead(200, {
        "Content-Type": MIME[extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "public, max-age=3600",
      });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(0, "127.0.0.1", resolveListen);
  });
  process.env.HOMING_TEST_URL = `http://127.0.0.1:${server.address().port}`;

  // Launch a single bundled headless Chromium instance shared across all workers
  // to avoid repeated profile launches on Windows.
  server.unref();
  const browserServer = await chromium.launchServer({
    headless: true,
    args: [
      "--no-first-run",
      "--disable-background-networking",
      "--disable-extensions",
      "--disable-sync",
      "--metrics-recording-only",
      "--mute-audio",
    ],
  });
  process.env.HOMING_PW_WS = browserServer.wsEndpoint();

  return async () => {
    try {
      await browserServer.close();
    } finally {
      await new Promise((resolveClose) => server.close(resolveClose));
    }
  };
}
