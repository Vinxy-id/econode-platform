// Templat HTML untuk tiap gambar README. Gaya ada di mockup.css.

const LEAF = `<svg viewBox="0 0 24 24" fill="none" stroke="#020617" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;

const browserFrame = (src, label, style) => `
  <figure class="browser" style="${style}">
    <div class="bar"><i></i><i></i><i></i><span>${label}</span></div>
    <img src="${src}">
  </figure>`;

const phoneFrame = (src, style) => `
  <figure class="phone" style="${style}"><img src="${src}"></figure>`;

const pageShell = (theme, body, css) => `<!doctype html>
<html lang="id"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=block">
<style>${css}</style></head>
<body class="${theme}"><div class="dots"></div>${body}</body></html>`;

export const banner = (shots, css) =>
  pageShell(
    'dark',
    `<header class="intro">
      <div class="brand"><b>${LEAF}</b>EcoNode</div>
      <h1>Green FinOps &amp;<br><em>Circular Cloud</em></h1>
      <p>Pantau biaya cloud, emisi karbon, dan umur server dalam satu dashboard.</p>
      <small>Prototipe UPC 2026, data contoh</small>
    </header>
    ${browserFrame(shots.overview, 'EcoNode / Executive Overview', 'left:640px;top:100px;width:1300px')}
    ${phoneFrame(shots.phoneHero, 'left:500px;top:416px;width:290px')}`,
    css
  );

export const modul = (shots, css) =>
  pageShell(
    'light',
    `${browserFrame(shots.profiler, 'Cloud &amp; Code Profiler', 'left:60px;top:102px;width:1140px')}
    ${browserFrame(shots.circular, 'Circular Server Tracker', 'left:1240px;top:102px;width:700px')}
    ${browserFrame(shots.esg, 'ESG &amp; GreenMetric', 'left:1240px;top:618px;width:700px')}`,
    css
  );

export const landing = (shots, css) =>
  pageShell(
    'light',
    `${browserFrame(shots.landing, 'EcoNode / Landing Page', 'left:80px;top:80px;width:1400px')}
    ${phoneFrame(shots.phoneRoi, 'left:1530px;top:130px;width:390px')}`,
    css
  );
