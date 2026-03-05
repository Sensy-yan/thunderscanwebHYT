import { Hono } from 'hono'
export const articleAntipatternsApp = new Hono()

const PRINT_CSS = `
<style id="print-css">
@media print {
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  @page :first { margin-top: 10mm; }
  nav, .toc, footer, .th-footer,
  #li-hero-btn, #li-share-btn, .pdf-btn, .pdf-hero-btn, .no-print,
  [style*="position:sticky"], [style*="position: sticky"] { display: none !important; }
  /* ── PDF hero layout: full-width single column, date below author ── */
  .hero-grid { display: block !important; }
  .hero-stat-panel { display: block !important; border: none !important; background: none !important;
    backdrop-filter: none !important; border-radius: 0 !important; overflow: visible !important;
    min-width: 0 !important; margin-top: 6pt !important; }
  .hero-stat-panel .hero-stat:nth-child(2) { display: none !important; }
  .hero-stat-panel .hero-stat:nth-child(1) { padding: 0 !important; border: none !important; text-align: left !important; }
  .hero-stat-panel .hero-stat:nth-child(1) > div { font-size: 9pt !important; color: rgba(255,255,255,0.65) !important; font-weight: 500 !important; }
  .article-branded-header h1 { max-width: 100% !important; }
  .article-branded-header p { max-width: 100% !important; }
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    background: #fff !important; color: #1a202c !important;
    font-family: 'Merriweather', Georgia, serif;
    font-size: 10pt; line-height: 1.75;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .article-branded-header {
    background: #02203E !important; color: #fff !important;
    padding: 28pt 0 22pt !important; margin-bottom: 0 !important;
    page-break-after: avoid;
  }
  .article-branded-header * { color: #fff !important; opacity: 1 !important; }
  .article-branded-header h1 { font-size: 22pt !important; line-height: 1.25 !important; margin-bottom: 8pt !important; }
  .article-branded-header p { font-size: 10pt !important; }
  body::after {
    content: "Thor ThunderScan Thesis  ·  thunderscan.ai";
    position: fixed; bottom: 10mm; left: 16mm; right: 16mm;
    text-align: center; font-size: 7.5pt; color: #94a3b8;
    border-top: 0.5pt solid #dde5f0; padding-top: 4pt;
    font-family: 'Inter', Arial, sans-serif;
  }
  .container, .max-w-6xl, .max-w-5xl, .max-w-4xl { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }
  .article-branded-header .container, .article-branded-header .max-w-6xl, .article-branded-header .max-w-5xl, .article-branded-header .max-w-4xl { padding-left: 20pt !important; padding-right: 20pt !important; }
  .grid { display: block !important; }
  .lg\\:col-span-1 { display: none !important; }
  .lg\\:col-span-3 { width: 100% !important; display: block !important; }
  h1 { font-size: 20pt !important; color: #02203E !important; margin-bottom: 10pt !important; page-break-after: avoid; }
  h2 { font-size: 15pt !important; color: #02203E !important; margin: 18pt 0 8pt !important; page-break-after: avoid; border-bottom: 1pt solid #dde5f0; padding-bottom: 4pt; }
  h3 { font-size: 12pt !important; color: #1B6CA8 !important; margin: 14pt 0 6pt !important; page-break-after: avoid; }
  h4 { font-size: 10.5pt !important; color: #02203E !important; margin: 10pt 0 4pt !important; page-break-after: avoid; }
  p  { font-size: 10pt !important; margin-bottom: 8pt !important; orphans: 3; widows: 3; }
  ul, ol { margin: 6pt 0 8pt 16pt !important; }
  li { font-size: 10pt !important; margin-bottom: 3pt !important; }
  a { color: #1B6CA8 !important; text-decoration: none !important; }
  a[href]::after { content: none !important; }
  .highlight-box, .key-point, .subsection {
    background: #f4f8fd !important; border-left: 3pt solid #1B6CA8 !important;
    padding: 8pt 10pt !important; margin: 10pt 0 !important; page-break-inside: avoid;
  }
  table { width: 100% !important; border-collapse: collapse !important; font-size: 9pt !important; margin: 10pt 0 !important; page-break-inside: avoid; }
  th { background: #02203E !important; color: #fff !important; padding: 5pt 8pt !important; text-align: left; font-size: 9pt !important; }
  td { padding: 4pt 8pt !important; border-bottom: 0.5pt solid #e0e8f5 !important; }
  tr:nth-child(even) td { background: #f4f8fd !important; }
  .metric-card, .phase-card, .industry-card {
    border: 0.75pt solid #c8ddef !important; padding: 8pt 10pt !important;
    margin: 6pt 0 !important; page-break-inside: avoid; border-radius: 0 !important; box-shadow: none !important;
  }
  .metric-value { color: #1B6CA8 !important; }
  img { max-width: 100% !important; height: auto !important; page-break-inside: avoid; }
  .article-branded-header img { display: none !important; }
  pre, code {
    font-family: 'Courier New', monospace !important; font-size: 8.5pt !important;
    background: #f4f8fd !important; border: 0.5pt solid #dde5f0 !important;
    padding: 2pt 4pt !important; white-space: pre-wrap !important; word-break: break-word !important;
  }
  pre { padding: 8pt 10pt !important; margin: 8pt 0 !important; page-break-inside: avoid; }
  .section { margin-bottom: 16pt !important; }
  .print-watermark { display: block !important; position: fixed; top: 8mm; right: 16mm; font-size: 7pt; color: #94a3b8; font-family: 'Inter', Arial, sans-serif; letter-spacing: 0.04em; }
  .print-end-logo { display: flex !important; flex-direction: column; align-items: center; justify-content: center; padding: 28pt 0 20pt; margin-top: 24pt; border-top: 0.5pt solid #dde5f0; }
}
.print-watermark { display: none; }
.print-end-logo { display: none; }
</style>
<div class="print-watermark">THOR THUNDERSCAN · thunderscan.ai</div>
`

const ARTICLE_NAV = `
<nav style="background:#f0f6fb;backdrop-filter:blur(12px);border-bottom:1px solid #dce8f5;position:sticky;top:0;z-index:100;padding:0 32px;box-shadow:0 1px 8px rgba(2,32,62,0.06);">
  <div style="max-width:1200px;margin:0 auto;height:68px;display:flex;align-items:center;justify-content:space-between;">
    <a href="/" style="text-decoration:none;display:flex;align-items:center;gap:10px;">
      <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:42px;width:auto;object-fit:contain;"
        onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
    </a>
    <div style="display:flex;align-items:center;gap:8px;">
      <a href="/thesis" style="font-size:0.85rem;font-weight:500;color:#4D526C;text-decoration:none;padding:8px 14px;border-radius:8px;transition:background 0.15s;"
         onmouseover="this.style.background='#e8f0f8'" onmouseout="this.style.background='transparent'">← Thesis</a>
      <a href="/thesis" style="font-size:0.85rem;font-weight:700;color:#1B6CA8;text-decoration:none;padding:8px 16px;border-radius:8px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.18);">Articles</a>
      <a href="/app/login"
         style="font-size:0.85rem;font-weight:700;color:#fff;text-decoration:none;padding:8px 18px;border-radius:8px;background:linear-gradient(135deg,#4a8c6a,#6aab84);margin-left:8px;">Scan Now</a>
    </div>
  </div>
</nav>
`

