// Smoke test: serves the static export and verifies the page renders,
// key content exists, no console errors, and captures screenshots.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import puppeteer from "puppeteer";

const OUT = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const PORT = 4173;

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path.endsWith("/")) path += "index.html";
    const data = await readFile(join(OUT, path));
    res.writeHead(200, { "content-type": MIME[extname(path)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((r) => server.listen(PORT, r));

const browser = await puppeteer.launch({ headless: "new" });
const failures = [];
const consoleErrors = [];

try {
  const page = await browser.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 3500)); // let boot animation play

  const text = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  for (const needle of ["mohammed albajawee", "software & ai engineer", "hm-city", "athkaroni", "albajawee@gmail.com"]) {
    if (!text.includes(needle)) failures.push(`missing content: ${needle}`);
  }

  const badAnchors = await page.evaluate(() =>
    [...document.querySelectorAll("a")]
      .filter((a) => {
        const href = a.getAttribute("href") ?? "";
        return href === "#" || href === "" || href.includes("404");
      })
      .map((a) => a.textContent?.trim())
  );
  if (badAnchors.length) failures.push(`dead links found: ${JSON.stringify(badAnchors)}`);

  await page.screenshot({ path: join(OUT, "screenshot-desktop.png"), fullPage: true });

  await page.setViewport({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 3500));
  await page.screenshot({ path: join(OUT, "screenshot-mobile.png"), fullPage: true });

  if (consoleErrors.length) failures.push(`console errors: ${JSON.stringify(consoleErrors)}`);
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error("SMOKE FAIL");
  for (const f of failures) console.error(" -", f);
  process.exit(1);
}
console.log("SMOKE PASS — screenshots in out/screenshot-desktop.png, out/screenshot-mobile.png");
