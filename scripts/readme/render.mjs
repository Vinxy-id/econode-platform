// Membuat ulang gambar README dari tampilan asli aplikasi.
// Cara pakai: lihat bagian "Memperbarui gambar README" di README.md.
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { banner, landing, modul } from './mockup.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'docs/readme');
const PORT = Number(process.env.PORT ?? 4105);
const BASE = `http://127.0.0.1:${PORT}/`;

// playwright-core sengaja tidak masuk package.json. PLAYWRIGHT_DIR menunjuk ke
// folder lain (yang berisi node_modules) bila paketnya dipasang di luar repo.
function loadChromium() {
  const dir = process.env.PLAYWRIGHT_DIR ?? ROOT;
  try {
    return createRequire(path.join(path.resolve(dir), 'package.json'))('playwright-core').chromium;
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    throw new Error(
      `playwright-core tidak ditemukan di ${dir}. Jalankan: npm install --no-save playwright-core`
    );
  }
}

const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const PHONE = {
  viewport: { width: 412, height: 892 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};

const SHOTS = {
  overview: { device: DESKTOP, query: '?tab=overview' },
  profiler: { device: DESKTOP, query: '?tab=profiler', fullPage: true },
  circular: { device: DESKTOP, query: '?tab=circular' },
  esg: { device: DESKTOP, query: '?tab=esg' },
  landing: { device: DESKTOP, query: '' },
  phoneHero: { device: PHONE, query: '' },
  phoneRoi: { device: PHONE, query: '', scrollTo: '#roi-calculator > div' },
};

const IMAGES = [
  { file: 'banner.png', width: 2000, height: 1080, html: banner },
  { file: 'modul-dashboard.png', width: 2000, height: 1200, html: modul },
  { file: 'landing-page.png', width: 2000, height: 1080, html: landing },
];

async function waitForFonts(page) {
  // Browser hanya memuat font yang dipakai, jadi yang dicek adalah tidak ada yang gagal.
  const ok = await page.evaluate(async () => {
    await document.fonts.ready;
    const fonts = [...document.fonts];
    return (
      fonts.some((f) => f.status === 'loaded') && !fonts.some((f) => f.status === 'error')
    );
  });
  if (!ok) throw new Error('Font Google gagal dimuat. Periksa koneksi internet.');
}

async function capture(browser, { device, query, fullPage = false, scrollTo }) {
  const context = await browser.newContext(device);
  const page = await context.newPage();
  await page.goto(BASE + query, { waitUntil: 'networkidle' });
  await waitForFonts(page);
  if (scrollTo) {
    await page.locator(scrollTo).evaluate((el) => {
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 24);
    });
  }
  // Animasi masuk Recharts berlangsung 1,5 detik.
  await page.waitForTimeout(2500);
  const png = await page.screenshot({ fullPage, animations: 'disabled' });
  await context.close();
  return `data:image/png;base64,${png.toString('base64')}`;
}

async function compose(browser, shots, css, { file, width, height, html }) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html(shots, css), { waitUntil: 'networkidle' });
  await waitForFonts(page);
  await page.screenshot({ path: path.join(OUT, file) });
  await page.close();
  console.log(`docs/readme/${file} (${width}x${height})`);
}

const chromium = loadChromium();
const css = await readFile(new URL('./mockup.css', import.meta.url), 'utf8');
await mkdir(OUT, { recursive: true });

const server = await createServer({
  root: ROOT,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: PORT, strictPort: true },
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({ channel: 'chrome' });
  const shots = Object.fromEntries(
    await Promise.all(
      Object.entries(SHOTS).map(async ([name, shot]) => [name, await capture(browser, shot)])
    )
  );
  await Promise.all(IMAGES.map((image) => compose(browser, shots, css, image)));
} finally {
  await browser?.close();
  await server.close();
}