const PREV_NEXT_STRIP = `<div class="no-print" style="background:#fff;border-bottom:1px solid #e8f0f8;">
  <div style="max-width:1200px;margin:0 auto;padding:0 32px;height:36px;display:flex;align-items:center;justify-content:space-between;">
    <a href="/thesis/Vector-Databases-and-Embedding-Architecture" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Vector Databases & Embedding Architecture</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/From-CRUD-to-Cognition" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">From CRUD to Cognition</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleAntipatternsApp.get('/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Database Design Anti-Patterns: God Tables and EAV Model Abuse — Thor ThunderScan Thesis</title>
  <meta name="description" content="A deep technical analysis of two catastrophic database design anti-patterns: God Tables and Entity-Attribute-Value (EAV) model abuse — with real-world failure cases, performance benchmarks, and recovery strategies."/>
  <meta property="og:title" content="Database Design Anti-Patterns: God Tables &amp; EAV Model Abuse"/>
  <meta property="og:description" content="A deep technical analysis of two catastrophic database design anti-patterns: God Tables and Entity-Attribute-Value (EAV) model abuse — with real-world failure cases, performance benchmarks, and recovery strategies."/>
  <meta property="og:image" content="${baseUrl}/static/og-antipatterns.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-antipatterns.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #1a0a0a 0%, #3d1a1a 45%, #6b2d2d 100%);
      color: white; padding: 2.8rem 0 2.4rem;
    }
    .hero-grid {
      display: grid; grid-template-columns: 1fr auto;
      gap: 2.4rem; align-items: center; text-align: left;
    }
    .hero-stat-panel {
      display: flex; flex-direction: column; gap: 0;
      background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.14);
      border-radius: 14px; overflow: hidden; min-width: 200px; flex-shrink: 0;
    }
    .hero-stat { padding: 18px 20px; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .hero-stat:last-child { border-bottom: none; }
    @media (max-width: 680px) {
      .hero-grid { grid-template-columns: 1fr; gap: 1.6rem; }
      .hero-stat-panel { min-width: unset; }
    }
    .section { margin-bottom: 3rem; }
    .subsection { margin-bottom: 2rem; padding-left: 1.5rem; border-left: 4px solid #1B6CA8; }
    .highlight-box { background: #f0f6fb; border-left: 4px solid #1B6CA8; padding: 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .key-point { background: #edf2f7; padding: 1rem 1.25rem; border-radius: 0.5rem; margin: 1rem 0; }
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 2rem; border-radius: 0.75rem; position: sticky; top: 5rem; border: 1px solid #e2e8f0; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a.toc-sub { padding-left: 1rem; font-size: 1rem; color: #718096; }
    .toc a.toc-sub:hover { color: #1B6CA8; padding-left: 1.25rem; }
    .toc a:last-child { border-bottom: none; }
    .metric-card { background: white; border: 2px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; margin: 1rem 0; transition: all 0.3s; }
    .metric-card:hover { border-color: #1B6CA8; box-shadow: 0 8px 24px rgba(27,108,168,0.12); }
    .metric-value { color: #1B6CA8; font-size: 2rem; font-weight: 800; font-family: 'Inter', sans-serif; }
    .code-block { background: #1a202c; color: #e2e8f0; padding: 1.5rem; border-radius: 0.75rem; font-family: 'Courier New', monospace; font-size: 0.85rem; overflow-x: auto; margin: 1.5rem 0; line-height: 1.6; }
    .code-block .kw  { color: #f6ad55; }
    .code-block .cm  { color: #68d391; }
    .code-block .st  { color: #90cdf4; }
    .code-block .fn  { color: #fc8181; }
    .code-block .num { color: #b794f4; }
    .pattern-badge { display: inline-block; background: rgba(27,108,168,0.1); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin-bottom: 8px; border: 1px solid rgba(27,108,168,0.2); }
    .antipattern-badge { display: inline-block; background: rgba(197,48,48,0.1); color: #c53030; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin-bottom: 8px; border: 1px solid rgba(197,48,48,0.2); }
    .warning-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .danger-box { background: #fff5f5; border-left: 4px solid #e53e3e; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .danger-box .label { color: #c53030; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .industry-card { background: white; border: 2px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; margin: 1rem 0; transition: all 0.3s; }
    .industry-card:hover { border-color: #c53030; box-shadow: 0 8px 24px rgba(197,48,48,0.10); }
    html { scroll-padding-top: 80px; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #fff5f5; }
    .checklist li { list-style: none; padding: 0.4rem 0; display: flex; align-items: flex-start; gap: 10px; }
    .checklist li::before { content: "✓"; color: #38a169; font-weight: 800; flex-shrink: 0; }
    .xlist li { list-style: none; padding: 0.4rem 0; display: flex; align-items: flex-start; gap: 10px; }
    .xlist li::before { content: "✗"; color: #e53e3e; font-weight: 800; flex-shrink: 0; }
    .perf-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1rem; margin: 1.5rem 0; }
    @media (max-width: 600px) { .perf-grid { grid-template-columns: 1fr; } }
    .perf-card { border-radius: 0.75rem; padding: 1.25rem; text-align: center; }
    .perf-card.bad  { background: #fff5f5; border: 2px solid #fed7d7; }
    .perf-card.good { background: #f0fff4; border: 2px solid #c6f6d5; }
    .perf-num { font-size: 2rem; font-weight: 800; font-family: 'Inter', sans-serif; line-height: 1.1; margin-bottom: 4px; }
    .perf-lbl { font-size: 0.78rem; color: #718096; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
    .god-table-vis { font-family: 'Courier New', monospace; font-size: 0.8rem; background: #1a202c; color: #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; overflow-x: auto; line-height: 1.9; }
    .god-table-vis .col-auth { color: #f6ad55; }
    .god-table-vis .col-billing { color: #fc8181; }
    .god-table-vis .col-prefs { color: #90cdf4; }
    .god-table-vis .col-legacy { color: #b794f4; }
    .god-table-vis .col-core { color: #68d391; }
    .domain-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 99px; font-size: 0.72rem; font-weight: 700; margin: 2px; }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
${ARTICLE_NAV}

<!-- ─── HERO HEADER ─── -->
<div class="article-branded-header">
  <div class="container mx-auto px-4 max-w-6xl">
    <div class="hero-grid">
      <!-- LEFT -->
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
          <span style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.11);border:1px solid rgba(255,255,255,0.22);border-radius:20px;padding:4px 14px;">
            <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.7rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.07em;color:rgba(255,255,255,0.9);">THOR THUNDERSCAN · THESIS</span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(229,62,62,0.22);border:1px solid rgba(229,62,62,0.4);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-skull-crossbones" style="color:#fca5a5;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fca5a5;">Anti-Pattern Analysis</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">
          Database Design Anti-Patterns:<br/>
          <span style="background:linear-gradient(135deg,#fca5a5,#f87171);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">God Tables</span>
          <span style="color:rgba(255,255,255,0.55);"> &amp; </span>
          <span style="background:linear-gradient(135deg,#fbbf24,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">EAV Model Abuse</span>
        </h1>
        <p style="font-size:1.05rem;opacity:0.82;margin-bottom:1rem;line-height:1.55;max-width:580px;">
          How two common shortcuts — the God Table monolith and the Entity-Attribute-Value flexibility trap — transform high-performing systems into unmaintainable legacy nightmares.
        </p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT: date + share panel -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">October 8, 2025</div>
          <div style="font-size:0.72rem;color:rgba(255,255,255,0.45);margin-top:4px;">18 min read · Database Architecture</div>
        </div>
        <div class="hero-stat" style="display:flex;flex-direction:column;gap:10px;align-items:stretch;">
          <a id="li-hero-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(255,255,255,0.13);border:1px solid rgba(255,255,255,0.28);color:white;font-weight:600;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;transition:background 0.2s;font-family:'Inter',sans-serif;"
             onmouseover="this.style.background='rgba(255,255,255,0.22)'" onmouseout="this.style.background='rgba(255,255,255,0.13)'">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            Share on LinkedIn
          </a>
          <script>document.getElementById('li-hero-btn').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href);</script>
          <a id="x-hero-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:#000;border:1px solid rgba(255,255,255,0.28);color:white;font-weight:700;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;transition:background 0.2s;font-family:'Inter',sans-serif;width:100%;"
             onmouseover="this.style.background='#333'" onmouseout="this.style.background='#000'">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            Share on X
          </a>
          <script>document.getElementById('x-hero-btn').href='https://x.com/intent/tweet?url='+encodeURIComponent(window.location.href)+'&text='+encodeURIComponent(document.title);</script>
          <button class="pdf-hero-btn" onclick="window.print()"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.28);color:white;font-weight:600;font-size:0.8rem;padding:9px 14px;border-radius:8px;cursor:pointer;transition:background 0.2s;font-family:'Inter',sans-serif;width:100%;"
             onmouseover="this.style.background='rgba(255,255,255,0.18)'" onmouseout="this.style.background='rgba(255,255,255,0.08)'">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download PDF
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
${PREV_NEXT_STRIP}

<!-- ─── BODY ─── -->
<div class="container mx-auto px-4 max-w-6xl py-10">
  <div class="grid gap-10 lg:grid-cols-4">

    <!-- ── TOC ── -->
    <aside class="lg:col-span-1">
      <div class="toc no-print">
        <div style="font-family:'Merriweather',serif;font-size:1rem;font-weight:700;color:#02203E;margin-bottom:1rem;display:flex;align-items:center;gap:8px;">
          <i class="fas fa-list" style="color:#1B6CA8;font-size:0.9rem;"></i> Contents
        </div>
        <a href="#intro">Introduction</a>
        <a href="#god-tables" style="font-weight:700;color:#c53030;">God Tables</a>
        <a href="#god-understanding" class="toc-sub">The EHR Patient Table Example</a>
        <a href="#god-failures" class="toc-sub">Systemic Failures in EHR</a>
        <a href="#god-casestudy" class="toc-sub">Case Studies: EHR &amp; B2B SaaS</a>
        <a href="#eav" style="font-weight:700;color:#d97706;">EAV Model Abuse</a>
        <a href="#eav-understanding" class="toc-sub">Understanding EAV Architecture</a>
        <a href="#eav-performance" class="toc-sub">Performance Degradation</a>
        <a href="#eav-failures" class="toc-sub">Real-World Failures</a>
        <a href="#alternatives">Architectural Alternatives</a>
        <a href="#consequences">Consequences & Debt</a>
        <a href="#prevention">Prevention & Recovery</a>
        <a href="#path-forward">Path Forward</a>
        <a href="#references" class="toc-sub">References</a>
        <a href="#video-appendix" class="toc-sub"><i class="fas fa-video" style="color:#e53e3e;margin-right:4px;font-size:0.75rem;"></i>Video Resources</a>
      </div>

      <!-- ThunderScan CTA -->
      <div style="margin-top:1.5rem;background:linear-gradient(135deg,#1a0a0a,#6b2d2d);border-radius:0.75rem;padding:1.5rem;color:white;" class="no-print">
        <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(255,255,255,0.5);margin-bottom:8px;">ThunderScan</div>
        <div style="font-size:0.95rem;font-weight:700;margin-bottom:8px;font-family:'Merriweather',serif;">Detect Anti-Patterns Automatically</div>
        <p style="font-size:0.78rem;color:rgba(255,255,255,0.65);margin-bottom:14px;line-height:1.6;">ThunderScan identifies God Tables, EAV abuse, missing FKs, and 40+ other anti-patterns in your production database.</p>
        <a href="/app/login" style="display:block;background:linear-gradient(135deg,#c53030,#e53e3e);color:#fff;padding:9px 14px;border-radius:8px;font-size:0.82rem;font-weight:700;text-decoration:none;text-align:center;" id="li-share-btn">
          <i class="fas fa-bolt"></i> Scan My Database
        </a>
      </div>
    </aside>

    <!-- ── MAIN CONTENT ── -->
    <main class="lg:col-span-3">

      <!-- INTRODUCTION -->
      <section class="section" id="intro">
        <p style="font-size:1.05rem;color:#2d3748;line-height:1.9;margin-bottom:1.5rem;">
          Database design anti-patterns represent a fundamental challenge in software systems that can transform a high-performing, maintainable application into a legacy nightmare. These anti-patterns emerge when developers seek shortcuts to avoid proper relational design — either through laziness, poor understanding, or misguided attempts at "flexibility." The consequences of these decisions often surface years later, when the system has accumulated significant technical debt and changing the design becomes prohibitively expensive.
        </p>
        <p style="color:#4a5568;line-height:1.9;margin-bottom:1.5rem;">
          This essay explores two of the most problematic database design anti-patterns: the <strong>God Table</strong> and the <strong>Entity-Attribute-Value (EAV) model</strong>. Both represent attempts to solve perceived problems with relational databases that ultimately create far more severe, systemic issues than they solve. We examine God Tables first — using the Electronic Health Record (EHR) <code style="background:#fed7d7;color:#c53030;padding:2px 5px;border-radius:4px;">patients</code> table as a primary example, because no domain illustrates this anti-pattern's real-world consequences more clearly — before turning to EAV, whose performance consequences are technically subtle but equally catastrophic.
        </p>
        <div class="key-point">
          <strong>Key Insight:</strong> Anti-patterns in database design cause real performance, cost, and velocity damage. They create compounding technical debt that affects every layer of an application — from query performance to developer onboarding time — and their costs grow exponentially the longer they remain in production.
        </div>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 1: GOD TABLES
      ════════════════════════════════════════ -->
      <section class="section" id="god-tables">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:3px solid #e53e3e;padding-bottom:12px;margin-bottom:24px;">
          <span style="color:#e53e3e;">&#9760;</span> God Tables: The Monolith That Swallows Everything
        </h2>

        <div id="god-understanding" class="subsection">
          <h3 style="font-size:1.3rem;color:#c53030;margin-bottom:14px;">Understanding God Table Syndrome</h3>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            God tables, also known as "universal tables," represent the anti-pattern of storing unrelated entities within a single massive table. These tables emerge gradually, often starting as a clean, simple entity that progressively accumulates unrelated columns until it becomes an unmanageable monolith. No industry illustrates this pathology more clearly — or more consequentially — than <strong>Electronic Health Records (EHR)</strong> and Health IT systems, where a <code style="background:#fed7d7;color:#c53030;padding:2px 6px;border-radius:4px;">patients</code> table is one of the most common victims of god table growth.
            <a href="https://www.cloudthat.com/resources/blog/recognizing-and-preventing-common-data-modeling-anti-patterns/" class="citation" target="_blank">[5]</a>
          </p>

          <!-- EHR Patient Table God Table Anatomy -->
          <h4 style="font-size:1.05rem;color:#c53030;margin:1.5rem 0 0.75rem;font-family:'Merriweather',serif;">The EHR Patient Table: A Classic God Table</h4>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            In a well-designed EHR system, a <code style="background:#fed7d7;color:#c53030;padding:2px 6px;border-radius:4px;">patients</code> table should contain only core identity data — name, date of birth, MRN (Medical Record Number), and contact information. In practice, EHR systems routinely evolve the patient table into a god table that conflates at least six distinct clinical and administrative domains into a single row, often exceeding 80–120 columns in production systems.
          </p>

          <!-- ═══ DATABASE TABLE UI ═══ -->
          <div style="margin:1.75rem 0;border:1.5px solid #e2e8f0;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(2,32,62,0.08);">

            <!-- Table header bar -->
            <div style="background:#02203E;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="display:flex;gap:5px;">
                  <div style="width:11px;height:11px;border-radius:50%;background:#e53e3e;opacity:0.85;"></div>
                  <div style="width:11px;height:11px;border-radius:50%;background:#d97706;opacity:0.85;"></div>
                  <div style="width:11px;height:11px;border-radius:50%;background:#38a169;opacity:0.85;"></div>
                </div>
                <span style="font-family:'Courier New',monospace;font-size:0.82rem;color:#e2e8f0;font-weight:700;letter-spacing:0.03em;">TABLE: patients</span>
                <span style="background:rgba(229,62,62,0.25);color:#fca5a5;font-size:0.68rem;font-weight:700;padding:2px 8px;border-radius:20px;border:1px solid rgba(229,62,62,0.35);letter-spacing:0.06em;">⚠ GOD TABLE</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                <span style="font-size:0.72rem;color:rgba(255,255,255,0.45);">86 columns · 1 sample row shown</span>
                <!-- Legend -->
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#38a169;"></span>Identity</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#d97706;"></span>Demographics</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#e53e3e;"></span>Clinical</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#3182ce;"></span>Insurance</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#0891b2;"></span>Care Team</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:0.66rem;color:rgba(255,255,255,0.6);"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#7c3aed;"></span>Legacy</span>
                </div>
              </div>
            </div>

            <!-- Scrollable table wrapper -->
            <div style="overflow-x:auto;overflow-y:auto;max-height:480px;">
              <table style="width:100%;border-collapse:collapse;font-size:0.76rem;font-family:'Inter',sans-serif;min-width:700px;margin:0;">
                <thead style="position:sticky;top:0;z-index:2;">
                  <tr style="background:#f0f4f8;">
                    <th style="padding:8px 10px;text-align:left;font-weight:700;color:#4a5568;border-bottom:2px solid #e2e8f0;white-space:nowrap;min-width:30px;">#</th>
                    <th style="padding:8px 10px;text-align:left;font-weight:700;color:#4a5568;border-bottom:2px solid #e2e8f0;white-space:nowrap;">Column Name</th>
                    <th style="padding:8px 10px;text-align:left;font-weight:700;color:#4a5568;border-bottom:2px solid #e2e8f0;white-space:nowrap;">Data Type</th>
                    <th style="padding:8px 10px;text-align:left;font-weight:700;color:#4a5568;border-bottom:2px solid #e2e8f0;white-space:nowrap;">Domain</th>
                    <th style="padding:8px 10px;text-align:left;font-weight:700;color:#4a5568;border-bottom:2px solid #e2e8f0;">Sample Value</th>
                  </tr>
                </thead>
                <tbody id="patient-table-body">
                <!-- rows injected by JS below -->
                </tbody>
              </table>
            </div>

            <!-- Footer -->
            <div style="background:#fafbfc;border-top:1px solid #e2e8f0;padding:8px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
              <span style="font-size:0.72rem;color:#a0aec0;">Showing all 86 columns · This entire structure is one database table row</span>
              <span style="font-size:0.72rem;color:#e53e3e;font-weight:600;">⚠ Every query against this table loads all 86 columns into memory</span>
            </div>
          </div>

          <script>
          (function() {
            var D = {
              id:   { bg:'#f0fff4', border:'#c6f6d5', text:'#276749', label:'Identity'    },
              demo: { bg:'#fffbeb', border:'#fde68a', text:'#92400e', label:'Demographics' },
              clin: { bg:'#fff5f5', border:'#fed7d7', text:'#9b2c2c', label:'Clinical'     },
              ins:  { bg:'#ebf8ff', border:'#bee3f8', text:'#1e4e8c', label:'Insurance'    },
              care: { bg:'#e0f2fe', border:'#bae6fd', text:'#0c4a6e', label:'Care Team'    },
              leg:  { bg:'#faf5ff', border:'#d6bcfa', text:'#553c9a', label:'Legacy/Interop'}
            };
            var cols = [
              // ── IDENTITY (7) ──
              ['patient_id',               'BIGINT',      'id',   '10482917',                          'PK · auto-increment'],
              ['mrn',                      'VARCHAR(20)', 'id',   'MRN-2024-88341',                    'Medical Record Number'],
              ['first_name',               'VARCHAR(80)', 'id',   'Margaret',                          ''],
              ['last_name',                'VARCHAR(80)', 'id',   'Holloway',                          ''],
              ['date_of_birth',            'DATE',        'id',   '1961-03-14',                        ''],
              ['gender',                   'VARCHAR(20)', 'id',   'Female',                            ''],
              ['ssn',                      'CHAR(11)',     'id',   '***-**-6721',                       '⚠ PII · HIPAA'],
              // ── DEMOGRAPHICS (13) ──
              ['address_line1',            'VARCHAR(120)','demo', '4402 Elmwood Drive',                ''],
              ['address_line2',            'VARCHAR(60)', 'demo', 'Apt 3B',                            ''],
              ['city',                     'VARCHAR(60)', 'demo', 'Houston',                           ''],
              ['state',                    'CHAR(2)',      'demo', 'TX',                               ''],
              ['zip_code',                 'VARCHAR(10)', 'demo', '77024',                             ''],
              ['phone_home',               'VARCHAR(20)', 'demo', '(713) 555-0192',                   ''],
              ['phone_mobile',             'VARCHAR(20)', 'demo', '(713) 555-4807',                   ''],
              ['email',                    'VARCHAR(120)','demo', 'mholloway@email.com',               ''],
              ['emergency_contact_name',   'VARCHAR(120)','demo', 'Robert Holloway',                  ''],
              ['emergency_contact_phone',  'VARCHAR(20)', 'demo', '(713) 555-2244',                   ''],
              ['preferred_language',       'VARCHAR(40)', 'demo', 'English',                          ''],
              ['race',                     'VARCHAR(60)', 'demo', 'White',                            'OMB category'],
              ['ethnicity',                'VARCHAR(60)', 'demo', 'Non-Hispanic',                     'OMB category'],
              // ── CLINICAL (9) ──
              ['primary_diagnosis_icd10',  'VARCHAR(10)', 'clin', 'E11.9',                            'Type 2 DM, uncontrolled'],
              ['secondary_diagnosis_1',    'VARCHAR(10)', 'clin', 'I10',                              'Essential hypertension'],
              ['secondary_diagnosis_2',    'VARCHAR(10)', 'clin', 'E78.5',                            'Hyperlipidemia'],
              ['secondary_diagnosis_3',    'VARCHAR(10)', 'clin', 'M54.5',                            'Low back pain'],
              ['chief_complaint',          'TEXT',         'clin', 'Fatigue and elevated fasting glucose','Free-text; unindexed'],
              ['admission_reason',         'VARCHAR(200)','clin', 'Routine annual wellness exam',     ''],
              ['discharge_summary',        'TEXT',         'clin', '[3 paragraphs — 1,240 chars]',    '⚠ Blob in row'],
              ['last_visit_notes',         'TEXT',         'clin', '[Physician note — 870 chars]',    '⚠ Blob in row'],
              ['chronic_conditions_flag',  'TINYINT',      'clin', '1',                               'Boolean overloaded as bitmask'],
              // ── INSURANCE / BILLING (9) ──
              ['insurance_provider',       'VARCHAR(100)','ins',  'BlueCross BlueShield TX',          ''],
              ['insurance_member_id',      'VARCHAR(40)', 'ins',  'XHQ9921047-01',                   ''],
              ['group_number',             'VARCHAR(40)', 'ins',  'GRP-442891',                       ''],
              ['copay_amount',             'DECIMAL(8,2)','ins',  '35.00',                            'USD'],
              ['deductible_remaining',     'DECIMAL(10,2)','ins', '1250.00',                          'USD · resets annually'],
              ['billing_status',           'VARCHAR(30)', 'ins',  'Active',                           ''],
              ['last_claim_date',          'DATE',        'ins',  '2024-11-03',                       ''],
              ['outstanding_balance',      'DECIMAL(10,2)','ins', '185.50',                           '⚠ Financial data in clinical table'],
              ['payment_plan_flag',        'BOOLEAN',     'ins',  'FALSE',                            ''],
              // ── CARE COORDINATION (10) ──
              ['primary_care_physician_id','INT',         'care', '4419',                             'FK → physicians (missing constraint)'],
              ['referring_physician_id',   'INT',         'care', '2207',                             'FK → physicians (missing constraint)'],
              ['care_team_note',           'TEXT',         'care', 'Patient enrolled in DM mgmt program','⚠ Blob in row'],
              ['assigned_nurse',           'VARCHAR(80)', 'care', 'Sandra Okonkwo, RN',               'Free text; not FK'],
              ['attending_physician',      'VARCHAR(80)', 'care', 'Dr. James Reyes, MD',              'Free text; not FK'],
              ['last_lab_result',          'VARCHAR(200)','care', 'HbA1c: 8.1% (2024-10-15)',        'Denormalized; should be in labs table'],
              ['last_imaging_date',        'DATE',        'care', '2024-09-22',                       ''],
              ['medication_count',         'SMALLINT',    'care', '6',                                'Derived; goes stale immediately'],
              ['allergy_flags',            'VARCHAR(200)','care', 'Penicillin; Sulfa drugs',          'CSV in a column; not normalized'],
              ['advance_directive',        'VARCHAR(40)', 'care', 'DNR on file',                      ''],
              // ── LEGACY / INTEROP (38) ──
              ['hl7_v2_message_id',        'VARCHAR(60)', 'leg',  'MSG-HL7-2009-00482917',            'HL7 v2 migration 2009'],
              ['hl7_v3_patient_ref',       'VARCHAR(60)', 'leg',  'HL3-TX-0019482-A',                 'HL7 v3 migration 2014'],
              ['fhir_resource_id',         'VARCHAR(80)', 'leg',  'Patient/fhir-r4-10482917',         'FHIR R4 mapping 2021'],
              ['fhir_version',             'VARCHAR(10)', 'leg',  'R4',                               ''],
              ['legacy_emr_id',            'VARCHAR(40)', 'leg',  'EMRPRO-88341',                     'Pre-2009 system'],
              ['imported_from',            'VARCHAR(60)', 'leg',  'MedPro EMR v3.1',                  ''],
              ['v1_patient_ref',           'VARCHAR(40)', 'leg',  'V1-PT-00049182',                   'Defunct since 2011'],
              ['v2_system_ref',            'VARCHAR(40)', 'leg',  'V2-TX-HLTH-00341',                 'Defunct since 2016'],
              ['migrated_flag',            'BOOLEAN',     'leg',  'TRUE',                             'All rows are TRUE'],
              ['migration_date',           'DATETIME',    'leg',  '2021-04-12 02:14:39',              ''],
              ['old_insurance_code',       'VARCHAR(30)', 'leg',  'BCBS-TX-LEGACY',                   'Replaced by insurance_provider'],
              ['deprecated_pcp_name',      'VARCHAR(80)', 'leg',  'Dr. Alan Marsh (retired)',         'Superseded by physician_id'],
              ['deprecated_icd9_primary',  'VARCHAR(10)', 'leg',  '250.00',                           'ICD-9 retired 2015'],
              ['deprecated_icd9_secondary','VARCHAR(10)', 'leg',  '401.9',                            'ICD-9 retired 2015'],
              ['cerner_patient_id',        'VARCHAR(40)', 'leg',  'CRN-2019-048821',                  'Cerner migration artifact'],
              ['epic_mrn_ref',             'VARCHAR(40)', 'leg',  'EPIC-MRN-NULL',                    'Epic pilot — never completed'],
              ['deprecated_field_01',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_02',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_03',      'INT',         'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_04',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_05',      'TEXT',         'leg',  'NULL',                             '⚠ No owner · last write 2017'],
              ['deprecated_field_06',      'VARCHAR(100)','leg',  'NULL',                             '⚠ No owner · last write 2017'],
              ['deprecated_field_07',      'DECIMAL(8,2)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_08',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_09',      'DATETIME',    'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_10',      'INT',         'leg',  'NULL',                             '⚠ No owner'],
              ['deprecated_field_11',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_12',      'VARCHAR(255)','leg',  'NULL',                             '⚠ No owner · last write 2018'],
              ['deprecated_field_13',      'INT',         'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_14',      'TEXT',         'leg',  'NULL',                             '⚠ No owner'],
              ['deprecated_field_15',      'VARCHAR(80)', 'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_16',      'VARCHAR(255)','leg',  'NULL',                             '⚠ No owner · last write 2019'],
              ['deprecated_field_17',      'INT',         'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_18',      'VARCHAR(255)','leg',  'NULL',                             '⚠ No owner'],
              ['deprecated_field_19',      'DATETIME',    'leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_20',      'VARCHAR(255)','leg',  'NULL',                             '⚠ Unknown purpose'],
              ['deprecated_field_21',      'VARCHAR(255)','leg',  'NULL',                             '⚠ No owner · never populated'],
              ['deprecated_field_22',      'VARCHAR(255)','leg',  'NULL',                             '⚠ No owner · never populated'],
            ];
            var tbody = document.getElementById('patient-table-body');
            if (!tbody) return;
            var html = '';
            var lastDomain = null;
            var domainSectionLabels = {
              id:   '— IDENTITY (7 columns)',
              demo: '— DEMOGRAPHICS (13 columns)',
              clin: '— CLINICAL DIAGNOSES (9 columns)',
              ins:  '— INSURANCE / BILLING (9 columns)',
              care: '— CARE COORDINATION (10 columns)',
              leg:  '— LEGACY / INTEROP (38 columns)'
            };
            cols.forEach(function(r, i) {
              var domKey  = r[2];
              var d       = D[domKey];
              var rowBg   = (i % 2 === 0) ? '#ffffff' : '#fafbfc';
              // Domain section divider
              if (domKey !== lastDomain) {
                lastDomain = domKey;
                html += '<tr style="background:' + d.bg + ';border-top:2px solid ' + d.border + ';border-bottom:1px solid ' + d.border + ';">'
                  + '<td colspan="5" style="padding:5px 10px;font-size:0.68rem;font-weight:700;color:' + d.text + ';letter-spacing:0.07em;text-transform:uppercase;">'
                  + '◆ ' + d.label + ' ' + domainSectionLabels[domKey]
                  + '</td></tr>';
              }
              var isNull    = r[4] === 'NULL' || r[3] === 'NULL';
              var valueCss  = isNull
                ? 'color:#a0aec0;font-style:italic;'
                : 'color:#1a202c;';
              var noteHtml  = r[4]
                ? '<span style="font-size:0.66rem;color:' + (r[4].indexOf('⚠')>=0 ? '#c53030' : '#a0aec0') + ';margin-left:6px;">' + r[4] + '</span>'
                : '';
              html += '<tr style="background:' + rowBg + ';border-bottom:1px solid #f0f4f8;" '
                + 'onmouseover="this.style.background=\'' + d.bg + '\'" onmouseout="this.style.background=\'' + rowBg + '\'">'
                // row number
                + '<td style="padding:6px 10px;color:#cbd5e0;font-family:\'Courier New\',monospace;font-size:0.7rem;white-space:nowrap;">' + (i+1) + '</td>'
                // column name
                + '<td style="padding:6px 10px;white-space:nowrap;">'
                + '<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + d.text + ';margin-right:6px;flex-shrink:0;"></span>'
                + '<code style="font-family:\'Courier New\',monospace;font-size:0.76rem;color:' + d.text + ';font-weight:700;">' + r[0] + '</code>'
                + '</td>'
                // data type
                + '<td style="padding:6px 10px;white-space:nowrap;">'
                + '<span style="font-family:\'Courier New\',monospace;font-size:0.72rem;background:#f0f4f8;color:#4a5568;padding:1px 6px;border-radius:3px;">' + r[1] + '</span>'
                + '</td>'
                // domain badge
                + '<td style="padding:6px 10px;white-space:nowrap;">'
                + '<span style="background:' + d.bg + ';color:' + d.text + ';border:1px solid ' + d.border + ';font-size:0.65rem;font-weight:700;padding:2px 7px;border-radius:10px;">' + d.label + '</span>'
                + '</td>'
                // sample value
                + '<td style="padding:6px 10px;' + valueCss + 'font-size:0.75rem;min-width:160px;">' + r[3] + noteHtml + '</td>'
                + '</tr>';
            });
            tbody.innerHTML = html;
          })();
          </script>
          <!-- ═══ END DATABASE TABLE UI ═══ -->

          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            This is not a theoretical worst case — it is the default outcome of most EHR implementations. Diagnosis codes, insurance claims, care team assignments, and legacy HL7 migration artifacts accumulate into the same row because adding a column to the existing <code style="background:#fed7d7;color:#c53030;padding:2px 6px;border-radius:4px;">patients</code> table is always the path of least resistance for each new feature team. The billing team adds insurance columns. The clinical team adds diagnosis fields. The interoperability team adds FHIR and HL7 references. The result is a table that no single developer fully understands.
          </p>

          <div class="warning-box">
            <div class="label">🏥 WHY EHR SYSTEMS ARE ESPECIALLY VULNERABLE</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">EHR databases face three compounding pressures that accelerate god table growth: <strong>(1) regulatory mandates</strong> requiring new data fields (ICD-10 codes, HIPAA identifiers, Meaningful Use attestation fields) are added directly to existing tables rather than through schema evolution; <strong>(2) HL7/FHIR interoperability migrations</strong> deposit legacy reference columns that are never cleaned up; and <strong>(3) multi-specialty clinical workflows</strong> — from oncology to primary care — each append domain-specific columns to the shared patient record rather than introducing properly linked tables.</p>
          </div>

          <p style="color:#4a5568;line-height:1.9;margin:1rem 0;">The psychological drivers behind god table creation follow predictable patterns:</p>
          <ul class="xlist" style="color:#4a5568;margin-left:0.5rem;">
            <li><strong>Convenience over conception</strong> — Adding a column to <code>patients</code> is faster than designing a <code>patient_diagnoses</code> relationship; every team makes this trade-off once, and the damage compounds</li>
            <li><strong>Fear of schema complexity</strong> — Clinical teams worry that more tables will make the system "harder to query," failing to recognize that normalized structures make individual queries simpler and faster</li>
            <li><strong>Regulatory-driven column sprawl</strong> — Each new compliance requirement (ICD-10, SNOMED CT, HIPAA, CMS quality measures) appends fields to the existing table instead of extending the domain model</li>
            <li><strong>Accumulated migration artifacts</strong> — HL7 v2, HL7 v3, and FHIR R4 migrations each leave legacy reference columns behind, never deprecated</li>
          </ul>
        </div>

        <div id="god-failures" class="subsection" style="margin-top:2rem;">
          <h3 style="font-size:1.3rem;color:#c53030;margin-bottom:14px;">Systemic Failures of the EHR Patient God Table</h3>

          <div class="danger-box">
            <div class="label">⚡ TIGHT COUPLING ACROSS CLINICAL DOMAINS</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">When clinical diagnoses, insurance billing codes, and care team assignments all live in the <code>patients</code> table, a schema change for any one domain locks the entire table. A CMS-mandated update to ICD-10 code fields can block the scheduling system from writing appointment records. A billing integration change can trigger a full-table migration that takes the patient registration workflow offline. Domains that should be completely independent share a single point of failure.</p>
          </div>

          <div class="danger-box">
            <div class="label">📉 HIPAA SURFACE AREA EXPLOSION</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">Every column added to the <code>patients</code> table expands the Protected Health Information (PHI) footprint of every query. A scheduling query that only needs <code>patient_id</code> and <code>appointment_time</code> must touch a row containing SSN, diagnosis codes, insurance IDs, and financial data — because they all live in the same row. This violates the principle of minimum necessary access and dramatically increases HIPAA audit scope. Every application that touches the <code>patients</code> table becomes a potential PHI exposure vector.
            <a href="https://levelup.gitconnected.com/the-god-object-anti-pattern-why-you-should-avoid-it-at-all-costs-a03c4dfd7f86" class="citation" target="_blank">[6]</a></p>
          </div>

          <div class="danger-box">
            <div class="label">💥 INDEX FAILURE CASCADES IN CLINICAL WORKFLOWS</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">A hospital system documented a failure where a <code>patients</code> table with 94 columns experienced an index corruption on the <code>insurance_id</code> column. Because billing, scheduling, lab ordering, and admission workflows all read from the same table, <strong>every clinical workflow degraded simultaneously</strong> — not just billing. A problem in the financial domain caused patient check-in to time out. The on-call team could not isolate the failure because there was no domain boundary to contain it.</p>
          </div>

          <div class="warning-box" style="margin-top:1.5rem;">
            <div class="label">🔧 THE QUERY THAT FETCHES EVERYTHING TO SHOW NOTHING</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">A typical nurse station dashboard query in an EHR god table system reads: <code>SELECT * FROM patients WHERE patient_id = ?</code> — returning all 86 columns including SSN, outstanding balance, legacy HL7 identifiers, and deprecated fields from a 2009 migration, just to display the patient's name and allergies. Every page load in the application carries the weight of the entire table's history. This is not a query optimization problem — it is a schema design problem.</p>
          </div>

          <!-- Proper decomposition code example -->
          <h4 style="font-size:1.05rem;color:#02203E;margin:2rem 0 0.75rem;font-family:'Merriweather',serif;">The Correct EHR Schema: Domain Decomposition</h4>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">A properly normalized EHR design separates the six domains into independent tables, each owned by a distinct clinical or administrative team:</p>

          <div class="code-block">
<span class="cm">-- BEFORE: God Table — 86 columns, 6 domains, 1 lock surface</span>
<span class="kw">CREATE TABLE</span> <span class="fn">patients</span> (
  patient_id, mrn, first_name, last_name, dob,    <span class="cm">-- identity</span>
  address_line1, city, phone_home, race,           <span class="cm">-- demographics</span>
  primary_diagnosis_icd10, chief_complaint,        <span class="cm">-- clinical</span>
  insurance_provider, outstanding_balance,         <span class="cm">-- billing</span>
  primary_care_physician_id, care_team_note,       <span class="cm">-- care coord</span>
  fhir_resource_id, legacy_emr_id ...              <span class="cm">-- interop legacy</span>
);

<span class="cm">-- AFTER: Normalized — 6 focused tables, independent domains</span>
<span class="kw">CREATE TABLE</span> <span class="fn">patients</span>            (patient_id, mrn, first_name, last_name, dob, created_at);
<span class="kw">CREATE TABLE</span> <span class="fn">patient_demographics</span> (patient_id <span class="kw">REFERENCES</span> patients, address, phone, language, race, ethnicity);
<span class="kw">CREATE TABLE</span> <span class="fn">patient_diagnoses</span>    (id, patient_id <span class="kw">REFERENCES</span> patients, icd10_code, onset_date, status, recorded_by);
<span class="kw">CREATE TABLE</span> <span class="fn">patient_insurance</span>    (id, patient_id <span class="kw">REFERENCES</span> patients, provider, member_id, group_number, copay, deductible);
<span class="kw">CREATE TABLE</span> <span class="fn">patient_care_team</span>    (patient_id <span class="kw">REFERENCES</span> patients, physician_id, role, assigned_at);
<span class="kw">CREATE TABLE</span> <span class="fn">patient_interop_refs</span> (patient_id <span class="kw">REFERENCES</span> patients, system, external_id, version, imported_at);
</div>

          <table style="margin-top:1.5rem;">
            <thead><tr><th>Failure Mode</th><th>Root Cause in EHR God Table</th><th>Severity</th><th>Timeline</th></tr></thead>
            <tbody>
              <tr><td>Billing index failure takes check-in offline</td><td>Clinical &amp; financial domains share one table</td><td style="color:#c53030;font-weight:700;">Critical</td><td>Immediate</td></tr>
              <tr><td>ICD-10 update requires full-table migration</td><td>Diagnosis columns mixed with identity columns</td><td style="color:#c53030;font-weight:700;">Critical</td><td>Any regulatory cycle</td></tr>
              <tr><td>HIPAA audit scope covers entire application</td><td>Every query returns PHI fields unnecessarily</td><td style="color:#c53030;font-weight:700;">Critical</td><td>Ongoing / compounding</td></tr>
              <tr><td>New specialty workflow requires god table change</td><td>No domain-specific tables to extend independently</td><td style="color:#d97706;font-weight:700;">High</td><td>Every new feature</td></tr>
              <tr><td>HL7→FHIR migration leaves 30+ dead columns</td><td>No interop isolation layer</td><td style="color:#d97706;font-weight:700;">High</td><td>Every migration cycle</td></tr>
            </tbody>
          </table>
        </div>

        <div id="god-casestudy" class="subsection" style="margin-top:2rem;">
          <h3 style="font-size:1.3rem;color:#c53030;margin-bottom:14px;">Case Studies: God Tables Across Industries</h3>

          <!-- EHR Case Study -->
          <div class="industry-card" style="margin-bottom:1.25rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
              <div style="width:38px;height:38px;background:linear-gradient(135deg,#276749,#38a169);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="fas fa-heartbeat" style="color:white;font-size:14px;"></i>
              </div>
              <div>
                <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;">Regional Hospital Network — EHR Patient Table Collapse</div>
                <div style="font-size:0.78rem;color:#718096;">patients table grew from 18 → 94 columns over 11 years across 3 HL7 migration cycles</div>
              </div>
            </div>
            <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
              A regional hospital network's EHR system accumulated 11 years of clinical workflow additions, regulatory mandates, and interoperability migrations into a single <code style="background:#fed7d7;color:#c53030;padding:2px 6px;border-radius:4px;">patients</code> table that reached <strong>94 columns</strong>. The system broke down when a CMS quality reporting requirement mandated adding structured social determinants of health (SDOH) fields. The migration — which should have been an independent <code>patient_sdoh</code> table — instead required a full-table schema change that caused <strong>4 hours of downtime</strong> across admissions, scheduling, lab ordering, and the nurse station dashboard simultaneously, because all four systems queried the same god table.
            </p>
            <div class="perf-grid">
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">94</div>
                <div class="perf-lbl">Columns in patients table</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">6</div>
                <div class="perf-lbl">Clinical domains mixed together</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">4 hrs</div>
                <div class="perf-lbl">System-wide downtime from one migration</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">11 yr</div>
                <div class="perf-lbl">Accumulation across 3 HL7 cycles</div>
              </div>
            </div>
            <p style="color:#4a5568;line-height:1.9;margin-top:1rem;">
              Post-incident analysis revealed that <strong>38 of the 94 columns</strong> were orphaned legacy fields from prior HL7 v2 and HL7 v3 migrations that no active application still read — yet they were included in every <code>SELECT *</code> query across the system, bloating row sizes and consuming buffer pool memory that should have served active clinical data. The HIPAA compliance officer flagged that 11 systems had been unnecessarily reading SSN and financial data during routine scheduling queries for years.
            </p>
          </div>

          <!-- B2B SaaS Case Study -->
          <div class="industry-card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
              <div style="width:38px;height:38px;background:linear-gradient(135deg,#c53030,#e53e3e);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="fas fa-building" style="color:white;font-size:14px;"></i>
              </div>
              <div>
                <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;">B2B SaaS Platform — The Same Pattern, Different Domain</div>
                <div style="font-size:0.78rem;color:#718096;">accounts table evolved from 12 → 73 columns over 8 years</div>
              </div>
            </div>
            <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
              The god table anti-pattern is not unique to healthcare. A B2B SaaS platform's <code style="background:#fed7d7;color:#c53030;padding:2px 6px;border-radius:4px;">accounts</code> table followed an identical accumulation pattern — reaching <strong>73 columns</strong> combining authentication, billing, usage tracking, user preferences, and legacy migration data over eight years. When a billing adjustment required a schema change, it triggered a <strong>full migration spanning 47 dependent tables</strong> and consumed <strong>six months of engineering time</strong> that should have shipped customer-facing features.
              <a href="https://www.cloudthat.com/resources/blog/recognizing-and-preventing-common-data-modeling-anti-patterns/" class="citation" target="_blank">[5]</a>
            </p>
            <div class="perf-grid">
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">73</div>
                <div class="perf-lbl">Columns in one table</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">47</div>
                <div class="perf-lbl">Tables in migration blast radius</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">6 mo</div>
                <div class="perf-lbl">Dev time lost to remediation</div>
              </div>
              <div class="perf-card bad">
                <div class="perf-num" style="color:#c53030;">8 yr</div>
                <div class="perf-lbl">Accumulation period</div>
              </div>
            </div>
          </div>

          <div class="key-point" style="margin-top:1.5rem;">
            <strong>Common Thread:</strong> Whether it is a hospital's <code>patients</code> table or a SaaS platform's <code>accounts</code> table, the god table anti-pattern follows the same trajectory — a clean seed entity, years of cross-domain column accumulation, and a final catastrophic event that forces a painful remediation. The only difference in healthcare is that the stakes include patient safety and HIPAA liability alongside engineering cost.
          </div>
        </div>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 2: EAV MODEL
      ════════════════════════════════════════ -->
      <section class="section" id="eav" style="margin-top:3rem;">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:3px solid #d97706;padding-bottom:12px;margin-bottom:24px;">
          <span style="color:#d97706;">&#9888;</span> The EAV Model: Flexibility at the Cost of Performance
        </h2>

        <div id="eav-understanding" class="subsection">
          <h3 style="font-size:1.3rem;color:#b7791f;margin-bottom:14px;">Understanding EAV Architecture</h3>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            The Entity-Attribute-Value model — also known as the "one true lookup table" or "sparse matrix" — represents an anti-pattern that forces a non-relational approach onto relational database systems. In its basic form, the EAV model uses three primary tables: <code style="background:#fefcbf;color:#744210;padding:2px 6px;border-radius:4px;">objects</code>, <code style="background:#fefcbf;color:#744210;padding:2px 6px;border-radius:4px;">attributes</code>, and <code style="background:#fefcbf;color:#744210;padding:2px 6px;border-radius:4px;">attribute_values</code>. This structure theoretically allows unlimited flexibility — new attributes can be added without modifying the database schema.
            <a href="https://mikesmithers.wordpress.com/2013/12/22/the-anti-pattern-eavil-database-design/" class="citation" target="_blank">[1]</a>
          </p>

          <div class="code-block">
<span class="cm">-- The EAV "flexibility" trap: 3 tables to describe 1 product</span>
<span class="kw">SELECT</span> e.name,
       MAX(<span class="kw">CASE WHEN</span> a.name = <span class="st">'price'</span>     <span class="kw">THEN</span> av.value <span class="kw">END</span>) <span class="kw">AS</span> price,
       MAX(<span class="kw">CASE WHEN</span> a.name = <span class="st">'color'</span>     <span class="kw">THEN</span> av.value <span class="kw">END</span>) <span class="kw">AS</span> color,
       MAX(<span class="kw">CASE WHEN</span> a.name = <span class="st">'size'</span>      <span class="kw">THEN</span> av.value <span class="kw">END</span>) <span class="kw">AS</span> size,
       MAX(<span class="kw">CASE WHEN</span> a.name = <span class="st">'weight'</span>    <span class="kw">THEN</span> av.value <span class="kw">END</span>) <span class="kw">AS</span> weight,
       MAX(<span class="kw">CASE WHEN</span> a.name = <span class="st">'material'</span>  <span class="kw">THEN</span> av.value <span class="kw">END</span>) <span class="kw">AS</span> material
<span class="kw">FROM</span> <span class="fn">entities</span> e
<span class="kw">JOIN</span> <span class="fn">attribute_values</span> av <span class="kw">ON</span> av.entity_id = e.id
<span class="kw">JOIN</span> <span class="fn">attributes</span> a       <span class="kw">ON</span> a.id = av.attribute_id
<span class="kw">WHERE</span> e.type = <span class="st">'product'</span>
<span class="kw">GROUP BY</span> e.name;

<span class="cm">-- vs. proper relational design — same result, one scan:</span>
<span class="kw">SELECT</span> name, price, color, size, weight, material
<span class="kw">FROM</span> <span class="fn">products</span>;
</div>

          <div class="highlight-box">
            <strong>Performance Benchmark:</strong> A study comparing EAV versus JSONB for 10 million entities in PostgreSQL found that JSONB required only <strong>2.08 GB</strong> total storage vs. EAV's <strong>6.43 GB</strong> — and executed queries <strong>50,000× faster</strong> without indexing.
            <a href="https://coussej.github.io/2016/01/14/Replacing-EAV-with-JSONB-in-PostgreSQL/" class="citation" target="_blank">[2]</a>
          </div>

          <div class="perf-grid">
            <div class="perf-card bad">
              <div class="perf-num" style="color:#c53030;">6.43 GB</div>
              <div class="perf-lbl">EAV — 10M entities</div>
            </div>
            <div class="perf-card good">
              <div class="perf-num" style="color:#276749;">2.08 GB</div>
              <div class="perf-lbl">JSONB — same 10M entities</div>
            </div>
            <div class="perf-card bad">
              <div class="perf-num" style="color:#c53030;">Baseline</div>
              <div class="perf-lbl">EAV unindexed query speed</div>
            </div>
            <div class="perf-card good">
              <div class="perf-num" style="color:#276749;">50,000×</div>
              <div class="perf-lbl">JSONB faster (unindexed)</div>
            </div>
          </div>
        </div>

        <div id="eav-performance" class="subsection" style="margin-top:2rem;">
          <h3 style="font-size:1.3rem;color:#b7791f;margin-bottom:14px;">The Performance Degradation Problem</h3>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            Relational Database Management Systems operate most efficiently when data structures align with their optimization strategies. The EAV anti-pattern actively works against these mechanisms, creating what some database experts describe as "the worst possible design" for performance.
            <a href="https://www.cybertec-postgresql.com/en/entity-attribute-value-eav-design-in-postgresql-dont-do-it/" class="citation" target="_blank">[3]</a>
          </p>

          <div class="warning-box">
            <div class="label">🔀 QUERY COMPLEXITY EXPLOSION</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">Retrieving a single product with 15 attributes requires <strong>15 separate joins</strong> on the same <code>attribute_values</code> table. A basic <code>SELECT</code> that would be trivial in a properly normalized schema becomes an incomprehensible maze of conditional aggregations. SQL complexity grows exponentially with every additional attribute.</p>
          </div>

          <div class="warning-box">
            <div class="label">📇 INDEXING PARALYSIS</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">Traditional RDBMS optimization relies heavily on column-specific indexes. In an EAV structure, all values exist within a generic <code>Value</code> column — making it impossible to build effective indexes on specific data types or attribute ranges. Indexes on foreign key relationships provide minimal benefit for attribute-specific queries.</p>
          </div>

          <div class="warning-box">
            <div class="label">✍️ WRITE OPERATION OVERHEAD</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">Creating a single entity requires multiple <code>INSERT</code> operations across separate tables. For an entity with 15 attributes, the system performs <strong>16 separate INSERT statements</strong> instead of one. Every <code>UPDATE</code> multiplies similarly. Write throughput collapses under production load.</p>
          </div>

          <div class="warning-box">
            <div class="label">📊 STATISTICAL ANALYSIS COSTS</div>
            <p style="color:#4a5568;margin:0;line-height:1.8;">Basic analytics become prohibitively expensive. Calculating average prices across products requires scanning and joining hundreds of thousands of rows instead of performing simple columnar mathematics. Reporting latency measured in seconds degrades to minutes at scale.</p>
          </div>
        </div>

        <div id="eav-failures" class="subsection" style="margin-top:2rem;">
          <h3 style="font-size:1.3rem;color:#b7791f;margin-bottom:14px;">Real-World EAV Failures</h3>
          <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">
            The EAV anti-pattern often emerges in organizations seeking to bypass governance processes. Development teams implement EAV structures as a technical workaround to avoid tedious approval processes for schema changes — trading short-term convenience for long-term technical debt. This anti-pattern appears most frequently in:
          </p>
          <ol style="color:#4a5568;line-height:1.9;padding-left:1.5rem;margin-bottom:1.5rem;">
            <li style="margin-bottom:0.75rem;"><strong>Content Management Systems</strong> — Developers create "flexible" attribute systems that allow non-technical users to define custom fields</li>
            <li style="margin-bottom:0.75rem;"><strong>Enterprise Software</strong> — Applications supporting multiple customer configurations without proper schema design for each</li>
            <li style="margin-bottom:0.75rem;"><strong>Medical Data Systems</strong> — Systems attempting to store diverse clinical measurements without considering analytical requirements</li>
          </ol>

          <div class="industry-card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
              <div style="width:38px;height:38px;background:linear-gradient(135deg,#d97706,#f59e0b);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="fas fa-hospital" style="color:white;font-size:14px;"></i>
              </div>
              <div>
                <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;">Hospital System — EAV Patient Data Failure</div>
                <div style="font-size:0.78rem;color:#718096;">Clinical reporting became functionally impossible</div>
              </div>
            </div>
            <p style="color:#4a5568;line-height:1.9;margin-bottom:0;">
              A hospital system using EAV for patient data discovered that generating simple daily reports required complex SQL with multiple CTEs (Common Table Expressions) and <strong>15-second execution times</strong> for basic queries. The same data retrieved from properly normalized tables executed in <strong>milliseconds</strong>. The performance differential was not a configuration issue — it was a fundamental consequence of the EAV model's inability to leverage RDBMS optimization.
              <a href="https://levitation.in/posts/anti-patterns-in-database-design-lessons-from-real-world-failures" class="citation" target="_blank">[4]</a>
            </p>
          </div>
        </div>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 3: ALTERNATIVES
      ════════════════════════════════════════ -->
      <section class="section" id="alternatives" style="margin-top:3rem;">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:2px solid #e2e8f0;padding-bottom:12px;margin-bottom:24px;">
          Architectural Alternatives and Patterns
        </h2>
        <p style="color:#4a5568;line-height:1.9;margin-bottom:1.5rem;">
          Contemporary database design recognizes that traditional relational approaches may not suit every data pattern. Rather than forcing data into inappropriate relational models or creating anti-patterns, developers have access to legitimate alternatives that provide genuine flexibility without sacrificing performance.
        </p>

        <div class="success-box">
          <div class="label">✅ JSONB FOR SEMI-STRUCTURED DATA</div>
          <p style="color:#4a5568;margin:0 0 10px;line-height:1.8;">PostgreSQL's JSONB type offers a legitimate path for truly dynamic attributes. Unlike EAV tables, JSONB provides native indexing through GIN indexes, a 40% smaller storage footprint, query execution up to 50,000× faster than unindexed EAV approaches, and type safety options.
          <a href="https://coussej.github.io/2016/01/14/Replacing-EAV-with-JSONB-in-PostgreSQL/" class="citation" target="_blank">[2]</a></p>
          <div class="code-block" style="margin:0.75rem 0 0;">
<span class="cm">-- JSONB: flexibility without EAV's join tax</span>
<span class="kw">SELECT</span> id, name,
       attributes->><span class="st">'price'</span>    <span class="kw">AS</span> price,
       attributes->><span class="st">'color'</span>    <span class="kw">AS</span> color,
       attributes->><span class="st">'material'</span> <span class="kw">AS</span> material
<span class="kw">FROM</span> <span class="fn">products</span>
<span class="kw">WHERE</span> (attributes->><span class="st">'price'</span>)::<span class="kw">numeric</span> &gt; <span class="num">100</span>;

<span class="cm">-- Add GIN index for fast attribute searches</span>
<span class="kw">CREATE INDEX</span> idx_products_attrs <span class="kw">ON</span> <span class="fn">products</span> <span class="kw">USING GIN</span>(attributes);
</div>
        </div>

        <div class="highlight-box" style="margin-top:1.5rem;">
          <strong>Document Databases for Highly Variable Data:</strong> Systems requiring extensive schema flexibility may benefit from document databases like MongoDB, where dynamic structures are a first-class feature rather than an anti-pattern workaround. This is a legitimate architectural choice — not a relational database shortcut.
        </div>

        <h3 style="font-size:1.2rem;color:#02203E;margin:2rem 0 1rem;">God Table Remediation: Domain Decomposition</h3>
        <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">The cure for god tables is systematic domain decomposition — identifying the distinct business domains mixed into a single table and separating them into properly normalized structures:</p>

        <div class="code-block">
<span class="cm">-- BEFORE: God Table (73 columns, 5 domains)</span>
<span class="kw">CREATE TABLE</span> <span class="fn">accounts</span> (
  id, email, full_name,          <span class="cm">-- core</span>
  password_hash, mfa_secret,     <span class="cm">-- auth</span>
  stripe_customer_id, mrr_cents, <span class="cm">-- billing</span>
  theme, dashboard_layout,       <span class="cm">-- preferences</span>
  legacy_id, v1_user_id ...      <span class="cm">-- legacy</span>
);

<span class="cm">-- AFTER: Proper decomposition — 5 focused tables</span>
<span class="kw">CREATE TABLE</span> <span class="fn">users</span>            (id, email, full_name, created_at);
<span class="kw">CREATE TABLE</span> <span class="fn">user_auth</span>        (user_id <span class="kw">REFERENCES</span> users, password_hash, mfa_secret, last_login_ip);
<span class="kw">CREATE TABLE</span> <span class="fn">user_billing</span>     (user_id <span class="kw">REFERENCES</span> users, stripe_id, plan_id, mrr_cents);
<span class="kw">CREATE TABLE</span> <span class="fn">user_preferences</span> (user_id <span class="kw">REFERENCES</span> users, theme, language, dashboard_layout);
<span class="kw">CREATE TABLE</span> <span class="fn">user_legacy_refs</span> (user_id <span class="kw">REFERENCES</span> users, legacy_id, v1_user_id);
</div>

        <table>
          <thead><tr><th>Approach</th><th>Use When</th><th>Avoid When</th><th>Performance</th></tr></thead>
          <tbody>
            <tr><td><strong>Proper normalization</strong></td><td>Structured, known schema</td><td>Truly unknown attributes</td><td style="color:#276749;font-weight:700;">Excellent</td></tr>
            <tr><td><strong>JSONB column</strong></td><td>Dynamic attributes, same entity type</td><td>Frequent attribute-level queries</td><td style="color:#276749;font-weight:700;">Very Good</td></tr>
            <tr><td><strong>Document DB</strong></td><td>Highly variable schema by design</td><td>Complex relational queries required</td><td style="color:#276749;font-weight:700;">Good</td></tr>
            <tr><td><strong>EAV model</strong></td><td>Almost never in RDBMS</td><td>Everything in practice</td><td style="color:#c53030;font-weight:700;">Poor</td></tr>
            <tr><td><strong>God table</strong></td><td>Never</td><td>Always</td><td style="color:#c53030;font-weight:700;">Degrades rapidly</td></tr>
          </tbody>
        </table>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 4: CONSEQUENCES
      ════════════════════════════════════════ -->
      <section class="section" id="consequences" style="margin-top:3rem;">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:2px solid #e2e8f0;padding-bottom:12px;margin-bottom:24px;">
          Consequences and Systemic Impact
        </h2>

        <p style="color:#4a5568;line-height:1.9;margin-bottom:1.5rem;">
          Both EAV and god tables create technical debt that compounds exponentially over time. Database anti-patterns represent a special category of technical debt because they affect every tier of an application stack simultaneously.
        </p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin:1.5rem 0;">
          <div class="metric-card">
            <div style="font-size:1.4rem;margin-bottom:8px;">🏗️</div>
            <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;margin-bottom:8px;">Application Layer Contamination</div>
            <p style="font-size:0.88rem;color:#718096;line-height:1.7;margin:0;">When the persistence layer relies on anti-patterns, the entire application must adapt. Business logic becomes intertwined with persistence mechanisms, making codebase evolution increasingly difficult.</p>
          </div>
          <div class="metric-card">
            <div style="font-size:1.4rem;margin-bottom:8px;">⚙️</div>
            <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;margin-bottom:8px;">Operational Complexity</div>
            <p style="font-size:0.88rem;color:#718096;line-height:1.7;margin:0;">Backup and restore processes become slower and more resource-intensive. Performance tuning on flawed designs yields diminishing returns at every iteration.</p>
          </div>
          <div class="metric-card">
            <div style="font-size:1.4rem;margin-bottom:8px;">👥</div>
            <div style="font-family:'Merriweather',serif;font-weight:700;color:#02203E;margin-bottom:8px;">Team Velocity Loss</div>
            <p style="font-size:0.88rem;color:#718096;line-height:1.7;margin:0;">New developers require extensive time to understand anti-pattern structures. Simple features that should take hours require weeks. This is the most significant long-term cost — compounding developer friction.
            <a href="https://levitation.in/posts/anti-patterns-in-database-design-lessons-from-real-world-failures" class="citation" target="_blank">[4]</a></p>
          </div>
        </div>

        <h3 style="font-size:1.2rem;color:#02203E;margin:2rem 0 1rem;">Industry Economic Impact</h3>
        <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">The broader economic consequences extend beyond individual projects. Organizations encountering entrenched anti-patterns typically face three outcomes:</p>
        <ol style="color:#4a5568;line-height:1.9;padding-left:1.5rem;">
          <li style="margin-bottom:1rem;"><strong>Forced System Rewrites</strong> — In severe cases, anti-pattern databases become unmaintainable, forcing complete rewrites that include data migration, application rewrites, and user experience disruption — a cost measured in millions.</li>
          <li style="margin-bottom:1rem;"><strong>Competitive Disadvantage</strong> — While competitors advance customer-facing features, teams stuck with anti-patterns spend developer cycles on maintenance, while competitors ship customer-facing features.</li>
          <li style="margin-bottom:1rem;"><strong>Market Perception Damage</strong> — Customers experience the symptoms through slow performance, unreliable data access, and inconsistent information — directly affecting retention and reputation.</li>
        </ol>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 5: PREVENTION & RECOVERY
      ════════════════════════════════════════ -->
      <section class="section" id="prevention" style="margin-top:3rem;">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:2px solid #e2e8f0;padding-bottom:12px;margin-bottom:24px;">
          Preventive Strategies and Recovery Patterns
        </h2>

        <h3 style="font-size:1.2rem;color:#02203E;margin-bottom:1rem;">Architectural Governance</h3>
        <ul class="checklist" style="color:#4a5568;margin-bottom:1.5rem;">
          <li><strong>Database Design Reviews</strong> — Mandated architectural reviews for any non-standard schema ensure anti-patterns receive proper consideration before implementation</li>
          <li><strong>Cross-Team Standards</strong> — Standardized approaches to common data modeling challenges prevent individual teams from implementing ad-hoc anti-pattern solutions</li>
          <li><strong>Tooling Investment</strong> — Providing development teams with schema evolution tooling (Flyway, Liquibase) removes the motivation for anti-pattern adoption</li>
          <li><strong>Automated Detection</strong> — Tools like SQLCheck can identify god tables and EAV structures during development, not production</li>
        </ul>

        <h3 style="font-size:1.2rem;color:#02203E;margin-bottom:1rem;">Recovery and Migration Approaches</h3>
        <p style="color:#4a5568;line-height:1.9;margin-bottom:1rem;">When anti-patterns are already in production, systematic recovery is crucial:</p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin:1.5rem 0;">
          <div style="border:2px solid #e2e8f0;border-radius:0.75rem;padding:1.25rem;border-top:4px solid #1B6CA8;">
            <div style="font-weight:700;color:#02203E;margin-bottom:8px;font-family:'Merriweather',serif;">Phase 1 — Assess</div>
            <p style="font-size:0.85rem;color:#718096;margin:0;line-height:1.7;">Map all anti-patterns. Quantify business risk per table. Identify quick wins vs. complex migrations. Document all FK dependencies.</p>
          </div>
          <div style="border:2px solid #e2e8f0;border-radius:0.75rem;padding:1.25rem;border-top:4px solid #d97706;">
            <div style="font-weight:700;color:#02203E;margin-bottom:8px;font-family:'Merriweather',serif;">Phase 2 — Isolate</div>
            <p style="font-size:0.85rem;color:#718096;margin:0;line-height:1.7;">Freeze the god table — no new columns. Begin dual-write to new normalized tables. Write adapter layer for existing consumers.</p>
          </div>
          <div style="border:2px solid #e2e8f0;border-radius:0.75rem;padding:1.25rem;border-top:4px solid #38a169;">
            <div style="font-weight:700;color:#02203E;margin-bottom:8px;font-family:'Merriweather',serif;">Phase 3 — Migrate</div>
            <p style="font-size:0.85rem;color:#718096;margin:0;line-height:1.7;">Migrate consumers incrementally. Validate data consistency at each step. Gradually deprecate the anti-pattern table with a sunset date.</p>
          </div>
        </div>

        <div class="key-point">
          <strong>Critical:</strong> Anti-pattern recovery requires non-technical stakeholder buy-in since these changes affect development velocity and may require short-term feature deferment. Frame recovery as an investment with measurable ROI — not as "cleaning up technical debt."
        </div>
      </section>

      <!-- ═══════════════════════════════════════
           SECTION 6: PATH FORWARD
      ════════════════════════════════════════ -->
      <section class="section" id="path-forward" style="margin-top:3rem;">
        <h2 style="font-size:1.9rem;color:#02203E;border-bottom:2px solid #e2e8f0;padding-bottom:12px;margin-bottom:24px;">
          The Path Forward: Mature Database Engineering
        </h2>

        <p style="color:#4a5568;line-height:1.9;margin-bottom:1.5rem;">
          Modern database engineering recognizes that proper design represents an investment in system longevity rather than an implementation detail. Organizations succeeding with large-scale database systems demonstrate several critical characteristics:
        </p>

        <ul class="checklist" style="color:#4a5568;margin-bottom:2rem;">
          <li>They view database design as requiring senior-level technical expertise — not an entry-level concern</li>
          <li>They invest in tooling and processes that make correct design choices easier than incorrect ones</li>
          <li>They recognize when anti-patterns have been introduced and develop systematic approaches to address them</li>
          <li>They treat schema evolution as a first-class engineering discipline with tooling, review, and governance</li>
        </ul>

        <p style="color:#4a5568;line-height:1.9;margin-bottom:1.5rem;">
          The EAV and god table anti-patterns serve as cautionary tales that illustrate how attempts to circumvent relational database design principles ultimately create far more complex problems than they solve. Understanding these anti-patterns helps database professionals recognize early warning signs and implement sustainable architectures that scale with business growth rather than becoming liabilities that constrain future development.
        </p>

        <div style="background:linear-gradient(135deg,#1a0a0a,#6b2d2d);border-radius:1rem;padding:2rem;color:white;margin:2rem 0;">
          <div style="font-family:'Merriweather',serif;font-size:1.15rem;font-weight:700;margin-bottom:12px;">Detect Anti-Patterns in Your Production Database</div>
          <p style="font-size:0.88rem;color:rgba(255,255,255,0.65);margin-bottom:20px;line-height:1.7;">ThunderScan automatically identifies god tables, EAV abuse, missing FK constraints, normalization violations, and 40+ other anti-patterns — with AI-generated remediation SQL and prioritized action plans.</p>
          <a href="/app/login" style="display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#c53030,#e53e3e);color:#fff;padding:11px 24px;border-radius:10px;font-size:0.9rem;font-weight:700;text-decoration:none;">
            <i class="fas fa-bolt"></i> Scan My Database Free
          </a>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>Smithers, M. (2013). <a href="https://mikesmithers.wordpress.com/2013/12/22/the-anti-pattern-eavil-database-design/" class="citation" target="_blank" rel="noopener">The Anti-Pattern: EAVil Database Design.</a></li>
            <li>Coussement, J. (2016). <a href="https://coussej.github.io/2016/01/14/Replacing-EAV-with-JSONB-in-PostgreSQL/" class="citation" target="_blank" rel="noopener">Replacing EAV with JSONB in PostgreSQL.</a></li>
            <li>CYBERTEC PostgreSQL. <a href="https://www.cybertec-postgresql.com/en/entity-attribute-value-eav-design-in-postgresql-dont-do-it/" class="citation" target="_blank" rel="noopener">EAV Design in PostgreSQL: Don't Do It.</a> <em>(Page exists; access may require direct browser navigation.)</em></li>
            <li>Levitation Engineering. <a href="https://levitation.in/posts/anti-patterns-in-database-design-lessons-from-real-world-failures" class="citation" target="_blank" rel="noopener">Anti-Patterns in Database Design: Lessons from Real-World Failures.</a></li>
            <li>CloudThat. <a href="https://www.cloudthat.com/resources/blog/recognizing-and-preventing-common-data-modeling-anti-patterns/" class="citation" target="_blank" rel="noopener">Recognizing and Preventing Common Data Modeling Anti-Patterns.</a></li>
            <li>Level Up Coding. <a href="https://levelup.gitconnected.com/the-god-object-anti-pattern-why-you-should-avoid-it-at-all-costs-a03c4dfd7f86" class="citation" target="_blank" rel="noopener">The God Object Anti-Pattern: Why You Should Avoid It At All Costs.</a></li>
          </ol>
        </div>

      </section>

    </main>
  </div>
</div>


<!-- Further Reading from the Author -->
<div class="container mx-auto px-4 max-w-6xl" style="margin-bottom:2rem;">
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:2.5rem;">
    <div></div>
    <div><div style="background:linear-gradient(135deg,#fffbeb,#fefce8);border:1.5px solid #fde68a;border-radius:14px;padding:1.5rem 1.75rem;margin-bottom:2rem;">
          <h4 style="font-weight:700;color:#92400e;margin-bottom:1rem;font-size:0.95rem;display:flex;align-items:center;gap:8px;">
            <i class="fas fa-pen-nib" style="color:#d97706;"></i>Further Reading from the Author
          </h4>
          <p style="font-size:0.82rem;color:#78350f;margin-bottom:1rem;line-height:1.6;">Isaac Shi writes about AI, software, and entrepreneurship at <a href="https://www.isaacshi.com/essays" style="color:#d97706;font-weight:600;text-decoration:none;" target="_blank" rel="noopener">isaacshi.com</a>. These essays provide the strategic and philosophical context behind this thesis.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <a href="https://www.isaacshi.com/essays/the-narrative-trap" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">The Narrative Trap</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">Anti-patterns survive because teams tell themselves a convincing story — why data and rigorous analysis must always overrule the comfortable narrative.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/dont-code-before-reading-this" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Don't Code Before Reading This</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">The engineering culture essay — bad patterns come from the same kitchen chaos Bourdain described, and fixing them starts with craft and discipline.</div>
            </a>
          </div>
        </div>
    </div>
  </div>
</div>
<!-- SHARE BAR -->
<div class="container mx-auto px-4 max-w-6xl pb-8 no-print">
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:2.5rem;">
    <div></div>
    <div>
    <div style="background:#f0f6fb;border:1.5px solid #dce8f5;border-radius:14px;padding:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
    <div>
      <div style="font-family:'Inter',sans-serif;font-size:1rem;font-weight:700;color:#02203E;margin-bottom:4px;">Found this useful?</div>
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more engineers recognize costly database anti-patterns.</div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <a id="li-share-btn" href="#" target="_blank" rel="noopener noreferrer"
         style="font-family:'Inter',sans-serif;font-size:0.85rem;font-weight:700;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;background:#0077b5;display:inline-flex;align-items:center;gap:7px;">
        <i class="fab fa-linkedin"></i> Share on LinkedIn
      </a>
      <a href="#" onclick="window.open('https://x.com/intent/tweet?url='+encodeURIComponent(window.location.href)+'&text='+encodeURIComponent(document.title),'_blank');return false;"
         style="font-family:'Inter',sans-serif;font-size:0.85rem;font-weight:700;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;background:#000;border:1px solid #333;display:inline-flex;align-items:center;gap:7px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        Share on X
      </a>
      <a href="#" onclick="window.print();return false;" class="pdf-btn"
         style="font-family:'Inter',sans-serif;font-size:0.85rem;font-weight:700;color:#1B6CA8;text-decoration:none;padding:10px 20px;border-radius:8px;background:#fff;border:1.5px solid #dce8f5;display:inline-flex;align-items:center;gap:7px;">
        <i class="fas fa-file-pdf"></i> Download PDF
      </a>
    </div>
  </div>
  <script>
    document.querySelectorAll('#li-share-btn').forEach(function(btn) {
      btn.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(window.location.href);
    });
  </script>
    </div>
  </div>
</div>

<!-- CONTINUE READING NAV -->
<div style="background:#f0f6fb;border-top:2px solid #dce8f5;padding:36px 24px 40px;margin-top:0;">
  <div style="max-width:1200px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:20px;">
      <span style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Continue Reading</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;" class="art-nav-grid">
      <a href="/thesis/Vector-Databases-and-Embedding-Architecture" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#6366f1';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#6366f1;background:rgba(99,102,241,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Infrastructure</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">Vector Databases &amp; Embedding Architecture</div>
      </a>
      <a href="/thesis/From-CRUD-to-Cognition" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">From CRUD to Cognition: Why Databases Must Evolve</div>
      </a>
    </div>
  </div>
</div>
<style>@media(max-width:640px){.art-nav-grid{grid-template-columns:1fr!important;}}</style>

<div style="background:#02203E;color:rgba(255,255,255,0.45);text-align:center;padding:28px 24px;font-size:0.8rem;margin-top:0;">
  © 2026 <a href="/" style="color:rgba(255,255,255,0.6);text-decoration:none;">Thor ThunderScan</a>
  &nbsp;·&nbsp;
  <a href="/thesis" style="color:rgba(255,255,255,0.6);text-decoration:none;">← Back to Thesis</a>
  &nbsp;·&nbsp;
  <a href="/app/login" style="color:#6aab84;text-decoration:none;font-weight:600;">Start Scanning →</a>
</div>

<div class="print-end-logo">
  <img src="/static/thunderscan-logo.svg" alt="Thor ThunderScan" style="height:36px;width:auto;opacity:0.7;" />
  <div style="font-size:7pt;color:#94a3b8;margin-top:5pt;letter-spacing:0.06em;font-family:'Inter',Arial,sans-serif;">thunderscan.ai</div>
</div>

<script>
(function() {
  var tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  var sectionIds = tocLinks.map(function(a) { return a.getAttribute('href').slice(1); });
  var sections = sectionIds.map(function(id) { return document.getElementById(id); }).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  var visibleSet = new Set();
  function setActive() {
    var activeId = null;
    for (var i = 0; i < sections.length; i++) {
      if (visibleSet.has(sections[i].id)) { activeId = sections[i].id; break; }
    }
    tocLinks.forEach(function(a) {
      a.classList.toggle('toc-active', a.getAttribute('href') === '#' + activeId);
    });
  }
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) visibleSet.add(e.target.id);
      else visibleSet.delete(e.target.id);
    });
    setActive();
  }, { rootMargin: '-10% 0px -70% 0px', threshold: 0 });
  sections.forEach(function(s) { observer.observe(s); });
})();
</script>
</body>
</html>`)
})
