const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const browser = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:5175';
const PAGES = [
  { url: BASE + '/',              out: path.join(__dirname, 'preview-index.png') },
  { url: BASE + '/phonekom.html', out: path.join(__dirname, 'preview-phonekom.png') },
  { url: BASE + '/goldbot.html',  out: path.join(__dirname, 'preview-goldbot.png') },
  { url: BASE + '/aura.html',     out: path.join(__dirname, 'preview-aura.png') },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function shot(url, out) {
  const tmp = path.join(os.tmpdir(), 'prev-' + Date.now());
  fs.mkdirSync(tmp, { recursive: true });
  const args = [
    '--headless=new', '--no-sandbox', '--disable-gpu',
    '--window-size=1440,900', '--force-device-scale-factor=1',
    '--hide-scrollbars',
    '--screenshot=' + out,
    '--user-data-dir=' + tmp,
    url,
  ];
  await new Promise((res, rej) => {
    const c = spawn(browser, args, { stdio: 'pipe' });
    const t = setTimeout(() => { c.kill(); rej(new Error('timeout')); }, 20000);
    c.on('exit', () => { clearTimeout(t); res(); });
    c.on('error', rej);
  });
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {}
}

async function main() {
  for (const p of PAGES) {
    process.stdout.write(p.url + ' ... ');
    await sleep(600);
    await shot(p.url, p.out);
    const kb = Math.round(fs.statSync(p.out).size / 1024);
    console.log(kb + ' KB');
  }
}

main().catch(console.error);
