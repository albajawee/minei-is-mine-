const { spawn } = require('child_process');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer');

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', ...opts });
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`))));
  });
}

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await new Promise((res, rej) => {
        http.get(url, (r) => { r.resume(); r.statusCode === 200 ? res() : rej(new Error(`Status ${r.statusCode}`)); }).on('error', rej);
      });
      return;
    } catch { await new Promise(r => setTimeout(r, 300)); }
  }
  throw new Error('Server did not become ready');
}

(async () => {
  const root = process.cwd();
  await run('npm', ['run', 'build']);
  await run('npm', ['run', 'export']);

  const server = spawn('npx', ['http-server', 'out', '-p', '5050', '-c-1'], { stdio: 'inherit', shell: process.platform === 'win32' });
  try {
    await waitForHttp('http://127.0.0.1:5050');
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const url = 'http://127.0.0.1:5050/index.html';
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.waitForSelector('#home');
    await page.screenshot({ path: path.join(root, 'out', 'screenshot.png'), fullPage: true });
    console.log('Smoke test passed');
    await browser.close();
  } finally {
    server.kill();
  }
})().catch((err) => { console.error(err); process.exit(1); });
