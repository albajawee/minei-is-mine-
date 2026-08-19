// Interaction test for the hero terminal: runs real commands and asserts output.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import puppeteer from "puppeteer";

const OUT = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const PORT = 4174;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path.endsWith("/")) path += "index.html";
    const data = await readFile(join(OUT, path));
    res.writeHead(200, { "content-type": MIME[extname(path)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(PORT, r));

const browser = await puppeteer.launch({ headless: "new" });
const failures = [];
const pageErrors = [];

try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && pageErrors.push(m.text()));
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1200));

  const input = await page.$('input[aria-label^="Terminal input"]');
  if (!input) throw new Error("terminal input not found");

  const type = async (text) => {
    await input.focus();
    await page.keyboard.down("Control");
    await page.keyboard.press("KeyA");
    await page.keyboard.up("Control");
    await page.keyboard.press("Backspace");
    await page.keyboard.type(text, { delay: 10 });
    await page.keyboard.press("Enter");
    await new Promise((r) => setTimeout(r, 150));
  };
  const logText = () =>
    page.evaluate(() => document.querySelector('[role="log"]')?.innerText ?? "");

  const expect = async (desc, cond) => {
    if (!(await cond())) failures.push(desc);
  };

  await type("help");
  await expect("help lists commands", async () => (await logText()).includes("jump to a project"));

  await type("whoami");
  await expect("whoami works", async () => (await logText()).includes("Mohammed Albajawee"));

  await type("ls");
  await expect("ls lists projects", async () => (await logText()).includes("drone-tracking/"));

  await type("open hm-city");
  await expect("open prints project + real link", async () => {
    const t = await logText();
    return t.includes("HM-City Desktop App") && t.includes("hmcity.info");
  });
  await new Promise((r) => setTimeout(r, 900)); // let smooth scroll finish
  await expect("open scrolls to card", () =>
    page.evaluate(() => {
      const el = document.getElementById("project-hm-city");
      const r = el.getBoundingClientRect();
      return r.top > -r.height && r.top < window.innerHeight;
    })
  );

  await type("tree");
  await expect("tree prints skills", async () => (await logText()).includes("6 directories, 24 files"));

  await type("sudo make-me-a-sandwich");
  await expect("sudo joke", async () => (await logText()).includes("not in the sudoers file"));

  await type("vim");
  await type(":q!");
  await expect("vim escape", async () => (await logText()).includes("wise."));

  await type("neofetch");
  await expect("neofetch", async () => (await logText()).includes("5+ years in production"));

  await type("nonsense-command");
  await expect("unknown command error", async () => (await logText()).includes("command not found"));

  // Tab completion: "op" + Tab -> "open ", then "dr" + Tab -> "open drone-tracking"
  await input.focus();
  await page.keyboard.type("op", { delay: 10 });
  await page.keyboard.press("Tab");
  await page.keyboard.type("dr", { delay: 10 });
  await page.keyboard.press("Tab");
  await expect("tab completion", () =>
    page.evaluate(
      () => document.querySelector('input[aria-label^="Terminal input"]').value === "open drone-tracking"
    )
  );
  await page.keyboard.press("Escape");
  // history: ArrowUp recalls last command
  await input.focus();
  await page.evaluate(() => {
    const el = document.querySelector('input[aria-label^="Terminal input"]');
    el.value = "";
  });
  await page.keyboard.press("ArrowUp");
  await expect("history recall", () =>
    page.evaluate(
      () => document.querySelector('input[aria-label^="Terminal input"]').value === "nonsense-command"
    )
  );
  await page.keyboard.press("Escape");

  await type("exit");
  await expect("exit closes session", async () => (await logText()).includes("Connection to albajawee.com closed."));
  await expect("input removed after exit", async () => !(await page.$('input[aria-label^="Terminal input"]')));

  if (pageErrors.length) failures.push(`page errors: ${JSON.stringify(pageErrors)}`);
} catch (e) {
  failures.push(String(e));
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error("TERMINAL TEST FAIL");
  failures.forEach((f) => console.error(" -", f));
  process.exit(1);
}
console.log("TERMINAL TEST PASS — all commands, completion, history, easter eggs OK");
