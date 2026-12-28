import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, openSync, readdirSync, readFileSync, statSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = resolve(import.meta.dirname, "../..");
const DIST = join(ROOT, "dist");
const BUILD_LOCK = join(
  tmpdir(),
  `homing-build-${createHash("sha256").update(process.platform === "win32" ? ROOT.toLowerCase() : ROOT).digest("hex").slice(0, 16)}.lock`,
);
const SLEEP = new Int32Array(new SharedArrayBuffer(4));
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

function acquireBuildLock() {
  const deadline = Date.now() + 5 * 60_000;
  for (;;) {
    try {
      closeSync(openSync(BUILD_LOCK, "wx"));
      return;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      try {
        if (Date.now() - statSync(BUILD_LOCK).mtimeMs > 5 * 60_000) {
          unlinkSync(BUILD_LOCK);
          continue;
        }
      } catch {}
      if (Date.now() > deadline) throw new Error("Timed out waiting for the frontend build lock.");
      Atomics.wait(SLEEP, 0, 0, 100);
    }
  }
}

function ensureBuilt() {
  acquireBuildLock();
  try {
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
  } finally {
    unlinkSync(BUILD_LOCK);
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
  const executablePath = process.env.HEZRIC_TEST_CHROME?.trim();
  let browserServer;
  try {
    browserServer = await chromium.launchServer({
      headless: true,
      ...(executablePath ? { executablePath, chromiumSandbox: true } : {}),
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
  } catch (error) {
    await Promise.allSettled([
      browserServer?.close(),
      new Promise((resolveClose) => server.close(resolveClose)),
    ]);
    throw error;
  }

  return async () => {
    try {
      await browserServer.close();
    } finally {
      await new Promise((resolveClose) => server.close(resolveClose));
    }
  };
}
