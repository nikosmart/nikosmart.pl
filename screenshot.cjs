/**
 * screenshot.cjs
 * Robi screenshoty wszystkich projektów przez Chrome/Edge headless.
 * Używa spawn (async) żeby nie blokować event loop Node.js HTTP serwera.
 * Uruchom: node screenshot.cjs
 */

const http   = require('http');
const fs     = require('fs');
const path   = require('path');
const { spawn } = require('child_process');
const os     = require('os');
const { URL: NodeURL } = require('url');

// ── Znajdź przeglądarkę ──────────────────────────────────────────────────────
const BROWSER_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  path.join(os.homedir(), 'AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'),
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  path.join(os.homedir(), 'AppData\\Local\\Microsoft\\Edge\\Application\\msedge.exe'),
];

function findBrowser() {
  for (const p of BROWSER_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// ── Minimalistyczny HTTP server do serwowania plików ────────────────────────
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.mjs':  'application/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.json': 'application/json',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.glb':  'model/gltf-binary',
  '.webp': 'image/webp',
};

function startServer(rootDir, port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let urlPath;
      try {
        urlPath = decodeURIComponent(new NodeURL(req.url, 'http://localhost').pathname);
      } catch {
        urlPath = '/';
      }
      if (urlPath === '/') urlPath = '/index.html';

      const filePath = path.join(rootDir, urlPath.replace(/\//g, path.sep));

      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('404: ' + filePath);
          return;
        }
        const mime = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        res.end(data);
      });
    });

    server.listen(port, '127.0.0.1', () => resolve(server));
    server.on('error', reject);
  });
}

// ── Screenshot przez Chrome headless (async spawn) ───────────────────────────
// execSync blokuje event loop → HTTP serwer nie może obsługiwać requestów Chrome.
// spawn jest nieblokujący — serwer działa równolegle z Chrome.
function takeScreenshot(browserPath, url, outputPath) {
  const tmpDir = path.join(os.tmpdir(), `chrome-ss-${Date.now()}`);
  fs.mkdirSync(tmpDir, { recursive: true });

  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--window-size=1440,900',
    '--force-device-scale-factor=2',
    '--hide-scrollbars',
    `--screenshot=${outputPath}`,
    `--user-data-dir=${tmpDir}`,
    url,
  ];

  return new Promise((resolve, reject) => {
    const chrome = spawn(browserPath, args, { stdio: 'pipe' });

    const timer = setTimeout(() => {
      chrome.kill('SIGKILL');
      reject(new Error('Chrome timeout po 30s'));
    }, 30000);

    chrome.on('exit', () => {
      clearTimeout(timer);
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
      resolve();
    });

    chrome.on('error', (err) => {
      clearTimeout(timer);
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
      reject(err);
    });
  });
}

// ── Projekty ──────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    name:  'phonekom',
    dir:   'C:\\Users\\nikos\\..HTML\\BUTRYN',
    port:  9001,
  },
  {
    name:  'phonekom-crm',
    dir:   'C:\\Users\\nikos\\..HTML\\BUTRYN',
    port:  9011,
    entry: '/crm.html',
  },
  {
    name:  'ferreira',
    dir:   'C:\\Users\\nikos\\..HTML\\ferreira',
    port:  9002,
  },
  {
    name:  'wwwdeto',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\wwwdeto',
    port:  9003,
  },
  {
    name:  'wwwdeto-realizacje',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\wwwdeto',
    port:  9007,
    entry: '/realizacje.html',
  },
  {
    name:  'wwwdeto-wycena',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\wwwdeto',
    port:  9009,
    entry: '/wycena.html',
  },
  {
    name:  'wwwdeto-panel',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\wwwdeto\\panel',
    port:  9010,
  },
  {
    name:  'aura',
    dir:   'C:\\Users\\nikos\\..HTML\\v3_aura',
    port:  9004,
  },
  {
    name:  'zycie',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\zycie',
    port:  9005,
    entry: '/list-milosny.html',
  },
  {
    name:  'goldbot',
    dir:   'C:\\Users\\nikos\\..HTML\\moje\\goldbot-server\\public',
    port:  9006,
  },
];

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  const browser = findBrowser();
  if (!browser) {
    console.error('❌ Nie znaleziono Chrome ani Edge.');
    process.exit(1);
  }
  console.log(`🌐 Przeglądarka: ${path.basename(browser)}`);
  console.log(`📁 Output: ${path.join(__dirname, 'public')}\n`);

  const outputDir = path.join(__dirname, 'public');
  fs.mkdirSync(outputDir, { recursive: true });

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  for (const project of PROJECTS) {
    process.stdout.write(`📷 ${project.name.padEnd(12)}`);

    let server;
    try {
      server = await startServer(project.dir, project.port);
      await sleep(400);

      const url = `http://127.0.0.1:${project.port}${project.entry || '/'}`;
      const outputPath = path.join(outputDir, `${project.name}.png`);

      await takeScreenshot(browser, url, outputPath);

      if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 5000) {
        const kb = Math.round(fs.statSync(outputPath).size / 1024);
        console.log(`✓  (${kb} KB)`);
      } else {
        console.log(`⚠️  plik nie powstał lub jest pusty`);
      }
    } catch (err) {
      console.log(`✗  ${err.message}`);
    } finally {
      if (server) await new Promise(r => server.close(r));
      await sleep(200);
    }
  }

  console.log('\n✅ Gotowe! Screenshoty w portfolio/public/');
  console.log('   Odśwież Vite i sprawdź case studies.\n');
}

main().catch(err => {
  console.error('\n❌ Błąd:', err.message);
  process.exit(1);
});
