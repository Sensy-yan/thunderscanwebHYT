import { Hono } from 'hono'
export const articleCrudToCognitionApp = new Hono()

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
  .metric-card, .phase-card, .industry-card, .gap-card {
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
  #progress-bar { display: none !important; }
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
    <a href="/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Database Design Anti-Patterns: God Tables & EAV</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/THOR-Text-to-SQL-Engine" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">THOR: The Plain-English SQL Engine</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleCrudToCognitionApp.get('/thesis/From-CRUD-to-Cognition', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>From CRUD to Cognition — Thor ThunderScan Thesis</title>
  <meta property="og:title" content="From CRUD to Cognition: The AI Data Layer Revolution"/>
  <meta property="og:description" content="How enterprise databases must evolve beyond simple CRUD operations to support AI cognition — memory systems, semantic search, and intelligent data architecture."/>
  <meta property="og:image" content="${baseUrl}/static/og-crud-to-cognition.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/From-CRUD-to-Cognition"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-crud-to-cognition.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.85; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }

    .article-branded-header {
      background: linear-gradient(135deg, #111827 0%, #1e3a5a 40%, #1d6fa8 80%, #2D8CC4 100%);
      color: white; padding: 2.8rem 0 2.4rem;
      position: relative; overflow: hidden;
    }
    .article-branded-header::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 70% 50%, rgba(245,158,11,0.08) 0%, transparent 60%);
      pointer-events: none;
    }
    .hero-grid {
      display: grid; grid-template-columns: 1fr auto;
      gap: 2.4rem; align-items: center; text-align: left;
      position: relative; z-index: 1;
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

    .section { margin-bottom: 3.5rem; }
    .subsection { margin-bottom: 2rem; padding-left: 1.5rem; border-left: 4px solid #1B6CA8; }

    .highlight-box { background: #f0f6fb; border-left: 4px solid #1B6CA8; padding: 1.5rem 1.75rem; margin: 1.75rem 0; border-radius: 0 10px 10px 0; }
    .warning-box   { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.06em; margin-bottom: 5px; }
    .success-box   { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.06em; margin-bottom: 5px; }
    .danger-box    { background: #fff5f5; border-left: 4px solid #e53e3e; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .danger-box .label { color: #c53030; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.06em; margin-bottom: 5px; }

    /* Pull-quote: for the human-voice moments */
    .pull-quote {
      margin: 2rem 0;
      padding: 1.5rem 2rem;
      background: linear-gradient(135deg, #f7f9fc, #edf2f7);
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      position: relative;
    }
    .pull-quote::before {
      content: '"';
      position: absolute; top: -10px; left: 20px;
      font-size: 5rem; color: #1B6CA8; opacity: 0.15;
      font-family: 'Merriweather', serif; line-height: 1;
    }
    .pull-quote p {
      font-family: 'Merriweather', serif;
      font-style: italic;
      font-size: 1.15rem;
      color: #2d3748;
      line-height: 1.7;
      margin: 0;
    }
    .pull-quote .attribution {
      margin-top: 0.75rem;
      font-size: 0.82rem;
      color: #718096;
      font-style: normal;
      font-family: 'Inter', sans-serif;
    }

    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 1.75rem; border-radius: 0.75rem; position: sticky; top: 5rem; border: 1px solid #e2e8f0; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a:last-child { border-bottom: none; }

    .metric-card { background: white; border: 2px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; transition: all 0.3s; }
    .metric-card:hover { border-color: #1B6CA8; box-shadow: 0 8px 24px rgba(27,108,168,0.12); }
    .metric-value { color: #1B6CA8; font-size: 2rem; font-weight: 800; font-family: 'Inter', sans-serif; }

    .code-block { background: #1a202c; color: #e2e8f0; padding: 1.5rem; border-radius: 0.75rem; font-family: 'Courier New', monospace; font-size: 0.84rem; overflow-x: auto; margin: 1.5rem 0; line-height: 1.65; }
    .code-block .kw  { color: #f6ad55; }
    .code-block .cm  { color: #68d391; }
    .code-block .st  { color: #90cdf4; }
    .code-block .fn  { color: #fc8181; }
    .code-block .num { color: #b794f4; }

    /* Evolution timeline */
    .timeline { position: relative; padding-left: 2.5rem; }
    .timeline::before { content: ''; position: absolute; left: 10px; top: 0; bottom: 0; width: 2px; background: linear-gradient(to bottom, #1B6CA8, #f59e0b); }
    .timeline-item { position: relative; margin-bottom: 2rem; }
    .timeline-item::before {
      content: ''; position: absolute; left: -2.08rem; top: 6px;
      width: 12px; height: 12px;
      background: #1B6CA8; border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 0 2px #1B6CA8;
    }
    .timeline-item.current::before { background: #f59e0b; box-shadow: 0 0 0 2px #f59e0b; }
    .timeline-era { font-size: 0.75rem; font-weight: 800; color: #1B6CA8; letter-spacing: 0.07em; text-transform: uppercase; margin-bottom: 3px; }
    .timeline-item.current .timeline-era { color: #d97706; }

    /* The "five gaps" cards */
    .gap-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 1.25rem 1.5rem;
      margin-bottom: 1rem;
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: box-shadow 0.2s;
    }
    .gap-card:hover { box-shadow: 0 4px 20px rgba(27,108,168,0.1); }
    .gap-number {
      display: flex; align-items: center; justify-content: center;
      min-width: 36px; height: 36px;
      background: linear-gradient(135deg, #02203E, #1B6CA8);
      color: white; border-radius: 8px;
      font-weight: 800; font-size: 0.9rem;
    }

    /* Architecture layers diagram */
    .arch-layer {
      padding: 1rem 1.5rem;
      border-radius: 8px;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }

    html { scroll-padding-top: 80px; }

    .pattern-badge { display: inline-block; background: rgba(27,108,168,0.1); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; border: 1px solid rgba(27,108,168,0.2); }
    .amber-badge   { display: inline-block; background: rgba(245,158,11,0.12); color: #b45309; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; border: 1px solid rgba(245,158,11,0.3); }

    /* Reading progress bar */
    #progress-bar {
      position: fixed; top: 0; left: 0; height: 3px; width: 0%;
      background: linear-gradient(90deg, #1B6CA8, #f59e0b);
      z-index: 9999; transition: width 0.1s;
    }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
<div id="progress-bar"></div>
<script>
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
  });
</script>

${ARTICLE_NAV}

<!-- ─── HERO ─── -->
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
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.35);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-brain" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">AI Architecture</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">From CRUD to Cognition: Why Databases Must Evolve in the AI Era</h1>
        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">The five structural gaps separating a CRUD database from a cognitive data layer — and the additive path to close them</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">September 30, 2025</div>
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
<div class="container mx-auto px-4 max-w-6xl py-12">
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-10">

    <!-- ── TOC ── -->
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-size:0.95rem;font-weight:700;margin-bottom:1rem;color:#02203E;">
          <i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents
        </h3>
        <a href="#introduction">The Infrastructure Gap</a>
        <a href="#fifty-years">A Half-Century of Transactional Databases</a>
        <a href="#what-is-crud">What Is CRUD?</a>
        <a href="#the-problem">The Structural Mismatch</a>
        <a href="#five-gaps">The Five Cognitive Gaps</a>
        <a href="#what-ai-actually-needs">What AI Actually Needs From a Database</a>
        <a href="#the-cognitive-stack">The Cognitive Data Stack</a>
        <a href="#not-a-rewrite">An Additive Migration Path</a>
        <a href="#conclusion">What Comes Next</a>
      </div>


    </div>

    <!-- ── MAIN ── -->
    <div class="lg:col-span-3">

      <!-- INTRODUCTION -->
      <section id="introduction" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The Infrastructure Gap</h2>

        <p class="leading-relaxed mb-5">Across ThunderScan's analysis of production databases in over a thousand B2B software companies, a consistent failure pattern emerges: AI-powered features underperform not because the models are poorly trained, but because the underlying data infrastructure was never designed to support cognitive workloads. The embedding model is sound. The prompt engineering is competent. The retrieval pipeline, however, is querying a database that was architected for a fundamentally different purpose — and the mismatch produces outputs that are subtly, persistently wrong in ways that erode user trust without triggering any obvious error.</p>

        <p class="leading-relaxed mb-5">The root of this problem is structural. Relational databases — and the CRUD operational model they implement — were designed to store discrete facts and retrieve them on demand with exact precision. They are extraordinarily effective at this task. What they were not designed to do is support the kinds of queries that AI systems require: semantic similarity search, temporal reasoning, cross-session memory, graph traversal, and multimodal retrieval. These are not missing features that a configuration change can unlock. They represent a different computational paradigm entirely.</p>

        <div class="highlight-box">
          <p style="margin-bottom:0;"><strong style="color:#02203E;">The core thesis of this paper:</strong> The transition from CRUD to cognition is not a model problem — it is a data architecture problem. Teams that recognize this distinction and address it structurally build AI features that work reliably at scale. Teams that do not spend months debugging infrastructure failures that present as model failures.</p>
        </div>
      </section>

      <!-- FIFTY YEARS -->
      <section id="fifty-years" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">A Half-Century of Transactional Databases</h2>

        <p class="leading-relaxed mb-5">To evaluate why databases are structurally misaligned with AI requirements, it is necessary to understand the design goals they were actually built to achieve.</p>

        <p class="leading-relaxed mb-5">In 1970, Edgar Codd published his <a href="https://dl.acm.org/doi/10.1145/362384.362685" class="citation" target="_blank" rel="noopener">relational model</a> at IBM — a rigorous application of set theory and predicate logic to the problem of data management. The model's premise was elegant: organize data into normalized tables, enforce relationships through keys, and expose a declarative query interface. For the next three decades, every major enterprise system ran on this foundation, because the operational requirement was well-defined: <strong>store facts reliably, retrieve them exactly, update them atomically.</strong></p>

        <div class="timeline" style="margin: 2rem 0;">
          <div class="timeline-item">
            <div class="timeline-era">1970s – 1990s · The Relational Era</div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">SQL, normalization, ACID transactions. The job: reliably record business events. Oracle, IBM DB2, and later PostgreSQL and MySQL become the backbone of every enterprise. CRUD is invented — and it is exactly what was needed.</p>
          </div>
          <div class="timeline-item">
            <div class="timeline-era">2000s – 2010s · The Web Scale Panic</div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">The internet breaks relational assumptions. Google, Amazon, and Facebook need horizontal scale that SQL cannot provide at their velocity. NoSQL emerges — MongoDB, Cassandra, Redis, DynamoDB. The trade: consistency and structure for speed and scale. The world accepts "eventually consistent" as a reasonable bargain.</p>
          </div>
          <div class="timeline-item">
            <div class="timeline-era">2010s · The Analytics Divorce</div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Reporting queries begin killing production databases. The industry separates OLTP from OLAP. Data warehouses — Redshift, BigQuery, Snowflake — take over analytics. Data pipelines grow complex. Two databases now do the work one used to do, and someone has to keep them in sync.</p>
          </div>
          <div class="timeline-item">
            <div class="timeline-era">2015 – 2022 · The Specialization Explosion</div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Graph databases for relationships. Time-series for IoT. Document stores for flexibility. Search engines for full-text. The "right tool for the job" philosophy spawns a 20-database production stack that no one fully understands.</p>
          </div>
          <div class="timeline-item current">
            <div class="timeline-era">2023 – Now · The Cognitive Reckoning</div>
            <p style="font-size:0.92rem;color:#555;margin:0;"><strong>AI arrives — and none of the above was designed for it.</strong> LLMs need semantic search. Agents need persistent memory. RAG pipelines need temporal context. Recommendation engines need graph traversal and vector similarity in the same query. The infrastructure wasn't built for cognition. It was built for storage.</p>
          </div>
        </div>

        <p class="leading-relaxed">Each architectural era addressed a genuine operational constraint. None was designed in anticipation of a system that must <em>reason</em> over data rather than merely retrieve it.</p>
      </section>

      <!-- WHAT IS CRUD -->
      <section id="what-is-crud" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">What Is CRUD?</h2>

        <p class="leading-relaxed mb-5">A precise understanding of the CRUD model is necessary before analyzing its limitations in an AI context. <strong>CRUD</strong> — <strong>C</strong>reate, <strong>R</strong>ead, <strong>U</strong>pdate, <strong>D</strong>elete — defines the four canonical operations through which software systems interact with persistent data. The model has been the foundation of application development since the relational model was established in 1970, and it remains the dominant interaction pattern in production systems today.</p>

        <!-- CRUD Illustration -->
        <div style="margin:2rem 0;text-align:center;">
          <img src="/static/crud-explainer.png" alt="CRUD for Databases: Create (Add New Record), Read (View Records), Update (Edit Record), Delete (Remove Record)" style="max-width:100%;width:680px;border-radius:12px;box-shadow:0 4px 24px rgba(2,32,62,0.10);border:1px solid #e2e8f0;" />
          <p style="font-size:0.8rem;color:#718096;margin-top:0.75rem;font-style:italic;">The four CRUD operations — the complete vocabulary of traditional database interaction.</p>
        </div>

        <p class="leading-relaxed mb-5">Each letter maps to a precisely defined database operation:</p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin:1.5rem 0 2rem;">
          <div style="background:#f0f9f0;border:1px solid #c6e6c6;border-radius:10px;padding:1.1rem 1.3rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:0.5rem;">
              <span style="background:#16a34a;color:white;font-weight:800;font-size:1.1rem;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">C</span>
              <strong style="color:#166534;font-size:1rem;">Create</strong>
            </div>
            <p style="font-size:0.88rem;color:#4a5568;margin:0;">Insert a new record into the database. A user signs up → a new row is written to the <code>users</code> table. An order is placed → a new row appears in <code>orders</code>.</p>
            <div style="margin-top:0.6rem;font-family:'Courier New',monospace;font-size:0.78rem;background:#dcfce7;color:#166534;padding:5px 8px;border-radius:5px;">INSERT INTO users (name, email) VALUES ('Alice', 'a@co.com')</div>
          </div>
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:1.1rem 1.3rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:0.5rem;">
              <span style="background:#2563eb;color:white;font-weight:800;font-size:1.1rem;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">R</span>
              <strong style="color:#1d4ed8;font-size:1rem;">Read</strong>
            </div>
            <p style="font-size:0.88rem;color:#4a5568;margin:0;">Retrieve existing records. A dashboard loads → a SELECT query fetches rows matching a condition. A search box fires → the database returns matching results.</p>
            <div style="margin-top:0.6rem;font-family:'Courier New',monospace;font-size:0.78rem;background:#dbeafe;color:#1d4ed8;padding:5px 8px;border-radius:5px;">SELECT * FROM orders WHERE user_id = 42</div>
          </div>
          <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:1.1rem 1.3rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:0.5rem;">
              <span style="background:#d97706;color:white;font-weight:800;font-size:1.1rem;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">U</span>
              <strong style="color:#92400e;font-size:1rem;">Update</strong>
            </div>
            <p style="font-size:0.88rem;color:#4a5568;margin:0;">Modify an existing record. A user changes their email → one row is updated. An order ships → its status field changes from <code>'pending'</code> to <code>'shipped'</code>.</p>
            <div style="margin-top:0.6rem;font-family:'Courier New',monospace;font-size:0.78rem;background:#fef3c7;color:#92400e;padding:5px 8px;border-radius:5px;">UPDATE orders SET status='shipped' WHERE id=1337</div>
          </div>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:1.1rem 1.3rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:0.5rem;">
              <span style="background:#dc2626;color:white;font-weight:800;font-size:1.1rem;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">D</span>
              <strong style="color:#991b1b;font-size:1rem;">Delete</strong>
            </div>
            <p style="font-size:0.88rem;color:#4a5568;margin:0;">Remove a record permanently. A user cancels their account → their row is deleted. A product is discontinued → it is removed from the catalog.</p>
            <div style="margin-top:0.6rem;font-family:'Courier New',monospace;font-size:0.78rem;background:#fee2e2;color:#991b1b;padding:5px 8px;border-radius:5px;">DELETE FROM users WHERE id = 99 AND status='cancelled'</div>
          </div>
        </div>

        <p class="leading-relaxed mb-5">For fifty years, virtually every business application — from payroll systems to e-commerce platforms to CRM tools — was built on combinations of these four operations. The pattern's power lies in its precision: any interaction that can be expressed as a Create, Read, Update, or Delete will be executed by a relational database with sub-millisecond latency, full ACID compliance, and predictable behavior at scale.</p>

        <div class="highlight-box">
          <p style="margin-bottom:0.75rem;"><strong style="color:#02203E;"><i class="fas fa-lightbulb mr-2" style="color:#1B6CA8;"></i>Why CRUD Works So Well</strong></p>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:0.5rem;">CRUD's genius is its precision. Every operation has a deterministic, exact answer:</p>
          <ul style="font-size:0.9rem;color:#4a5568;margin:0.5rem 0 0 1.2rem;line-height:2;">
            <li><strong>Exact key lookup:</strong> "Get user with id=42" always returns exactly one row — or nothing.</li>
            <li><strong>Atomic writes:</strong> Either the record is saved completely, or it isn't. No partial states.</li>
            <li><strong>Predictable performance:</strong> With proper indexing, CRUD queries return in microseconds regardless of table size.</li>
            <li><strong>ACID guarantees:</strong> Transactions are Atomic, Consistent, Isolated, and Durable — the bedrock of financial and business data integrity.</li>
          </ul>
        </div>

        <p class="leading-relaxed mb-5">The CRUD model also maps directly to how organizations conceptualize business records: entities are created, queried, modified, and eventually removed. The model is intuitive, standardized, and teachable. SQL — the language implementing CRUD on relational systems — became the most widely deployed query language in computing history.</p>

        <div class="pull-quote">
          <p>CRUD is not a limitation. It is a precisely engineered solution to a well-defined problem. The challenge is that the problem AI systems present is categorically different — and was never part of CRUD's design specification.</p>
        </div>

        <p class="leading-relaxed">When AI systems are layered onto CRUD-optimized databases, they encounter a fundamental category error: the database is designed to answer "what is the current value of this field?" — not "what does this data <em>mean</em> in context?" That distinction is the analytical focus of everything that follows.</p>
      </section>

      <!-- THE PROBLEM WITH "GOOD ENOUGH" -->
      <section id="the-problem" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The Structural Mismatch</h2>

        <p class="leading-relaxed mb-5">The databases underpinning most AI-powered features today were not designed with cognitive workloads in mind. <strong>They were designed to answer transactional queries:</strong></p>

        <ul style="margin:1rem 0 1.5rem 1.5rem;line-height:2.2;color:#4a5568;">
          <li><em>"What did user 42 order last Tuesday?"</em></li>
          <li><em>"How many active subscriptions do we have?"</em></li>
          <li><em>"Update the status of order 1,337 to 'shipped'."</em></li>
        </ul>

        <p class="leading-relaxed mb-5">These are CRUD queries. They are precise, deterministic, and well-served by any properly indexed relational database — executing in under 5 milliseconds with ACID guarantees at high concurrency. That performance is a genuine engineering achievement, not a shortcoming.</p>

        <p class="leading-relaxed mb-5">AI systems, however, require a fundamentally different query contract:</p>

        <ul style="margin:1rem 0 1.5rem 1.5rem;line-height:2.2;color:#4a5568;">
          <li><em>"What does this user's behavior over the last six months <strong>suggest</strong> about their intent?"</em></li>
          <li><em>"Which documents in our knowledge base are <strong>semantically similar</strong> to this support ticket?"</em></li>
          <li><em>"Given everything this agent has learned across 200 conversations, what does it <strong>remember</strong> about this customer?"</em></li>
        </ul>

        <div class="warning-box">
          <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> THE MISMATCH</div>
          <p>A traditional database is extraordinarily good at retrieving the <strong>exact record you ask for</strong>. It has no concept of <em>approximately relevant</em>, <em>contextually similar</em>, or <em>temporally significant</em>. These are not missing features. They are fundamentally different modes of computation — and they require fundamentally different architectural thinking.</p>
        </div>

        <p class="leading-relaxed">Organizations that recognize this architectural distinction early — and design deliberately around it — produce AI features that perform reliably in production. Those that layer AI directly onto an unreconstructed CRUD stack consistently encounter problems that present as model failures but are, on investigation, infrastructure failures.</p>
      </section>

      <!-- THE FIVE COGNITIVE GAPS -->
      <section id="five-gaps" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The Five Cognitive Gaps</h2>
        <p class="leading-relaxed mb-6">Through ThunderScan's analysis of production databases, five specific structural gaps have been identified that prevent a conventional CRUD database from supporting cognitive workloads. None are catastrophic in isolation. Together, they account for the majority of AI production failures — incidents that occur not during training, but at inference time, under real load, with real users.</p>

        <div class="gap-card">
          <div class="gap-number">1</div>
          <div>
            <div style="font-weight:700;margin-bottom:4px;">No Semantic Layer <span class="pattern-badge" style="margin-left:8px;">Vector Gap</span></div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Relational databases match data by <em>exact value</em>. AI needs to match by <em>meaning</em>. A support ticket that says "my account won't load" and a help article titled "login troubleshooting" share no words in common — but they are semantically related. Without a vector embedding layer alongside your structured data, your AI is working blind, limited to keyword coincidence rather than conceptual understanding.</p>
          </div>
        </div>

        <div class="gap-card">
          <div class="gap-number">2</div>
          <div>
            <div style="font-weight:700;margin-bottom:4px;">Amnesia by Design <span class="pattern-badge" style="margin-left:8px;">Memory Gap</span></div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Traditional databases are designed to reflect current state. They store <em>what is true now</em> — and overwrite the past. An AI agent, by contrast, learns from history. It needs to know not just that a customer is on Plan B today, but that they were on Plan A six months ago, downgraded after a billing dispute, re-engaged after a support call, and have been a net promoter since. That narrative is the intelligence. Most databases discard it silently with every UPDATE.</p>
          </div>
        </div>

        <div class="gap-card">
          <div class="gap-number">3</div>
          <div>
            <div style="font-weight:700;margin-bottom:4px;">Flat Relationships <span class="pattern-badge" style="margin-left:8px;">Graph Gap</span></div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Foreign keys model relationships at one degree of separation. But intelligence — human or artificial — thinks in networks. "Who influenced this user's purchase?" requires traversing a graph of referrals, social connections, shared account activity, and communication history — a query that explodes into hundreds of self-joins in SQL, and is native in a graph database. AI-powered features like fraud detection, recommendation engines, and influence mapping all live here.</p>
          </div>
        </div>

        <div class="gap-card">
          <div class="gap-number">4</div>
          <div>
            <div style="font-weight:700;margin-bottom:4px;">No Notion of "Now vs. Then" <span class="pattern-badge" style="margin-left:8px;">Temporal Gap</span></div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Most production databases have a <code>created_at</code> column. Very few have true bi-temporal modeling — the ability to distinguish between <em>when something happened in the real world</em> and <em>when we recorded it in the database</em>. For AI training, this difference is critical. A model trained on data that conflates transaction time with record time will learn subtly incorrect causal patterns — and produce subtly incorrect predictions that are nearly impossible to debug.</p>
          </div>
        </div>

        <div class="gap-card">
          <div class="gap-number">5</div>
          <div>
            <div style="font-weight:700;margin-bottom:4px;">Structured-Only Thinking <span class="pattern-badge" style="margin-left:8px;">Modality Gap</span></div>
            <p style="font-size:0.92rem;color:#4a5568;margin:0;">Real-world intelligence is multimodal. A customer's support email, their product screenshot, their voice note — these carry as much signal as any structured field. A CRUD database stores a file path and calls it done. A cognitive data layer can index the <em>semantic content</em> of that email, the <em>visual embedding</em> of that screenshot, and the <em>sentiment trajectory</em> of that voice note — making them first-class citizens of your data model, not orphaned blobs in an S3 bucket.</p>
          </div>
        </div>
      </section>

      <!-- NATURE IMAGE 1 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(17,24,39,0.13);">
        <img src="/static/img-crud-1.jpg" alt="Winding river through a mountain valley — a long journey, changing course without losing direction" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          Database architecture has evolved through discrete eras, each solving the constraints of its time — none designed for the cognitive demands that AI systems impose.
        </p>
      </div>

      <!-- WHAT AI ACTUALLY NEEDS -->
      <section id="what-ai-actually-needs" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">What AI Actually Needs From a Database</h2>

        <p class="leading-relaxed mb-5">To be concrete about the requirements: when an AI-powered product feature is built — a recommendation engine, a support copilot, a document retrieval system, or an autonomous agent — the data infrastructure must support a query contract that CRUD was never designed to fulfill.</p>

        <table>
          <thead>
            <tr>
              <th>What AI Needs</th>
              <th>CRUD Database</th>
              <th>Cognitive Layer Required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Semantic similarity search</strong><br/><span style="font-size:0.82rem;color:#718096;">"Find content related to this query"</span></td>
              <td>❌ Only exact/LIKE matches</td>
              <td>Vector index (HNSW/IVF) over embeddings</td>
            </tr>
            <tr>
              <td><strong>Long-term agent memory</strong><br/><span style="font-size:0.82rem;color:#718096;">"What does this agent know about user X?"</span></td>
              <td>❌ No cross-session persistence concept</td>
              <td>Memory store: vector + metadata + recency decay</td>
            </tr>
            <tr>
              <td><strong>Temporal event replay</strong><br/><span style="font-size:0.82rem;color:#718096;">"What was true about user X in Q3 2024?"</span></td>
              <td>❌ Overwrites past state on UPDATE</td>
              <td>Append-only event log + bi-temporal indexing</td>
            </tr>
            <tr>
              <td><strong>Graph traversal</strong><br/><span style="font-size:0.82rem;color:#718096;">"Who are the 3-hop connections of this user?"</span></td>
              <td>❌ Self-joins become exponentially slow</td>
              <td>Graph store (or recursive CTEs with LATERAL)</td>
            </tr>
            <tr>
              <td><strong>Hybrid retrieval</strong><br/><span style="font-size:0.82rem;color:#718096;">"Docs similar to query AND from org_id=42"</span></td>
              <td>❌ Cannot filter by semantic relevance</td>
              <td>Hybrid index: vector similarity + metadata filters</td>
            </tr>
            <tr>
              <td><strong>Feature freshness tracking</strong><br/><span style="font-size:0.82rem;color:#718096;">"Are these embeddings still valid?"</span></td>
              <td>❌ No embedding staleness concept</td>
              <td>content_hash + embedding_updated_at columns</td>
            </tr>
          </tbody>
        </table>

        <div class="pull-quote" style="margin-top:2rem;">
          <p>In practice, most engineering teams eventually construct an improvised layer between their model and their database — assembled from caching services, background jobs, and ad hoc scripts. Teams that architect this layer intentionally from the outset, treating it as a first-class system component, consistently produce AI features with significantly greater reliability and longevity.</p>
          <div class="attribution">— Pattern observed across 40+ production AI systems, ThunderScan internal research, 2025</div>
        </div>
      </section>

      <!-- THE COGNITIVE DATA STACK -->
      <section id="the-cognitive-stack" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The Cognitive Data Stack</h2>

        <p class="leading-relaxed mb-6">The answer is not to throw away your relational database. It is to recognize it as one layer in a multi-layer cognitive stack — each layer purpose-built for a different kind of intelligence operation.</p>

        <div style="margin:2rem 0;background:#f7fafc;border-radius:12px;padding:1.5rem;border:1px solid #e2e8f0;">
          <p style="font-size:0.8rem;font-weight:700;color:#718096;letter-spacing:0.07em;margin-bottom:1rem;">THE COGNITIVE DATA STACK · AI APPLICATION LAYER AT TOP</p>

          <div class="arch-layer" style="background:linear-gradient(135deg,#fef3c7,#fde68a);border:1px solid #f59e0b;">
            <i class="fas fa-robot" style="color:#b45309;width:20px;"></i>
            <div>
              <strong style="font-size:0.9rem;color:#78350f;">AI / Agent Layer</strong>
              <span style="font-size:0.8rem;color:#92400e;margin-left:8px;">LLM · Embedding Model · Agent Orchestration</span>
            </div>
          </div>
          <div style="text-align:center;color:#cbd5e0;font-size:0.75rem;margin:2px 0;">↕ queries, reads, writes</div>

          <div class="arch-layer" style="background:linear-gradient(135deg,#ebf8ff,#bee3f8);border:1px solid #63b3ed;">
            <i class="fas fa-brain" style="color:#2b6cb0;width:20px;"></i>
            <div>
              <strong style="font-size:0.9rem;color:#1a365d;">Semantic Layer</strong>
              <span style="font-size:0.8rem;color:#2c5282;margin-left:8px;">Vector DB (pgvector / Pinecone / Qdrant) · Embedding index · Hybrid search</span>
            </div>
          </div>
          <div style="text-align:center;color:#cbd5e0;font-size:0.75rem;margin:2px 0;">↕ context enrichment</div>

          <div class="arch-layer" style="background:linear-gradient(135deg,#f0fff4,#c6f6d5);border:1px solid #68d391;">
            <i class="fas fa-history" style="color:#276749;width:20px;"></i>
            <div>
              <strong style="font-size:0.9rem;color:#1c4532;">Memory &amp; Temporal Layer</strong>
              <span style="font-size:0.8rem;color:#276749;margin-left:8px;">Event store · Bi-temporal tables · Agent memory · Feature store</span>
            </div>
          </div>
          <div style="text-align:center;color:#cbd5e0;font-size:0.75rem;margin:2px 0;">↕ structured state</div>

          <div class="arch-layer" style="background:linear-gradient(135deg,#f7fafc,#edf2f7);border:1px solid #cbd5e0;">
            <i class="fas fa-database" style="color:#4a5568;width:20px;"></i>
            <div>
              <strong style="font-size:0.9rem;color:#2d3748;">Transactional Layer</strong>
              <span style="font-size:0.8rem;color:#4a5568;margin-left:8px;">PostgreSQL · MySQL · OLTP · Business logic · Referential integrity</span>
            </div>
          </div>
          <div style="text-align:center;color:#cbd5e0;font-size:0.75rem;margin:2px 0;">↕ object storage</div>

          <div class="arch-layer" style="background:linear-gradient(135deg,#fff5f5,#fed7d7);border:1px solid #fc8181;">
            <i class="fas fa-hdd" style="color:#9b2c2c;width:20px;"></i>
            <div>
              <strong style="font-size:0.9rem;color:#742a2a;">Object &amp; Document Layer</strong>
              <span style="font-size:0.8rem;color:#9b2c2c;margin-left:8px;">S3 / R2 · Raw documents, images, audio · Source-of-truth artifacts</span>
            </div>
          </div>
        </div>

        <p class="leading-relaxed mb-5">Notice what this stack does differently from a "just use Postgres" architecture: it separates <em>concerns</em>. The transactional layer does what it has always done brilliantly — ACID guarantees, referential integrity, business logic enforcement. The semantic layer adds the ability to query by meaning. The memory and temporal layer gives the AI a sense of history. The object layer stores raw artifacts. Each layer has one job.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">How an AI Agent Actually Uses This Stack</h3>
          <p class="leading-relaxed mb-3">When a support copilot answers a question, it isn't executing one query. It is orchestrating a retrieval pipeline across multiple layers in milliseconds:</p>

          <div class="code-block">
<span class="cm">// Cognitive retrieval pipeline — what actually runs under the hood</span>

<span class="cm">// Step 1: Convert the user's question to an embedding</span>
<span class="kw">const</span> queryEmbedding = <span class="kw">await</span> <span class="fn">embed</span>(userMessage);

<span class="cm">// Step 2: Semantic layer — find relevant docs by meaning, not keyword</span>
<span class="kw">const</span> relevantDocs = <span class="kw">await</span> db.<span class="fn">query</span>(<span class="st">"</span>
  <span class="st">SELECT content, metadata, 1 - (embedding &lt;=&gt; $1) AS similarity</span>
  <span class="st">FROM knowledge_base</span>
  <span class="st">WHERE organization_id = $2</span>          <span class="cm">-- metadata filter</span>
  <span class="st">  AND (embedding &lt;=&gt; $1) &lt; 0.35</span>    <span class="cm">-- semantic threshold</span>
  <span class="st">ORDER BY embedding &lt;=&gt; $1 LIMIT 8</span>
<span class="st">"</span>, [queryEmbedding, orgId]);

<span class="cm">// Step 3: Memory layer — what does the agent remember about this user?</span>
<span class="kw">const</span> agentMemory = <span class="kw">await</span> db.<span class="fn">query</span>(<span class="st">"</span>
  <span class="st">SELECT summary, context_type, relevance_score</span>
  <span class="st">FROM agent_memories</span>
  <span class="st">WHERE user_id = $1 AND expires_at &gt; now()</span>
  <span class="st">ORDER BY last_accessed DESC, relevance_score DESC LIMIT 5</span>
<span class="st">"</span>, [userId]);

<span class="cm">// Step 4: Transactional layer — current account state (OLTP, exact lookup)</span>
<span class="kw">const</span> accountState = <span class="kw">await</span> db.<span class="fn">query</span>(<span class="st">"</span>
  <span class="st">SELECT u.plan, u.created_at, s.status, s.mrr</span>
  <span class="st">FROM users u JOIN subscriptions s ON s.user_id = u.id</span>
  <span class="st">WHERE u.id = $1</span>
<span class="st">"</span>, [userId]);

<span class="cm">// Step 5: Temporal layer — what happened in the last 30 days?</span>
<span class="kw">const</span> recentEvents = <span class="kw">await</span> db.<span class="fn">query</span>(<span class="st">"</span>
  <span class="st">SELECT event_type, payload, occurred_at FROM user_events</span>
  <span class="st">WHERE user_id = $1 AND occurred_at &gt; now() - interval '30 days'</span>
  <span class="st">ORDER BY occurred_at DESC LIMIT 20</span>
<span class="st">"</span>, [userId]);

<span class="cm">// Step 6: Assemble context and call the LLM</span>
<span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">llm</span>.<span class="fn">complete</span>({
  system: buildSystemPrompt(accountState, agentMemory),
  context: [...relevantDocs, ...recentEvents],
  message: userMessage
});</div>

          <p class="leading-relaxed mt-4">Each of those queries targets a different layer of the cognitive stack. Removing any single layer — the absence of embeddings, missing event history, or no memory store — degrades the AI's output. The degradation is typically not total failure, but progressive loss of precision that manifests as eroding user trust over time.</p>
        </div>
      </section>

      <!-- NATURE IMAGE 2 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(17,24,39,0.13);">
        <img src="/static/img-crud-2.jpg" alt="Ancient library reading room — centuries of knowledge, waiting to be recalled" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          Cognitive retrieval draws from a layered architecture — each layer contributing a distinct type of context that a CRUD database alone cannot supply.
        </p>
      </div>

      <!-- NOT A REWRITE -->
      <section id="not-a-rewrite" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">An Additive Migration Path</h2>

        <p class="leading-relaxed mb-5">A common misreading of the CRUD-to-cognition transition is that it requires wholesale replacement of existing relational infrastructure. <strong>This paper does not advance that argument.</strong></p>

        <p class="leading-relaxed mb-5">A PostgreSQL database — properly normalized, with enforced foreign keys, correct indexes, and a clean schema — is not the obstacle to AI readiness. It is the foundation. The CRUD layer is not wrong; it is incomplete. The evolution from CRUD to cognition is additive, not replacive.</p>

        <div class="success-box">
          <div class="label"><i class="fas fa-check-circle mr-1"></i> THE ADDITIVE PATH — WHAT THIS LOOKS LIKE IN PRACTICE</div>
          <div style="margin-top:0.75rem;">
            <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:0.75rem;">
              <span style="background:#38a169;color:white;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;flex-shrink:0;margin-top:2px;">1</span>
              <div><strong>Keep your OLTP database.</strong> Add <code>pgvector</code> to it, or stand up a separate vector store (Pinecone, Qdrant) for semantic search. Don't replace — augment.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:0.75rem;">
              <span style="background:#38a169;color:white;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;flex-shrink:0;margin-top:2px;">2</span>
              <div><strong>Add an event table.</strong> <code>CREATE TABLE user_events (id, user_id, event_type, payload JSONB, occurred_at)</code>. Make it append-only. This single table gives your AI a sense of history that no amount of ML can reconstruct from mutable rows.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:0.75rem;">
              <span style="background:#38a169;color:white;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;flex-shrink:0;margin-top:2px;">3</span>
              <div><strong>Add a content hash to anything you embed.</strong> <code>embedding_content_hash TEXT</code> lets you detect when source data has changed and embeddings have gone stale — preventing your AI from answering based on outdated semantic indexes.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:0.75rem;">
              <span style="background:#38a169;color:white;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;flex-shrink:0;margin-top:2px;">4</span>
              <div><strong>Build a memory table for your agents.</strong> <code>agent_memories (agent_id, user_id, summary, context_type, relevance_score, expires_at)</code>. This is the difference between an AI that forgets everything after each conversation and one that actually learns your users.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span style="background:#38a169;color:white;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;flex-shrink:0;margin-top:2px;">5</span>
              <div><strong>Separate your read model for AI.</strong> Complex AI feature queries should never run on your OLTP primary. A read replica, a materialized view, or a dedicated feature store buys you safety — and gives your ML team a stable data contract to build against.</div>
            </div>
          </div>
        </div>

        <p class="leading-relaxed mt-5">None of these steps require a large-scale migration. The highest-impact additions can be implemented incrementally — one table, one index, one pipeline stage at a time — with each addition unlocking cognitive capabilities that prompt engineering alone cannot produce.</p>

        <div class="pull-quote">
          <p>The most consequential AI infrastructure improvements are frequently the simplest: a schema addition that has been deferred, an append-only event table that does not yet exist, a content hash column that enables stale embedding detection. The engineering debt limiting AI performance is rarely in the model. It is in a missing column.</p>
          <div class="attribution">— ThunderScan analysis, 2025</div>
        </div>
      </section>

      <!-- CONCLUSION -->
      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">What Comes Next</h2>

        <p class="leading-relaxed mb-5">The shift from CRUD to cognition is not a transient trend in the technology adoption cycle. It is a permanent expansion of what data infrastructure must support — driven by a category of software (AI agents, LLM-powered applications, semantic retrieval systems) that did not exist in production form five years ago.</p>

        <p class="leading-relaxed mb-5">The organizations that will demonstrate durable competitive advantage over the next five years are not necessarily those with access to superior models. <a href="https://hackernoon.com/database-evolution-from-traditional-rdbms-to-ai-native-and-quantum-ready-systems" class="citation" target="_blank" rel="noopener">Foundation models are commoditizing at a rapid pace</a>. The durable differentiator will be the depth, structure, and temporal completeness of the underlying data — organized in a form that a cognitive system can reason over effectively.</p>

        <p class="leading-relaxed mb-5">The database is no longer a passive record-keeper. It is the memory substrate of intelligent systems — and memory, the capacity to accumulate, connect, and recall context over time, is the operational basis of intelligence itself.</p>

        <p class="leading-relaxed mb-6">Codd's relational model defined what computers could do with discrete facts. The current transition asks a more demanding question: what can they do with the <em>meaning</em> of those facts? The answer requires a different kind of database — not instead of the one we have, but layered above it, extending its reach from storage into comprehension.</p>

        <div style="background:linear-gradient(135deg,#02203E 0%,#1B6CA8 100%);color:white;border-radius:12px;padding:2.25rem;margin-top:2rem;">
          <div style="display:flex;align-items:flex-start;gap:1.5rem;flex-wrap:wrap;">
            <div style="flex:1;min-width:200px;">
              <h3 style="font-family:'Merriweather',serif;font-size:1.25rem;margin-bottom:0.75rem;">Is Your Database Cognitively Ready?</h3>
              <p style="opacity:0.88;font-size:0.92rem;line-height:1.75;margin-bottom:1.25rem;">ThunderScan analyzes your production schema for all five cognitive gaps — semantic layer absence, temporal blindness, memory architecture, relationship depth, and modality isolation — and produces a prioritized remediation roadmap.</p>
              <a href="/app/login"
                 style="display:inline-block;background:#f59e0b;color:#02203E;font-weight:800;padding:11px 24px;border-radius:8px;text-decoration:none;font-size:0.92rem;">
                <i class="fas fa-bolt mr-2"></i>Run a Free Cognitive Scan
              </a>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:180px;">
              <div style="background:rgba(255,255,255,0.1);border-radius:8px;padding:12px 16px;font-size:0.85rem;">
                <div style="font-weight:700;margin-bottom:2px;">✦ Semantic gap detection</div>
                <div style="opacity:0.75;">Missing vector layer analysis</div>
              </div>
              <div style="background:rgba(255,255,255,0.1);border-radius:8px;padding:12px 16px;font-size:0.85rem;">
                <div style="font-weight:700;margin-bottom:2px;">✦ Temporal coverage score</div>
                <div style="opacity:0.75;">Event history &amp; bi-temporal audit</div>
              </div>
              <div style="background:rgba(255,255,255,0.1);border-radius:8px;padding:12px 16px;font-size:0.85rem;">
                <div style="font-weight:700;margin-bottom:2px;">✦ AI readiness roadmap</div>
                <div style="opacity:0.75;">Prioritized, incremental steps</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>Codd, E.F. (1970). <a href="https://dl.acm.org/doi/10.1145/362384.362685" class="citation" target="_blank" rel="noopener">"A Relational Model of Data for Large Shared Data Banks."</a> <em>Communications of the ACM</em>.</li>
            <li>Gartner. (2025). <a href="https://www.gartner.com/en/newsroom/press-releases/2025-data-analytics-trends" class="citation" target="_blank" rel="noopener">"Top Data &amp; Analytics Trends for 2025."</a> Gartner Research.</li>
            <li>Weaviate. (2025). <a href="https://weaviate.io/blog/ai-native-infrastructure-agentic-ai" class="citation" target="_blank" rel="noopener">"The Future Speaks in Vectors: Why AI-native infrastructure is critical for agentic AI."</a></li>
            <li>The New Stack. (2026). <a href="https://thenewstack.io/why-ai-workloads-are-fueling-a-move-back-to-postgres/" class="citation" target="_blank" rel="noopener">"Why AI Workloads Are Fueling a Move Back to Postgres."</a></li>
            <li>HackerNoon. (2026). <a href="https://hackernoon.com/database-evolution-from-traditional-rdbms-to-ai-native-and-quantum-ready-systems" class="citation" target="_blank" rel="noopener">"Database Evolution: From Traditional RDBMS to AI-Native and Quantum-Ready Systems."</a></li>
            <li>GibsonAI. (2025). <a href="https://gibsonai.com/blog/rag-vs-memory-for-ai-agents" class="citation" target="_blank" rel="noopener">"RAG vs Memory for AI Agents: What's the Difference?"</a></li>
            <li>The New Stack. (2026). <a href="https://thenewstack.io/memory-for-ai-agents-a-new-paradigm-of-context-engineering/" class="citation" target="_blank" rel="noopener">"Memory for AI Agents: A New Paradigm of Context Engineering."</a></li>
            <li>Kleppmann, M. (2017). <em>Designing Data-Intensive Applications.</em> O'Reilly Media.</li>
          </ol>
        </div>

      </section>

    </div><!-- end main -->
  </div><!-- end grid -->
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
            <a href="https://www.isaacshi.com/essays/let-there-be-light" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Let There Be Light</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">The Genesis of Data Sapiens — how databases evolve from raw data vaults into intelligence infrastructure that illuminates your business.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/software-becomes-humanware" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Software Becomes Humanware</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">How AI is turning the backend from CRUD storage into intelligent eSapiens — and why the cognitive database transition was inevitable.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more engineers understand AI-era database evolution.</div>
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
      <a href="/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#dc2626';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#dc2626;background:rgba(220,38,38,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">Database Design Anti-Patterns: God Tables &amp; EAV</div>
      </a>
      <a href="/thesis/THOR-Text-to-SQL-Engine" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#7c3aed';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#7c3aed;background:rgba(124,58,237,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Product</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">THOR: The Plain-English SQL Engine</div>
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
