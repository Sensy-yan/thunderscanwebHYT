import { Hono } from 'hono'
export const articleKpaMaturityApp = new Hono()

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
  .metric-card, .phase-card, .kpa-card, .level-card {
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
      <a href="/" style="font-size:0.85rem;font-weight:500;color:#4D526C;text-decoration:none;padding:8px 14px;border-radius:8px;transition:background 0.15s;"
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
    <a href="/thesis/Relational-vs-NoSQL-The-Architects-Dilemma" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Relational vs. NoSQL: The Architect's Dilemma</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <span></span>
  </div>
</div>`

articleKpaMaturityApp.get('/thesis/Software-Development-KPA-Maturity-Evaluation', (c) => {
  const host = c.req.header('host') || 'localhost:3000'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Software Development KPA Maturity Evaluation — Thor ThunderScan Thesis</title>
  <meta property="og:title" content="Software Development KPA Maturity Evaluation Framework"/>
  <meta property="og:description" content="A CMMI-inspired, cloud and AI era adapted framework for evaluating software development maturity in B2B SaaS companies — built by Golden Section VC for pre- and post-investment assessment."/>
  <meta property="og:url" content="${baseUrl}/thesis/Software-Development-KPA-Maturity-Evaluation"/>
  <meta property="og:type" content="article"/>
  <meta property="og:image" content="${baseUrl}/static/og-kpa-maturity.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-kpa-maturity.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #0a1628 0%, #102244 50%, #1a3a6e 100%);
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
    .subsection { margin-bottom: 2rem; padding-left: 0; border-left: none; }
    .highlight-box { background: #f0f6fb; border: 1px solid #c3daf0; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 8px; }
    .warning-box { background: #fffbeb; border: 1px solid #f0d9a0; padding: 1.1rem 1.4rem; margin: 1.2rem 0; border-radius: 8px; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border: 1px solid #b2dfca; padding: 1.1rem 1.4rem; margin: 1.2rem 0; border-radius: 8px; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.78rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 2rem; border-radius: 0.75rem; position: sticky; top: 5rem; border: 1px solid #e2e8f0; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a:last-child { border-bottom: none; }
    .metric-card { background: white; border: 2px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; margin: 1rem 0; transition: all 0.3s; }
    .metric-card:hover { border-color: #1B6CA8; box-shadow: 0 8px 24px rgba(27,108,168,0.12); }
    .metric-value { color: #1B6CA8; font-size: 2rem; font-weight: 800; font-family: 'Inter', sans-serif; }
    .kpa-card {
      background: #fff; border: 1px solid #e2e8f0; border-radius: 10px;
      padding: 1.3rem 1.5rem; margin-bottom: 0.9rem;
      border-top: 3px solid #1B6CA8; transition: box-shadow 0.2s;
    }
    .kpa-card:hover { box-shadow: 0 4px 16px rgba(27,108,168,0.08); }
    .kpa-card.infra { border-top-color: #6366f1; }
    .kpa-card.governance { border-top-color: #0ea5e9; }
    .kpa-card-number {
      display: inline-flex; align-items: center; justify-content: center;
      width: 26px; height: 26px; border-radius: 50%;
      background: #02203E; color: #fff; font-size: 0.72rem; font-weight: 800;
      font-family: 'Inter', sans-serif; margin-right: 10px; flex-shrink: 0;
    }
    .kpa-card.infra .kpa-card-number { background: #6366f1; }
    .kpa-card.governance .kpa-card-number { background: #0ea5e9; }
    .kpa-title { font-family: 'Merriweather', serif; font-size: 0.97rem; font-weight: 700; color: #02203E; }
    .kpa-focus { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #94a3b8; margin-bottom: 3px; }
    .kpa-hallmark { font-size: 0.82rem; color: #1B6CA8; font-weight: 600; margin-top: 10px; display: flex; align-items: flex-start; gap: 6px; padding-top: 10px; border-top: 1px dashed #dde8f5; }
    .kpa-card.infra .kpa-hallmark { color: #4f46e5; border-top-color: #e0e0fb; }
    .kpa-card.governance .kpa-hallmark { color: #0369a1; border-top-color: #d0eaf8; }
    .level-card {
      border-radius: 10px; padding: 1rem 1.4rem; margin-bottom: 0.75rem;
      display: flex; align-items: flex-start; gap: 14px;
    }
    .level-badge {
      display: inline-flex; align-items: center; justify-content: center;
      width: 36px; height: 36px; border-radius: 50%; font-size: 0.78rem;
      font-weight: 800; font-family: 'Inter', sans-serif; flex-shrink: 0;
    }
    .stage-tag { display: inline-flex; align-items: center; gap: 5px; background: rgba(27,108,168,0.10); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin: 3px; border: 1px solid rgba(27,108,168,0.2); }
    html { scroll-padding-top: 80px; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    @media (max-width: 640px) { .two-col { grid-template-columns: 1fr; } }
    .three-col { display: grid; grid-template-columns: repeat(3,1fr); gap: 1rem; }
    @media (max-width: 640px) { .three-col { grid-template-columns: 1fr; } }
    .art-nav-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 640px) { .art-nav-grid { grid-template-columns: 1fr; } }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
${ARTICLE_NAV}

<!-- ═══════════════ HERO ═══════════════ -->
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
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(99,102,241,0.22);border:1px solid rgba(99,102,241,0.4);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-chart-bar" style="color:#a5b4fc;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#c7d2fe;">Engineering Process</span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(14,165,233,0.15);border:1px solid rgba(14,165,233,0.3);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-layer-group" style="color:#7dd3fc;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#bae6fd;">Maturity Model</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">Software Development KPA Maturity Evaluation Framework</h1>
        <p style="font-size:1.1rem;opacity:0.85;margin-bottom:1rem;line-height:1.55;max-width:580px;">A CMMI-Inspired, Agile Software Development Process Maturity Evaluation Framework — Built by Golden Section VC for Pre- and Post-Investment Assessment</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT PANEL -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">February 12, 2024</div>
        </div>
        <div class="hero-stat" style="display:flex;flex-direction:column;gap:10px;align-items:stretch;">
          <a id="li-hero-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:#0A66C2;color:white;font-weight:700;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;transition:background 0.2s;font-family:'Inter',sans-serif;width:100%;"
             onmouseover="this.style.background='#004182'" onmouseout="this.style.background='#0A66C2'">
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

<!-- ═══════════════ BODY ═══════════════ -->
<div class="container mx-auto px-4 max-w-6xl py-12">
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">

    <!-- ── TOC SIDEBAR ── -->
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
        <a href="#introduction">Introduction</a>
        <a href="#cmmi-primer">CMMI: A Brief Primer</a>
        <a href="#cmmi-limits">Where CMMI Falls Short for SaaS</a>
        <a href="#kpa-methodology">Golden Section's KPA Methodology</a>
        <a href="#maturity-levels">Maturity Levels Defined</a>
        <a href="#critical-kpas">Critical KPAs: Core Development</a>
        <a href="#infra-kpas">Infrastructure &amp; Operations KPAs</a>
        <a href="#governance-kpas">Engineering Governance KPAs</a>
        <a href="#scoring">Scoring &amp; Weighting Model</a>
        <a href="#use-cases">How We Use This in Practice</a>
        <a href="#looking-glass">Looking Glass Platform</a>
        <a href="#signals">Maturity Signals by Stage</a>
        <a href="#conclusion">Conclusion</a>
      </div>

      <!-- Sidebar info box -->
      <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px;margin-top:18px;">
        <div style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#94a3b8;margin-bottom:14px;">Article Info</div>
        <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#4a5568;line-height:1.7;">
          <div style="margin-bottom:8px;"><strong style="color:#02203E;">Date:</strong> February 12, 2024</div>
          <div style="margin-bottom:8px;"><strong style="color:#02203E;">Category:</strong> Engineering Process</div>
          <div style="margin-bottom:8px;"><strong style="color:#02203E;">Author:</strong> Isaac Shi</div>
          <div style="margin-bottom:8px;"><strong style="color:#02203E;">Framework:</strong> CMMI-Inspired</div>
        </div>
      </div>

    </div>

    <!-- ── MAIN CONTENT ── -->
    <div class="lg:col-span-3">

      <!-- ── 1. INTRODUCTION ── -->
      <section id="introduction" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Introduction: The Hidden Risk Inside Every Software Investment</h2>

        <p class="leading-relaxed mb-6">When a venture capital firm evaluates a B2B software company, the due diligence process typically scrutinizes revenue multiples, churn rates, net retention, and market size. What it rarely scrutinizes with equal rigor is the <strong>engineering process</strong> — the invisible operational infrastructure that determines whether the product can scale, whether the team can ship predictably, and whether the codebase will survive the transition from startup to growth company.</p>

        <p class="leading-relaxed mb-4">Yet process maturity is one of the most reliable predictors of long-term company performance. A team with well-defined, consistently executed development processes can absorb headcount growth, survive leadership changes, and compress time-to-market as competition intensifies. A team without these foundations tends to accumulate technical debt, miss release windows, and experience catastrophic quality failures precisely at the moments — fundraising rounds, enterprise sales cycles, acquisition discussions — when reliability matters most.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The core problem with traditional technical due diligence:</p>
          <p>Most technical due diligence focuses on what exists — architecture diagrams, code samples, security scans, infrastructure costs — and rarely examines <em>how</em> the team builds: the processes, disciplines, and institutional habits that determine whether what exists is repeatable and improvable, or accidental and fragile.</p>
        </div>

        <p class="leading-relaxed mb-4">At <a href="https://www.goldensection.com/" class="citation" target="_blank" rel="noopener">Golden Section VC</a>, our investment focus is concentrated in B2B software companies at the Series A and growth stage. Over years of pre-investment diligence and post-investment portfolio support, we observed a consistent pattern: the companies that outperformed their peers operationally were not necessarily those with the most sophisticated technology — they were those with the most disciplined engineering processes. Companies that underperformed, conversely, often had compelling products but fragile operational foundations that became liabilities at scale.</p>

        <p class="leading-relaxed mb-4">This observation drove us to develop a structured methodology for evaluating software development maturity — one rigorous enough to be predictive, yet practical enough to apply to a 10-person seed-stage team and a 200-person Series B organization alike. The result is our <strong>Key Process Area (KPA) Maturity Evaluation Framework</strong>.</p>

        <div class="three-col" style="margin:1.5rem 0;">
          <div class="metric-card text-center">
            <div class="metric-value">62%</div>
            <div class="text-sm text-gray-600 mt-1">of professional developers cite technical debt as their top workplace frustration</div>
            <div style="font-size:0.7rem;color:#94a3b8;margin-top:6px;">Stack Overflow Developer Survey 2024</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">87%</div>
            <div class="text-sm text-gray-600 mt-1">of organizations using structured process improvement achieve their objectives</div>
            <div style="font-size:0.7rem;color:#94a3b8;margin-top:6px;">CMMI Institute Technical Report, 2025</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">~33%</div>
            <div class="text-sm text-gray-600 mt-1">of developer time lost to technical debt, bugs, and rework in immature orgs</div>
            <div style="font-size:0.7rem;color:#94a3b8;margin-top:6px;">McKinsey / Multiple surveys, 2024</div>
          </div>
        </div>
      </section>

      <!-- ── 2. CMMI PRIMER ── -->
      <section id="cmmi-primer" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">CMMI: A Brief Primer</h2>

        <p class="leading-relaxed mb-4">The <strong>Capability Maturity Model Integration (CMMI)</strong> has its intellectual roots in work conducted at IBM in the 1980s by <a href="https://en.wikipedia.org/wiki/Watts_Humphrey" class="citation" target="_blank" rel="noopener">Watts Humphrey</a>, often called the "father of software quality." Humphrey adapted Philip Crosby's quality management concepts to software engineering. His foundational <strong>Capability Maturity Model (CMM)</strong> was first published by the <a href="https://www.sei.cmu.edu/" class="citation" target="_blank" rel="noopener">Software Engineering Institute (SEI) at Carnegie Mellon University</a> in 1989. The SEI later expanded CMM into <strong>CMMI</strong> in 2002, integrating separate models for software development, systems engineering, and supplier management into a single unified framework.</p>

        <p class="leading-relaxed mb-4">The framework was born from a practical crisis. The U.S. Department of Defense was spending billions of dollars on software systems that were delivered late, over budget, and riddled with defects. The government needed a way to objectively assess whether a software contractor's processes were reliable enough to execute large, complex programs. The Capability Maturity Model (CMM) provided that assessment mechanism — a structured, evidence-based way to evaluate process maturity across five progressive levels.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;"><i class="fas fa-history mr-2" style="color:#1B6CA8;"></i>The Original CMM Philosophy</p>
          <p>Watts Humphrey's core insight was deceptively simple: <em>the quality of a software product is largely determined by the quality of the process used to develop it.</em> Organizations that rely on the heroics of individual developers produce unpredictable outcomes. Organizations with disciplined, documented, and measured processes produce consistent outcomes. Process improvement, Humphrey argued, was the lever that transformed individual talent into organizational capability.</p>
        </div>

        <p class="leading-relaxed mb-4">CMMI defines five maturity levels, each characterizing the degree to which an organization's processes are defined, managed, and optimized:</p>

        <div style="margin:1.5rem 0;">
          <div class="level-card" style="background:#fef2f2;">
            <div class="level-badge" style="background:#fee2e2;color:#b91c1c;">0</div>
            <div><strong style="color:#b91c1c;">Incomplete / Ad Hoc</strong> — No defined process. Work is reactive and undocumented. Outcomes depend entirely on individual heroics.</div>
          </div>
          <div class="level-card" style="background:#fff7ed;">
            <div class="level-badge" style="background:#fed7aa;color:#c2410c;">1</div>
            <div><strong style="color:#c2410c;">Initial / Informal</strong> — Process exists informally but is inconsistently applied. Work gets completed but is often delayed and over budget.</div>
          </div>
          <div class="level-card" style="background:#fffbeb;">
            <div class="level-badge" style="background:#fde68a;color:#b45309;">2</div>
            <div><strong style="color:#b45309;">Managed</strong> — Projects are planned, performed, measured, and controlled at the project level. Inconsistent across teams.</div>
          </div>
          <div class="level-card" style="background:#f0fdf4;">
            <div class="level-badge" style="background:#bbf7d0;color:#15803d;">3</div>
            <div><strong style="color:#15803d;">Defined</strong> — Organization-wide standards provide guidance across projects. Processes are proactive rather than reactive.</div>
          </div>
          <div class="level-card" style="background:#eff6ff;">
            <div class="level-badge" style="background:#bfdbfe;color:#1d4ed8;">4</div>
            <div><strong style="color:#1d4ed8;">Quantitatively Managed</strong> — Organization is data-driven with quantitative performance improvement objectives. Measured and controlled.</div>
          </div>
        </div>

        <p class="leading-relaxed mb-4">CMMI organizes its requirements into <strong>Key Process Areas (KPAs)</strong> — clusters of related practices that, when implemented together, achieve a set of goals considered important to process maturity. Each KPA is evaluated against specific goals, activities, and measurements. Think of KPAs as the "chapters" of the maturity story: each one addresses a distinct dimension of how software teams operate, from requirements management and project planning to configuration management, quality assurance, and organizational process improvement.</p>

        <p class="leading-relaxed mb-4">The <a href="https://cmmiinstitute.com/getattachment/738104c0-a6f0-4e1c-8bbe-35076b75f36e/CMMI-Technical-Report-Performance-Results_May-2025.pdf" class="citation" target="_blank" rel="noopener">CMMI Institute's 2025 performance report</a> shows that 87% of organizations using structured process improvement achieve their stated objectives — a compelling argument for the underlying discipline.</p>
      </section>

      <!-- ── 3. CMMI LIMITS ── -->
      <section id="cmmi-limits" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Where CMMI Falls Short for Modern SaaS</h2>

        <p class="leading-relaxed mb-4">CMMI was designed in an era of waterfall development, government contracting, and large-scale defense systems programs. Its strengths — rigorous documentation, formal appraisal processes, comprehensive coverage — are simultaneously its weaknesses when applied to a modern SaaS startup operating in a competitive, fast-moving market.</p>

        <div class="two-col" style="margin:1.5rem 0;">
          <div class="warning-box">
            <div class="label">⚠ CMMI FRICTION POINT #1</div>
            <strong>Certification Overhead</strong>
            <p style="margin-top:6px;font-size:0.9rem;">Formal CMMI appraisals are expensive, time-consuming, and process-heavy. A typical Level 3 appraisal requires months of preparation, extensive documentation artifacts, and third-party auditors. For a 15-person startup, this is a category error.</p>
          </div>
          <div class="warning-box">
            <div class="label">⚠ CMMI FRICTION POINT #2</div>
            <strong>Agile and DevOps Misalignment</strong>
            <p style="margin-top:6px;font-size:0.9rem;">CMMI's process areas were designed for sequential, plan-driven development. Mapping them to Agile sprints, continuous delivery pipelines, and trunk-based development requires significant interpretation — and often produces friction rather than insight.</p>
          </div>
          <div class="warning-box">
            <div class="label">⚠ CMMI FRICTION POINT #3</div>
            <strong>No Cloud, AI, or DevOps Coverage</strong>
            <p style="margin-top:6px;font-size:0.9rem;">CMMI predates cloud-native architecture, Infrastructure as Code, ML pipelines, and modern observability. The framework has no native language for evaluating Kubernetes maturity, CI/CD pipeline quality, APM discipline, or AI model governance.</p>
          </div>
          <div class="warning-box">
            <div class="label">⚠ CMMI FRICTION POINT #4</div>
            <strong>Stage-Agnostic Scoring</strong>
            <p style="margin-top:6px;font-size:0.9rem;">CMMI applies the same requirements to a seed-stage startup and a Fortune 500 enterprise. A 12-person company scored against the same rubric as IBM produces meaningless results — and worse, discourages process investment by making maturity seem unreachable.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4">None of this is a criticism of CMMI's intellectual foundations — the core insight that process quality determines product quality remains as valid today as it was in the late 1980s. The problem is one of translation: the original framework needs significant adaptation to be useful as a practical evaluation tool for modern SaaS organizations. This is exactly what Golden Section's KPA framework attempts to provide.</p>

        <div class="success-box">
          <div class="label">✓ WHAT WE PRESERVED FROM CMMI</div>
          <p>The foundational structure of Key Process Areas, the five-level maturity scale, the principle that process improvement is incremental and staged, and the emphasis on measurement and data-driven management — all of these survive intact in our adaptation.</p>
        </div>
      </section>

      <!-- ── 4. KPA METHODOLOGY ── -->
      <section id="kpa-methodology" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Golden Section's KPA Methodology</h2>

        <p class="leading-relaxed mb-4">Golden Section's KPA Maturity Evaluation Framework adapts CMMI for modern B2B SaaS, cloud-native, and AI-enabled organizations. It was built from direct experience evaluating and supporting portfolio companies across the full investment lifecycle — from seed-stage technical diligence to post-Series B operational maturity programs.</p>

        <!-- Looking Glass intro callout -->
        <div style="display:flex;align-items:flex-start;gap:22px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1.5px solid #f0d9a0;border-radius:16px;padding:24px 28px;margin:1.8rem 0;flex-wrap:wrap;">
          <div style="flex-shrink:0;padding-top:2px;">
            <img src="/static/looking-glass-logo.png" alt="Golden Section Looking Glass" style="width:160px;height:auto;"/>
          </div>
          <div style="flex:1;min-width:220px;">
            <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#d97706;margin-bottom:8px;"><i class="fas fa-binoculars mr-2"></i>The Tool Behind the Framework</div>
            <p style="font-size:0.97rem;line-height:1.75;color:#1a202c;margin-bottom:0.75rem;">Golden Section built <strong><a href="https://www.goldensection.com/" class="citation" target="_blank" rel="noopener">CIO Looking Glass</a></strong> to make this framework operational. Looking Glass is the <strong>Development Intelligence</strong> platform Golden Section uses to assess portfolio companies' development maturity and generate two core outputs: a <strong>Development Proficiency Score (DPS)</strong> and a <strong>Tech Stack Score (TSS)</strong> — objective, data-driven measures benchmarked against stage-appropriate peers.</p>
          </div>
        </div>

        <!-- Score cards -->
        <div class="two-col" style="margin:0 0 1.8rem 0;">
          <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:1.4rem;border-top:4px solid #1B6CA8;text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#1B6CA8;font-family:'Inter',sans-serif;margin-bottom:6px;">DPS</div>
            <div style="font-family:'Merriweather',serif;font-size:0.95rem;font-weight:700;color:#02203E;margin-bottom:8px;">Development Proficiency Score</div>
            <p style="font-size:0.84rem;color:#4a5568;line-height:1.6;">A weighted composite of all 19 KPA maturity scores. Reflects the overall engineering process health of the organization — how reliably and repeatably the team can build, ship, and improve software. Scored 0–100, with stage-appropriate benchmarks for Seed, Series A/B, and Series C+.</p>
          </div>
          <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:1.4rem;border-top:4px solid #d97706;text-align:center;">
            <div style="font-size:2rem;font-weight:800;color:#d97706;font-family:'Inter',sans-serif;margin-bottom:6px;">TSS</div>
            <div style="font-family:'Merriweather',serif;font-size:0.95rem;font-weight:700;color:#02203E;margin-bottom:8px;">Tech Stack Score</div>
            <p style="font-size:0.84rem;color:#4a5568;line-height:1.6;">An assessment of the quality, coherence, and scalability of the company's technology choices — from cloud infrastructure and database design to CI/CD tooling and observability stack. Identifies technical debt embedded in tool choices, not just in code.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4">The framework serves two purposes:</p>

        <div class="two-col" style="margin:1.5rem 0;">
          <div style="background:linear-gradient(135deg,#0a1628,#1a3a6e);border-radius:14px;padding:1.6rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
              <i class="fas fa-search-dollar" style="color:#60a5fa;font-size:1.3rem;"></i>
              <span style="font-family:'Merriweather',serif;font-size:1rem;font-weight:700;color:#fff;">Pre-Investment</span>
            </div>
            <p style="color:rgba(255,255,255,0.8);font-size:0.9rem;line-height:1.7;">During technical due diligence, the KPA framework gives us a structured lens for evaluating whether a company's engineering processes are durable enough to support the growth trajectory implied by the valuation. We score each KPA, weight it by company stage, and produce a maturity profile that surfaces both strengths and critical gaps — informing both investment decisions and the structure of post-investment support plans.</p>
          </div>
          <div style="background:linear-gradient(135deg,#064e3b,#065f46);border-radius:14px;padding:1.6rem;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
              <i class="fas fa-chart-line" style="color:#34d399;font-size:1.3rem;"></i>
              <span style="font-family:'Merriweather',serif;font-size:1rem;font-weight:700;color:#fff;">Post-Investment</span>
            </div>
            <p style="color:rgba(255,255,255,0.8);font-size:0.9rem;line-height:1.7;">After investment, the KPA framework becomes a roadmap for systematic process improvement. Portfolio companies use their initial KPA scores as a baseline and work with our operational team to build improvement plans prioritized by business impact. Re-assessments every 6–12 months track progress and identify new priorities as the company scales through different growth stages.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4">The framework scores <strong>19 Key Process Areas</strong> on a 0–4 maturity scale, weighted by the company's current stage:</p>

        <div class="highlight-box">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;">
            <div>
              <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;">Early Stage (Seed)</div>
              <p style="font-size:0.88rem;color:#4a5568;">Product, UX, and Architecture KPAs weighted highest. The foundational choices made now will be the hardest to change later.</p>
            </div>
            <div>
              <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;">Growth Stage (Series A/B)</div>
              <p style="font-size:0.88rem;color:#4a5568;">CI/CD, QA, and Security KPAs move to the foreground. Speed and reliability must coexist as team size multiplies.</p>
            </div>
            <div>
              <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;">Scale Stage (Series C+)</div>
              <p style="font-size:0.88rem;color:#4a5568;">APM, DevOps, and Data Warehouse KPAs become the differentiators. Operational excellence separates market leaders from followers.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ── 5. MATURITY LEVELS ── -->
      <section id="maturity-levels" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Maturity Levels: The Scoring Scale</h2>

        <table>
          <thead>
            <tr><th style="width:130px;">Level</th><th>Description</th><th>Key Signal</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><span style="background:#fef2f2;color:#b91c1c;font-weight:800;padding:3px 10px;border-radius:20px;font-size:0.82rem;">Level 0</span><br/><span style="font-size:0.78rem;color:#64748b;">Nonexistent</span></td>
              <td>No defined process. Work is reactive and undocumented. Each project is a new improvisation. Outcomes depend on who is available, not on institutional capability.</td>
              <td>No written process. No consistent behavior. Chaos concealed by individual heroics.</td>
            </tr>
            <tr>
              <td><span style="background:#fff7ed;color:#c2410c;font-weight:800;padding:3px 10px;border-radius:20px;font-size:0.82rem;">Level 1</span><br/><span style="font-size:0.78rem;color:#64748b;">Initial</span></td>
              <td>Process exists informally in some people's heads or as ad hoc conventions. Inconsistently applied. Limited or no documentation. Success depends on specific individuals.</td>
              <td>Tribal knowledge. Works when the "right person" is involved. Breaks down during onboarding or key person departure.</td>
            </tr>
            <tr>
              <td><span style="background:#fffbeb;color:#b45309;font-weight:800;padding:3px 10px;border-radius:20px;font-size:0.82rem;">Level 2</span><br/><span style="font-size:0.78rem;color:#64748b;">Defined</span></td>
              <td>Documented process exists and is applied across most of the team. Consistently enforced in some areas, inconsistently in others. A written standard, but compliance varies.</td>
              <td>Written runbooks or wikis exist. Most people follow the process most of the time. Exceptions are common.</td>
            </tr>
            <tr>
              <td><span style="background:#f0fdf4;color:#15803d;font-weight:800;padding:3px 10px;border-radius:20px;font-size:0.82rem;">Level 3</span><br/><span style="font-size:0.78rem;color:#64748b;">Managed</span></td>
              <td>Process is standardized, measured, and regularly reviewed. Metrics are tracked. Process compliance is enforced and visible. Retrospectives drive incremental improvements.</td>
              <td>Dashboard visibility. Regular process reviews. Measurable KPIs. Exception handling is systematic, not ad hoc.</td>
            </tr>
            <tr>
              <td><span style="background:#eff6ff;color:#1d4ed8;font-weight:800;padding:3px 10px;border-radius:20px;font-size:0.82rem;">Level 4</span><br/><span style="font-size:0.78rem;color:#64748b;">Optimized</span></td>
              <td>Process is data-driven and automated where possible. Continuous improvement is institutionalized. The organization treats process improvement as a core engineering competency, not an overhead activity.</td>
              <td>Automated enforcement. Predictive analytics. Process improvement is a first-class product roadmap item.</td>
            </tr>
          </tbody>
        </table>

        <div class="highlight-box" style="margin-top:1rem;">
          <p><strong>A practical note on targets:</strong> Not every KPA needs to reach Level 4 — and for most early-stage companies, Level 3 across the critical KPAs represents a genuinely strong foundation. The framework is designed to surface the right priorities at each stage, not to impose a single universal standard. The goal is appropriate maturity for stage, not maximum maturity for its own sake.</p>
        </div>
      </section>

      <!-- ── 6. CRITICAL KPAs ── -->
      <section id="critical-kpas" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Critical KPAs: Core Development Maturity</h2>
        <p class="leading-relaxed mb-6">These eight KPAs cover the foundational engineering disciplines that determine whether a product can be built reliably, maintained sustainably, and scaled without catastrophic technical debt. They carry the highest weight for early-stage companies and remain critical at every subsequent stage.</p>

        <!-- KPA 1 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">1</span>
            <div>
              <div class="kpa-focus">Product Management Process</div>
              <div class="kpa-title">Product Management Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates the rigor and data-orientation of the product management function: customer discovery and validation, quality and completeness of PRDs, roadmap planning methodology, data-driven prioritization, and the feedback loops used to connect product decisions to user behavior.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> At Level 0–1, teams build features reactively — responding to the loudest customer, the last sales call, or the CEO's intuition. At Level 3–4, product teams run structured discovery cycles, validate with data before committing engineering resources, and maintain a quantitatively prioritized backlog. The difference in engineering efficiency is typically measured in a factor of 2–3× in productive output.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: From reactive feature-building → to data-driven roadmap governance with measurable outcome tracking.</div>
        </div>

        <!-- KPA 2 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">2</span>
            <div>
              <div class="kpa-focus">UX &amp; User Interaction Design Process</div>
              <div class="kpa-title">UX &amp; User Interaction Design Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates whether UX research, wireframing, prototyping, usability testing, and design system consistency are embedded into the product development cycle — or bolted on as an afterthought post-engineering.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> UX rework is among the most expensive forms of engineering waste. Features built without validated UX requirements often require 40–60% of their development investment to be re-spent on redesigns after user feedback. Mature UX processes front-load the cheap work (research, prototyping) and compress the expensive work (engineering, QA).
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: UX is embedded before engineering begins, not appended after delivery.</div>
        </div>

        <!-- KPA 3 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">3</span>
            <div>
              <div class="kpa-focus">Architecture &amp; Tech Stack</div>
              <div class="kpa-title">Tech Stack Selection &amp; Architectural Design</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates the intentionality of technology choices: MVP-appropriate vs. prematurely scalable architecture, cloud-native design principles, architectural documentation, performance planning, and the discipline of explicit tradeoff analysis.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> Architecture decisions are the most expensive mistakes to reverse. A monolith chosen deliberately for speed-to-market can be migrated; an accidental monolith that grew without a plan is an operational anchor. We evaluate whether architectural decisions are documented, reasoned, and revisited on a defined cadence.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Architecture evolves intentionally with scale, not reactively under crisis.</div>
        </div>

        <!-- KPA 4 -->
        <div class="kpa-card" style="border-left-color:#dc2626;">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number" style="background:#dc2626;">4</span>
            <div>
              <div class="kpa-focus">Database Design · CRITICAL</div>
              <div class="kpa-title">Database Schema Design &amp; Maintenance</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates normalization discipline, referential integrity, schema governance processes, migration strategy, and the overall data modeling culture — including how schema changes are proposed, reviewed, tested, and deployed.</p>
          <div class="warning-box" style="margin:10px 0;">
            <div class="label">⚠ HIGHEST-RISK KPA FOR SCALING COMPANIES</div>
            Database schema is the single hardest artifact to change after customers are live on production data. A poorly normalized schema adopted at Series A will still be constraining engineering capacity at Series C. Unlike application code, which can be refactored incrementally, schema migrations on active databases with millions of rows require careful planning, backward compatibility discipline, and often multi-week migration windows.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Schema evolution strategy with backward compatibility controls and documented migration governance.</div>
        </div>

        <!-- KPA 5 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">5</span>
            <div>
              <div class="kpa-focus">Version Control</div>
              <div class="kpa-title">Source Code Management &amp; Version Control</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates Git discipline: branching model maturity (trunk-based, QFE, feature branches), commit hygiene, merge conflict management, code review integration into the version control workflow, and rollback capability.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> Version control is the foundation of every other engineering process. Teams without strong SCM discipline struggle with CI/CD adoption, code review enforcement, release management, and incident recovery. A clean branching strategy is a force multiplier for the rest of the engineering process stack.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Clean branching strategy with enforceable review gates and documented rollback procedures.</div>
        </div>

        <!-- KPA 6 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">6</span>
            <div>
              <div class="kpa-focus">Agile Execution</div>
              <div class="kpa-title">Agile (Scrum) Development Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates sprint cadence consistency, backlog grooming quality, sprint planning and retrospective discipline, velocity tracking, and whether incremental delivery is actually practiced (not just performed ceremonially).</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> "We do Agile" is one of the most frequently misleading claims in startup due diligence. We evaluate actual sprint completion rates, backlog health (ratio of estimated vs. unestimated stories, age of items), and whether retrospective outputs translate into process changes. Performative Agile — standups without velocity tracking, sprints without retrospectives — provides none of the operational benefits of disciplined incremental delivery.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Predictable sprint output with measurable velocity and closed retrospective loops.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> Sprint completion rate, velocity trends, WIP limits, backlog aging, scope creep metrics via Project Planning &amp; Monitoring KPAs.</span>
          </div>
        </div>

        <!-- KPA 7 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">7</span>
            <div>
              <div class="kpa-focus">Code Quality</div>
              <div class="kpa-title">Code Quality Review &amp; Style Consistency</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates peer review standards and coverage rates, coding style enforcement (linting, static analysis), refactoring discipline, documentation standards, and the overall maintainability culture of the codebase.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> Code quality is a leading indicator of engineering velocity at scale. A codebase with high complexity, inconsistent style, and no documentation slows onboarding, makes refactoring expensive, and amplifies the cost of every subsequent feature. Teams that invest in code quality early grow their engineering capacity proportionally to headcount; teams that don't find that each additional developer adds less marginal output than the last.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Codebase remains readable and scalable as team and product grow.</div>
        </div>

        <!-- KPA 8 -->
        <div class="kpa-card">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">8</span>
            <div>
              <div class="kpa-focus">Quality Assurance</div>
              <div class="kpa-title">QA Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates test planning maturity, automated testing coverage (unit, integration, end-to-end), regression testing discipline, manual QA governance, and bug triage and resolution processes.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> <a href="https://dora.dev/guides/dora-metrics/" class="citation" target="_blank" rel="noopener">DORA's 2024 State of DevOps research</a> identifies automated testing as one of the strongest discriminators between elite and low-performing engineering organizations. Elite performers (those who deploy multiple times per day with &lt;15% change failure rate) universally have mature automated test suites. Companies with low test coverage experience 4–7× more production incidents and significantly longer recovery times.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: QA shifts from reactive bug-fixing to proactive quality engineering embedded in the delivery pipeline.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> Test coverage percentage, defect escape rate, QA cycle time, automated vs. manual test ratio via Testing &amp; Validation and Quality Assurance KPAs.</span>
          </div>
        </div>
      </section>

      <!-- ── 7. INFRA KPAs ── -->
      <section id="infra-kpas" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Infrastructure &amp; Operational KPAs</h2>
        <p class="leading-relaxed mb-6">These six KPAs cover the infrastructure and operational disciplines that determine whether a product runs reliably in production, deploys safely, and can be monitored effectively. They are weighted more heavily at the Growth and Scale stages, when production reliability is a direct revenue concern.</p>

        <!-- KPA 9 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">9</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">Cloud Infrastructure &amp; Deployment</div>
              <div class="kpa-title">Cloud Infrastructure &amp; Deployment</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates containerization maturity, autoscaling configuration, load balancing, serverless adoption where appropriate, and deployment repeatability — including the use of Infrastructure as Code (IaC) for environment consistency.</p>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: IaC with full environment parity. No "snowflake servers." Infrastructure is version-controlled and reproducible.</div>
        </div>

        <!-- KPA 10 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">10</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">DevOps &amp; Ops Support</div>
              <div class="kpa-title">DevOps &amp; Production Support</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates DevOps culture and collaboration, incident response processes, production triage discipline, SLA management, and postmortem rigor — including whether postmortems produce actual systemic improvements or merely document what happened.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">DORA context:</strong> Mean Time to Recovery (MTTR) is one of four core DORA metrics. Elite-performing engineering organizations restore service in under one hour from a production failure. Low performers take between one day and one week. This 24–168× difference in recovery speed directly impacts SLA compliance, customer trust, and enterprise sales cycles.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: MTTR is measured, tracked, and continuously optimized with blameless postmortems.</div>
        </div>

        <!-- KPA 11 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">11</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">CI/CD &amp; Release Management</div>
              <div class="kpa-title">CI/CD &amp; Release Management</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates continuous integration maturity, automated build pipelines, testing gates within the CI/CD pipeline, deployment pipeline design (blue/green, canary, rolling), artifact management, and release version control.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters:</strong> Deployment frequency and lead time for changes are the two DORA throughput metrics. Elite performers deploy to production multiple times per day with lead times under one hour. Companies with manual, infrequent releases accumulate larger change batches — which directly increases both change failure rate and recovery complexity. CI/CD is not a DevOps luxury; it is the operational foundation of competitive software delivery.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Deployment-ready artifact always available. Release is a routine operation, not a high-risk event.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> Deployment frequency, lead time for changes, change failure rate, rollback rate via Deployment Management KPA — directly mapping to DORA elite-performer thresholds.</span>
          </div>
        </div>

        <!-- KPA 12 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">12</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">Application Performance Monitoring</div>
              <div class="kpa-title">Application Performance Monitoring (APM)</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates observability maturity: response time monitoring, error rate tracking, resource utilization visibility, real-time alerting configuration, and root cause analytics capability — the full stack from infrastructure metrics to application-level traces.</p>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Observability-driven engineering decisions. No significant incident should be unknown before a customer reports it.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> MTTR, incident frequency, error rate trends, system uptime, alert noise ratio via Engineering Performance Management KPA — with AI anomaly detection to surface emerging issues before customer impact.</span>
          </div>
        </div>

        <!-- KPA 13 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">13</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">Data Warehouse &amp; ETL</div>
              <div class="kpa-title">Cloud Data Warehouse &amp; ETL Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates analytics infrastructure maturity: centralized data warehouse presence, ETL pipeline governance, data quality validation processes, BI accessibility for non-engineering stakeholders, and integration of data into product and business decision-making.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why it matters for AI-era companies:</strong> A mature data warehouse is a prerequisite for AI and ML capabilities. Companies that want to build AI features on top of their product without a governed, clean data layer are building on sand. This KPA also evaluates the "data as a product" discipline — whether data is treated as a first-class engineering deliverable.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Single source of truth for analytics. Data quality is measured and SLA-governed.</div>
        </div>

        <!-- KPA 14 -->
        <div class="kpa-card infra">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">14</span>
            <div>
              <div class="kpa-focus" style="color:#6366f1;">Application &amp; Cloud Security</div>
              <div class="kpa-title">Application &amp; Cloud Security</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates security posture across the full CIA triad (Confidentiality, Integrity, Availability): access controls, encryption at rest and in transit, security monitoring and logging, vulnerability management programs, security testing integration, and cloud security posture management.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Investment context:</strong> Security is no longer a late-stage concern. Enterprise customers require demonstrable security posture as a precondition for procurement (SOC 2 Type II is now required by 93% of enterprise procurement processes). Security debt accumulated in the early stages is extremely expensive to remediate under the time pressure of an enterprise sales cycle.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Proactive security architecture, not reactive patching. Security is a development process concern, not a compliance checkbox.</div>
        </div>
      </section>

      <!-- ── 8. GOVERNANCE KPAs ── -->
      <section id="governance-kpas" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Engineering Governance &amp; Optimization KPAs</h2>
        <p class="leading-relaxed mb-6">These five KPAs govern the meta-processes — learning, measurement, and continuous improvement — that allow an engineering organization to compound its operational advantage over time.</p>

        <!-- KPA 15 -->
        <div class="kpa-card governance">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">15</span>
            <div>
              <div class="kpa-focus" style="color:#0ea5e9;">R&amp;D Metrics</div>
              <div class="kpa-title">R&amp;D Metrics &amp; Development Output Measurement</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates whether the engineering organization measures its own output: code complexity tracking, lead time and cycle time measurement, defect rate tracking, and engineering KPI dashboards — the data infrastructure for managing engineering as a business function.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">DORA alignment:</strong> This KPA directly maps to all four DORA metrics — deployment frequency, lead time for changes, change failure rate, and mean time to restore. The 2024 DORA report identifies measurement maturity as one of the most significant discriminators between elite and low-performing organizations.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Engineering is managed with data. Engineering leaders can predict delivery timelines and explain variance.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> All four DORA metrics, engineering throughput, cycle time, and KPI coverage — this KPA feeds directly into the <strong>Development Proficiency Score (DPS)</strong> output.</span>
          </div>
        </div>

        <!-- KPA 16 -->
        <div class="kpa-card governance">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">16</span>
            <div>
              <div class="kpa-focus" style="color:#0ea5e9;">ML &amp; AI Implementation</div>
              <div class="kpa-title">ML &amp; AI Implementation</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates the engineering discipline around AI and ML capabilities: ML pipeline governance, model monitoring, data labeling processes, AI explainability mechanisms, and responsible AI standards — including bias testing and model versioning.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why this KPA is increasingly critical:</strong> The 2024 DORA report found that while 75% of developers use AI tools daily, AI adoption without proper process governance is correlated with a 7.2% decrease in delivery stability. AI is not a free capability upgrade — it requires the same engineering discipline applied to any other production system: versioning, monitoring, testing, and governance.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: AI is engineered, versioned, and monitored — not experimental chaos deployed to production.</div>
        </div>

        <!-- KPA 17 -->
        <div class="kpa-card governance">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">17</span>
            <div>
              <div class="kpa-focus" style="color:#0ea5e9;">Learning &amp; Training</div>
              <div class="kpa-title">Learning Management &amp; Organizational Training</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates developer training programs, onboarding maturity, security awareness training, technical documentation culture, and knowledge transfer mechanisms — the institutional practices that determine whether organizational capability grows with headcount.</p>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Continuous skill development is institutionalized. New hires reach productivity faster than attrition can erode capability.</div>
        </div>

        <!-- KPA 18 -->
        <div class="kpa-card governance">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">18</span>
            <div>
              <div class="kpa-focus" style="color:#0ea5e9;">Process Improvement</div>
              <div class="kpa-title">Process Ongoing Improvement</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates retrospective implementation quality, metrics-based process improvement cycles, technical debt governance (including explicit debt budgets and paydown strategies), root cause analysis discipline, and feedback loop integration across the engineering organization.</p>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Process evolves intentionally. Technical debt is governed, not ignored. Retrospectives produce measurable outcomes.</div>
          <div style="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1px solid #f0d9a0;border-radius:6px;padding:6px 11px;margin-top:8px;font-size:0.78rem;color:#92400e;">
            <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:13px;width:auto;flex-shrink:0;"/>
            <span><strong>Looking Glass tracks:</strong> Technical debt velocity, retrospective output rates, process deviation trends, and improvement initiative completion — via Continuous Improvement and Performance Measurement KPAs.</span>
          </div>
        </div>

        <!-- KPA 19 -->
        <div class="kpa-card governance">
          <div style="display:flex;align-items:flex-start;gap:0;margin-bottom:10px;">
            <span class="kpa-card-number">19</span>
            <div>
              <div class="kpa-focus" style="color:#0ea5e9;">Innovation Process</div>
              <div class="kpa-title">Skunk Works / Disruptive Innovation Process</div>
            </div>
          </div>
          <p style="font-size:0.9rem;color:#4a5568;margin-bottom:10px;">Evaluates the organization's capacity for structured innovation: experimental R&amp;D tracks, innovation sandboxes, dedicated experimentation budgets, rapid prototyping capability, and governance frameworks that enable controlled risk-taking without destabilizing the core product.</p>
          <div style="font-size:0.84rem;color:#4a5568;margin-bottom:8px;">
            <strong style="color:#02203E;">Why this KPA appears last:</strong> Innovation capacity is the highest-order concern — and the one that can only be sustainably built on top of a solid process foundation. Organizations that attempt Skunk Works-style innovation programs without mature underlying processes typically produce prototype chaos rather than product breakthroughs. Innovation discipline is the dividend of operational excellence.
          </div>
          <div class="kpa-hallmark"><i class="fas fa-arrow-right" style="margin-top:2px;"></i>Maturity hallmark: Structured innovation without destabilizing core product delivery.</div>
        </div>
      </section>

      <!-- ── 9. SCORING MODEL ── -->
      <section id="scoring" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Scoring &amp; Weighting Model</h2>

        <p class="leading-relaxed mb-4">The framework produces a composite maturity score using a weighted average of individual KPA scores. The weighting model is stage-adjusted, reflecting the fact that different processes matter at different points in a company's lifecycle.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;"><i class="fas fa-calculator mr-2" style="color:#1B6CA8;"></i>Total Company Maturity Score</p>
          <div style="background:#02203E;border-radius:8px;padding:14px 18px;font-family:'Courier New',monospace;color:#60a5fa;font-size:0.95rem;margin-top:10px;">
            Score = Σ (KPA<sub style="font-family:inherit;">i</sub> Level × KPA<sub style="font-family:inherit;">i</sub> Weight) / Σ (KPA<sub style="font-family:inherit;">i</sub> Weight)
          </div>
          <p style="font-size:0.88rem;margin-top:10px;">Each KPA is scored 0–4. Each KPA is assigned a weight from 1 (standard importance) to 3 (critical for current stage). The weighted average produces a composite score between 0.0 and 4.0, which maps to an overall maturity level.</p>
        </div>

        <table style="margin:1.5rem 0;">
          <thead>
            <tr><th>Composite Score</th><th>Overall Maturity</th><th>Typical Profile</th><th>Investor Signal</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>0.0 – 0.9</strong></td>
              <td>Level 0 — Nonexistent</td>
              <td>Pre-product or very early team. No repeatable processes.</td>
              <td>Seed only. Significant process coaching required.</td>
            </tr>
            <tr>
              <td><strong>1.0 – 1.9</strong></td>
              <td>Level 1 — Initial</td>
              <td>Product exists but processes are ad hoc. Key-person dependent.</td>
              <td>Seed / Pre-A. Critical gaps must be part of investment thesis.</td>
            </tr>
            <tr>
              <td><strong>2.0 – 2.9</strong></td>
              <td>Level 2 — Defined</td>
              <td>Core processes documented. Uneven execution. Scale risk present.</td>
              <td>Series A range. Improvement plan required for growth funding.</td>
            </tr>
            <tr>
              <td><strong>3.0 – 3.9</strong></td>
              <td>Level 3 — Managed</td>
              <td>Disciplined execution across most KPAs. Measurable and improving.</td>
              <td>Strong signal for Series B+. Enterprise-ready process posture.</td>
            </tr>
            <tr>
              <td><strong>4.0</strong></td>
              <td>Level 4 — Optimized</td>
              <td>Fully automated, data-driven, continuously improving processes.</td>
              <td>Elite operator signal. Acquisition-ready process documentation.</td>
            </tr>
          </tbody>
        </table>

        <div class="two-col" style="margin:1.5rem 0;">
          <div style="background:#f7fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:#94a3b8;margin-bottom:12px;">KPA Weighting — Seed Stage</div>
            <div style="font-size:0.85rem;line-height:1.9;color:#4a5568;">
              <div style="display:flex;justify-content:space-between;"><span>Product Management</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>UX Process</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Architecture Design</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Database Schema</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Source Code Management</span><span style="font-weight:700;color:#1B6CA8;">Weight 2</span></div>
              <div style="display:flex;justify-content:space-between;"><span>CI/CD, Security, QA</span><span style="font-weight:700;color:#64748b;">Weight 1</span></div>
            </div>
          </div>
          <div style="background:#f7fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:#94a3b8;margin-bottom:12px;">KPA Weighting — Scale Stage</div>
            <div style="font-size:0.85rem;line-height:1.9;color:#4a5568;">
              <div style="display:flex;justify-content:space-between;"><span>CI/CD &amp; Release Mgmt</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>APM &amp; Observability</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Application Security</span><span style="font-weight:700;color:#02203E;">Weight 3</span></div>
              <div style="display:flex;justify-content:space-between;"><span>DevOps &amp; Prod Support</span><span style="font-weight:700;color:#1B6CA8;">Weight 2</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Data Warehouse / ETL</span><span style="font-weight:700;color:#1B6CA8;">Weight 2</span></div>
              <div style="display:flex;justify-content:space-between;"><span>R&amp;D Metrics</span><span style="font-weight:700;color:#1B6CA8;">Weight 2</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- ── 10. USE CASES ── -->
      <section id="use-cases" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">How We Use This in Practice</h2>

        <p class="leading-relaxed mb-4">In practice, the KPA framework is a structured conversation guide for our technical due diligence process and a shared vocabulary for post-investment improvement planning. <strong><span style="display:inline-flex;align-items:center;gap:5px;vertical-align:middle;"><img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:16px;width:auto;vertical-align:middle;"/></span> CIO Looking Glass</strong> turns that periodic audit into a continuous, data-driven discipline.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Pre-Investment Technical Due Diligence</h3>
          <p class="leading-relaxed mb-3">During diligence, we evaluate each KPA through a combination of document review, codebase inspection, engineering team interviews, and operational metric analysis. For each KPA, we look for:</p>
          <ul style="list-style:none;padding:0;margin:0;">
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">→</span><span><strong>Evidence of process:</strong> Written runbooks, documented standards, recorded decisions — not just claims in a pitch deck.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">→</span><span><strong>Evidence of execution:</strong> Git history commit patterns, CI/CD pipeline configurations, sprint velocity data, incident postmortem records.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">→</span><span><strong>Evidence of measurement:</strong> Whether the team tracks the right metrics and whether those metrics inform decisions.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">→</span><span><strong>Evidence of improvement:</strong> Whether the organization acts on retrospectives, resolves technical debt deliberately, and adapts processes over time.</span></li>
          </ul>
          <p class="leading-relaxed mt-3">The output is a KPA scorecard alongside a narrative assessment of critical gaps, their likely impact at the next funding stage, and a preliminary estimate of the remediation investment required. This becomes part of the investment committee memo and, for investments that proceed, the foundation of the 100-day plan.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Post-Investment Portfolio Support</h3>
          <p class="leading-relaxed mb-3">After investment, the initial KPA scores serve as a baseline for a structured improvement roadmap. We work with portfolio company CTOs and engineering leadership to:</p>
          <ul style="list-style:none;padding:0;margin:0;">
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#34d399;font-weight:700;flex-shrink:0;">✓</span><span>Prioritize the 2–3 KPAs with the highest leverage relative to current business stage and growth plans.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#34d399;font-weight:700;flex-shrink:0;">✓</span><span>Define specific, measurable improvement milestones for each targeted KPA over a 90-day period.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#34d399;font-weight:700;flex-shrink:0;">✓</span><span>Connect portfolio companies with peer CTOs in our network who have navigated the same KPA transitions.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#34d399;font-weight:700;flex-shrink:0;">✓</span><span>Re-assess KPA scores semi-annually to track progress, celebrate improvement, and reprioritize as the company scales.</span></li>
          </ul>
        </div>
      </section>

      <!-- ── LOOKING GLASS SECTION ── -->
      <section id="looking-glass" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900"><span style="display:inline-flex;align-items:center;gap:12px;vertical-align:middle;"><img src="/static/looking-glass-logo.png" alt="CIO Looking Glass" style="height:32px;width:auto;vertical-align:middle;"/></span> CIO Looking Glass: Development Intelligence in Action</h2>

        <!-- Logo + intro block -->
        <div style="display:flex;align-items:center;gap:28px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border:1.5px solid #f0d9a0;border-radius:16px;padding:28px 32px;margin-bottom:2rem;flex-wrap:wrap;">
          <div style="flex-shrink:0;">
            <img src="/static/looking-glass-logo.png" alt="Golden Section Looking Glass" style="width:180px;height:auto;"/>
          </div>
          <div style="flex:1;min-width:240px;">
            <p style="font-size:1.05rem;line-height:1.7;color:#1a202c;margin-bottom:0.75rem;"><strong style="color:#02203E;">CIO Looking Glass</strong>, developed by <a href="https://www.goldensection.com/" class="citation" target="_blank" rel="noopener">Golden Section Technology</a>, is a proprietary <strong>Development Intelligence (DI)</strong> platform that consolidates metrics data from all phases of the software development life cycle into convenient, intuitive dashboards — giving CIOs and engineering leaders a 360-degree view of their projects' health and empowering them to effectively orchestrate R&amp;D efforts.</p>
            <p style="font-size:0.9rem;color:#64748b;font-style:italic;"><i class="fas fa-lightbulb" style="color:#d97706;margin-right:6px;"></i><strong>Development Intelligence (DI)</strong> is a term coined by Golden Section Technology. It describes the discipline of converting raw SDLC tool data — from commits, tickets, deployments, and incidents — into actionable, objective insight for engineering leadership.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4"><strong><img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:14px;width:auto;vertical-align:middle;display:inline;margin:0 3px;"/> Looking Glass</strong> does not replace existing tools. It stitches them together — Jira, GitHub, Jenkins, PagerDuty, Datadog, and more — transforming scattered SDLC data exhaust into a coherent Development Intelligence signal for CIOs.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;"><i class="fas fa-quote-left mr-2" style="color:#d97706;"></i>The Looking Glass Mission</p>
          <p class="" style="font-style:italic;color:#4a5568;">"CIO Looking Glass's mission is not to create a new piece of the puzzle, but to stitch all the pieces together, presenting the complete picture in a manner most informative to software company CIOs."</p>
        </div>

        <!-- The four pain points Looking Glass solves -->
        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">The Four Visibility Gaps <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:18px;width:auto;vertical-align:middle;display:inline;margin-left:6px;"/> Closes</h3>
          <p class="leading-relaxed mb-4">Four recurring pain points drove the design of Looking Glass:</p>
          <div class="two-col">
            <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.3rem;border-top:3px solid #1B6CA8;">
              <div style="font-weight:700;color:#02203E;margin-bottom:8px;"><i class="fas fa-eye mr-2" style="color:#1B6CA8;"></i>1. Limited Project Visibility</div>
              <p style="font-size:0.88rem;color:#4a5568;margin-bottom:0;">CIOs and VPs of Engineering struggle to obtain accurate, timely project status from busy development teams. Traditional status reports are subjective, delayed, and incomplete. Looking Glass provides a unified, automated dashboard of all key metrics needed to assess project health in real time — without depending on manual reports or engineering time.</p>
            </div>
            <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.3rem;border-top:3px solid #6366f1;">
              <div style="font-weight:700;color:#02203E;margin-bottom:8px;"><i class="fas fa-puzzle-piece mr-2" style="color:#6366f1;"></i>2. Tool Selection &amp; Integration Complexity</div>
              <p style="font-size:0.88rem;color:#4a5568;margin-bottom:0;">For startups, selecting and integrating the right productivity tools across the SDLC is genuinely complex — the landscape is wide, the integration overhead is real, and poor choices compound. Looking Glass guides tool selection, manages integrations, and transforms disparate data streams into Development Intelligence from day one.</p>
            </div>
            <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.3rem;border-top:3px solid #0ea5e9;">
              <div style="font-weight:700;color:#02203E;margin-bottom:8px;"><i class="fas fa-check-double mr-2" style="color:#0ea5e9;"></i>3. Best-Practice Enforcement at Scale</div>
              <p style="font-size:0.88rem;color:#4a5568;margin-bottom:0;">Using the right tools the wrong way is as damaging as using no tools at all. Teams adopt Jira but run inconsistent sprint ceremonies. They adopt GitHub but have no branch protection rules. Looking Glass surfaces process deviations in the dashboard before they compound into technical debt — turning best practice from aspiration into observable reality.</p>
            </div>
            <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:1.3rem;border-top:3px solid #d97706;">
              <div style="font-weight:700;color:#02203E;margin-bottom:8px;"><i class="fas fa-balance-scale mr-2" style="color:#d97706;"></i>4. Objective Benchmarking</div>
              <p style="font-size:0.88rem;color:#4a5568;margin-bottom:0;">Self-assessment produces optimistic scores. External assessments are expensive and infrequent. Looking Glass provides continuous benchmarking reports that compare your KPA metrics against peer companies within the platform's ecosystem — replacing subjective self-assessment with objective, cross-company comparisons grounded in real operational data.</p>
            </div>
          </div>
        </div>

        <!-- Data Flow Architecture -->
        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">How Looking Glass Operationalizes the KPA Framework</h3>
          <p class="leading-relaxed mb-4">The KPA framework defines <em>what</em> to measure. <strong><img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:14px;width:auto;vertical-align:middle;display:inline;margin:0 3px;"/> Looking Glass</strong> provides <em>how</em> — automatically, continuously, without manual scorecards — by extracting data from existing tools and surfacing it in a unified dashboard aligned to each KPA.</p>

          <div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:1.6rem;margin-bottom:1.2rem;">
            <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#94a3b8;margin-bottom:16px;">Looking Glass Data Flow Architecture</div>
            <div style="display:flex;align-items:center;gap:0;flex-wrap:wrap;justify-content:center;">
              <div style="text-align:center;padding:14px 18px;background:#f0f6fb;border-radius:10px;border:1.5px solid #dce8f5;min-width:110px;">
                <i class="fas fa-tools" style="color:#1B6CA8;font-size:1.2rem;margin-bottom:6px;display:block;"></i>
                <div style="font-size:0.78rem;font-weight:700;color:#02203E;">SDLC Tools</div>
                <div style="font-size:0.66rem;color:#64748b;margin-top:3px;">Jira · GitHub · Jenkins<br/>PagerDuty · Datadog<br/>Confluence · Zendesk</div>
              </div>
              <div style="padding:0 10px;color:#94a3b8;font-size:1.4rem;">→</div>
              <div style="text-align:center;padding:14px 18px;background:#f0f6fb;border-radius:10px;border:1.5px solid #dce8f5;min-width:110px;">
                <i class="fas fa-plug" style="color:#6366f1;font-size:1.2rem;margin-bottom:6px;display:block;"></i>
                <div style="font-size:0.78rem;font-weight:700;color:#02203E;">Stitch</div>
                <div style="font-size:0.66rem;color:#64748b;margin-top:3px;">Cloud-native ETL<br/>Pre-built connectors<br/>Automated ingestion</div>
              </div>
              <div style="padding:0 10px;color:#94a3b8;font-size:1.4rem;">→</div>
              <div style="text-align:center;padding:14px 18px;background:#f0f6fb;border-radius:10px;border:1.5px solid #dce8f5;min-width:110px;">
                <i class="fas fa-database" style="color:#0ea5e9;font-size:1.2rem;margin-bottom:6px;display:block;"></i>
                <div style="font-size:0.78rem;font-weight:700;color:#02203E;">Panoply</div>
                <div style="font-size:0.66rem;color:#64748b;margin-top:3px;">Cloud data warehouse<br/>Data normalization<br/>AWS-native storage</div>
              </div>
              <div style="padding:0 10px;color:#94a3b8;font-size:1.4rem;">→</div>
              <div style="text-align:center;padding:14px 18px;background:#f0f6fb;border-radius:10px;border:1.5px solid #dce8f5;min-width:110px;">
                <i class="fas fa-chart-bar" style="color:#d97706;font-size:1.2rem;margin-bottom:6px;display:block;"></i>
                <div style="font-size:0.78rem;font-weight:700;color:#02203E;">AWS QuickSight</div>
                <div style="font-size:0.66rem;color:#64748b;margin-top:3px;">Embedded analytics<br/>KPA dashboards<br/>Executive views</div>
              </div>
              <div style="padding:0 10px;color:#94a3b8;font-size:1.4rem;">→</div>
              <div style="text-align:center;padding:14px 18px;background:linear-gradient(135deg,#fff9f0,#fffbf5);border-radius:10px;border:1.5px solid #f0d9a0;min-width:120px;">
                <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:28px;width:auto;margin:0 auto 4px;display:block;"/>
                <div style="font-size:0.66rem;color:#64748b;margin-top:3px;">DI Dashboard<br/>for CIOs</div>
              </div>
            </div>
            <p style="font-size:0.82rem;color:#64748b;margin-top:14px;text-align:center;">Stitch handles integrations from productivity tools into Panoply's cloud data warehouse. Panoply normalizes and transfers the data to AWS, where QuickSight visualizes it through embedded, role-appropriate dashboards inside Looking Glass.</p>
          </div>
        </div>

        <!-- Key Features Table -->
        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">Key Platform Features</h3>
          <table>
            <thead>
              <tr><th>Feature</th><th>What It Does</th><th>KPA Impact</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong><i class="fas fa-history mr-2" style="color:#1B6CA8;"></i>Historical Snapshots</strong></td>
                <td>Captures longitudinal metric trends across the SDLC, making process regression immediately visible. Unlike point-in-time assessments, Looking Glass reveals the <em>direction</em> of your KPA trajectory — whether you are improving, plateauing, or regressing.</td>
                <td>KPAs 15, 18 — R&amp;D metrics, process improvement</td>
              </tr>
              <tr>
                <td><strong><i class="fas fa-chart-line mr-2" style="color:#6366f1;"></i>Benchmarking Reports</strong></td>
                <td>Compares your KPA performance against peer companies within the Looking Glass ecosystem. Benchmarking transforms subjective self-assessment into objective evidence — answering the question "Are we good for our stage?" with data rather than intuition.</td>
                <td>All KPAs — objective maturity calibration</td>
              </tr>
              <tr>
                <td><strong><i class="fas fa-brain mr-2" style="color:#0ea5e9;"></i>Smart AI Algorithms</strong></td>
                <td>AI-driven anomaly detection, trend analysis, project risk awareness, and development efficiency optimization. Smart algorithms surface signals that manual dashboard review would miss — identifying at-risk sprints, deployment pattern anomalies, and emerging quality debt before it becomes visible to customers.</td>
                <td>KPAs 8, 12, 15, 16 — QA, APM, R&amp;D metrics, ML/AI</td>
              </tr>
              <tr>
                <td><strong><i class="fas fa-user-tie mr-2" style="color:#d97706;"></i>Fractional CIO Guidance</strong></td>
                <td>Access to GST's fractional CIO consulting service for expert interpretation of dashboard metrics and targeted improvement planning. For companies without a full-time CIO, this service provides senior engineering leadership perspective without the full-time cost.</td>
                <td>All KPAs — post-investment support &amp; coaching</td>
              </tr>
              <tr>
                <td><strong><i class="fas fa-shield-alt mr-2" style="color:#15803d;"></i>Project Health Assessment</strong></td>
                <td>Automated synthesis of multiple KPA signals into a single project health score, enabling executives and board members to understand engineering status at a glance without requiring domain expertise in every underlying process area.</td>
                <td>All KPAs — executive-level visibility</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 18 KPAs Section -->
        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">The 18 KPAs <img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:18px;width:auto;vertical-align:middle;display:inline;margin-left:6px;"/> Tracks Continuously</h3>
          <p class="leading-relaxed mb-4">The platform continuously tracks 18 KPAs covering the full software development lifecycle:</p>
          <div class="two-col">
            <div style="background:#f7fafc;border:1px solid #e2e8f0;border-radius:10px;padding:1rem 1.2rem;">
              <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;margin-bottom:10px;">Foundation &amp; Planning</div>
              <ol style="list-style:decimal;padding-left:1.2rem;margin:0;font-size:0.88rem;line-height:2.1;color:#4a5568;">
                <li><strong style="color:#02203E;">Requirements Management</strong> <span style="font-size:0.75rem;color:#64748b;">— backlog quality, requirement clarity</span></li>
                <li><strong style="color:#02203E;">Project Planning</strong> <span style="font-size:0.75rem;color:#64748b;">— sprint accuracy, estimation quality</span></li>
                <li><strong style="color:#02203E;">Project Monitoring &amp; Control</strong> <span style="font-size:0.75rem;color:#64748b;">— velocity, burn rate, WIP</span></li>
                <li><strong style="color:#02203E;">Supplier Agreement Management</strong> <span style="font-size:0.75rem;color:#64748b;">— vendor SLAs, dependency tracking</span></li>
                <li><strong style="color:#02203E;">Quality Assurance</strong> <span style="font-size:0.75rem;color:#64748b;">— test coverage, defect rates</span></li>
                <li><strong style="color:#02203E;">Configuration Management</strong> <span style="font-size:0.75rem;color:#64748b;">— branching, artifact governance</span></li>
                <li><strong style="color:#02203E;">Change Management</strong> <span style="font-size:0.75rem;color:#64748b;">— change frequency, review compliance</span></li>
                <li><strong style="color:#02203E;">Risk Management</strong> <span style="font-size:0.75rem;color:#64748b;">— risk identification, escalation tracking</span></li>
                <li><strong style="color:#02203E;">Data Management</strong> <span style="font-size:0.75rem;color:#64748b;">— schema governance, data quality metrics</span></li>
              </ol>
            </div>
            <div style="background:#f7fafc;border:1px solid #e2e8f0;border-radius:10px;padding:1rem 1.2rem;">
              <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;margin-bottom:10px;">Execution &amp; Operations</div>
              <ol start="10" style="list-style:decimal;padding-left:1.2rem;margin:0;font-size:0.88rem;line-height:2.1;color:#4a5568;">
                <li><strong style="color:#02203E;">Engineering Performance Management</strong> <span style="font-size:0.75rem;color:#64748b;">— DORA metrics, throughput</span></li>
                <li><strong style="color:#02203E;">Integration Management</strong> <span style="font-size:0.75rem;color:#64748b;">— API reliability, service health</span></li>
                <li><strong style="color:#02203E;">Testing &amp; Validation</strong> <span style="font-size:0.75rem;color:#64748b;">— pipeline gate pass rates</span></li>
                <li><strong style="color:#02203E;">Deployment Management</strong> <span style="font-size:0.75rem;color:#64748b;">— deploy frequency, rollback rate</span></li>
                <li><strong style="color:#02203E;">Maintenance Management</strong> <span style="font-size:0.75rem;color:#64748b;">— incident resolution, debt paydown</span></li>
                <li><strong style="color:#02203E;">Customer Support Management</strong> <span style="font-size:0.75rem;color:#64748b;">— ticket SLAs, escalation rates</span></li>
                <li><strong style="color:#02203E;">Stakeholder Engagement</strong> <span style="font-size:0.75rem;color:#64748b;">— reporting cadence, comms quality</span></li>
                <li><strong style="color:#02203E;">Continuous Improvement</strong> <span style="font-size:0.75rem;color:#64748b;">— retrospective outputs, debt trends</span></li>
                <li><strong style="color:#02203E;">Performance Measurement &amp; Analytics</strong> <span style="font-size:0.75rem;color:#64748b;">— KPI coverage, metric-driven decisions</span></li>
              </ol>
            </div>
          </div>
        </div>

        <!-- The KPA Map: Looking Glass vs. This Framework -->
        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">How Looking Glass KPAs Map to This Framework</h3>
          <p class="leading-relaxed mb-4">The 18 platform KPAs are operationally equivalent to the 19 evaluation KPAs in this article — the key distinction being that <strong>Looking Glass converts each KPA from a scored checklist into a continuously monitored dashboard dimension</strong>.</p>
          <div style="background:#f0f6fb;border:1.5px solid #dce8f5;border-radius:12px;padding:1.4rem;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
              <div>
                <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#1B6CA8;margin-bottom:8px;">This Framework (Evaluation)</div>
                <div style="font-size:0.84rem;color:#4a5568;line-height:1.9;">
                  <div>KPA 1: Product Management → <em>Requirements Mgmt</em></div>
                  <div>KPA 5: SCM → <em>Configuration Mgmt</em></div>
                  <div>KPA 6: Agile → <em>Project Planning &amp; Monitoring</em></div>
                  <div>KPA 8: QA → <em>Testing &amp; Validation + QA</em></div>
                  <div>KPA 11: CI/CD → <em>Deployment Management</em></div>
                  <div>KPA 12: APM → <em>Engineering Performance</em></div>
                  <div>KPA 15: R&amp;D Metrics → <em>Performance Measurement</em></div>
                  <div>KPA 18: Process Improvement → <em>Continuous Improvement</em></div>
                </div>
              </div>
              <div>
                <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#d97706;margin-bottom:8px;"><img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:12px;width:auto;vertical-align:middle;display:inline;margin-right:4px;"/>Looking Glass (Continuous Monitoring)</div>
                <div style="font-size:0.84rem;color:#4a5568;line-height:1.9;">
                  <div><em>Real-time backlog health, ticket aging, scope creep</em></div>
                  <div><em>Branch protection, PR compliance, merge velocity</em></div>
                  <div><em>Sprint completion rate, velocity trends, WIP limits</em></div>
                  <div><em>Test pass rates, coverage trends, defect escape rate</em></div>
                  <div><em>Deploy frequency, lead time, change failure rate</em></div>
                  <div><em>DORA metrics, throughput, system uptime</em></div>
                  <div><em>KPI dashboard completeness, metric utilization rate</em></div>
                  <div><em>Debt velocity, retrospective completion rate</em></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA block -->
        <div style="background:linear-gradient(135deg,#0a1628,#1a3a6e);border-radius:16px;padding:2rem 2.4rem;margin-top:1.5rem;display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
          <div style="flex:1;min-width:260px;">
            <img src="/static/looking-glass-logo.png" alt="Golden Section Looking Glass" style="height:38px;width:auto;margin-bottom:14px;display:block;"/>
            <p style="color:rgba(255,255,255,0.85);font-size:0.95rem;line-height:1.7;margin-bottom:0;">CIO Looking Glass translates the KPA evaluation framework into a live operational dashboard — moving your engineering organization from periodic assessments to continuous Development Intelligence. If you are a portfolio company, a prospective investment target, or an engineering leader seeking to operationalize process maturity, contact Golden Section to learn how Looking Glass maps to your current engineering stack and where your team sits on the maturity curve today.</p>
          </div>
          <div style="flex-shrink:0;text-align:center;">
            <a href="https://www.goldensection.com/" target="_blank" rel="noopener noreferrer"
               style="display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#d97706,#f59e0b);color:#fff;font-weight:700;font-size:0.9rem;padding:12px 22px;border-radius:10px;text-decoration:none;transition:opacity 0.2s;margin-bottom:10px;"
               onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'">
              <i class="fas fa-binoculars"></i> Contact Golden Section
            </a>
            <div style="font-size:0.75rem;color:rgba(255,255,255,0.5);margin-top:4px;">goldensection.com</div>
          </div>
        </div>
      </section>

      <!-- ── 11. SIGNALS BY STAGE ── -->
      <section id="signals" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Maturity Signals by Stage: What We Look For</h2>

        <p class="leading-relaxed mb-6">The table below summarizes healthy KPA targets by stage. These are prioritization guides, not hard cutoffs.</p>

        <table>
          <thead>
            <tr><th>KPA</th><th>Seed (Pre-A)</th><th>Growth (Series A–B)</th><th>Scale (Series C+)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Product Management</strong></td><td>Level 1–2</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>UX Process</strong></td><td>Level 1–2</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>Architecture Design</strong></td><td>Level 2</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>Database Schema</strong></td><td>Level 2</td><td>Level 3</td><td>Level 3–4</td></tr>
            <tr><td><strong>Source Code Mgmt</strong></td><td>Level 2</td><td>Level 3</td><td>Level 3–4</td></tr>
            <tr><td><strong>Agile Process</strong></td><td>Level 1–2</td><td>Level 2–3</td><td>Level 3</td></tr>
            <tr><td><strong>Code Quality</strong></td><td>Level 1–2</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>QA Process</strong></td><td>Level 1</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>Cloud Infrastructure</strong></td><td>Level 1</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>DevOps / Prod Support</strong></td><td>Level 1</td><td>Level 2</td><td>Level 3–4</td></tr>
            <tr><td><strong>CI/CD</strong></td><td>Level 1</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>APM / Observability</strong></td><td>Level 0–1</td><td>Level 2</td><td>Level 3–4</td></tr>
            <tr><td><strong>Data Warehouse / ETL</strong></td><td>Level 0–1</td><td>Level 1–2</td><td>Level 3</td></tr>
            <tr><td><strong>Application Security</strong></td><td>Level 1</td><td>Level 2–3</td><td>Level 3–4</td></tr>
            <tr><td><strong>R&amp;D Metrics</strong></td><td>Level 1</td><td>Level 2</td><td>Level 3</td></tr>
            <tr><td><strong>ML / AI Implementation</strong></td><td>Level 0–1</td><td>Level 1–2</td><td>Level 2–3</td></tr>
            <tr><td><strong>Learning Management</strong></td><td>Level 1</td><td>Level 2</td><td>Level 3</td></tr>
            <tr><td><strong>Process Improvement</strong></td><td>Level 1</td><td>Level 2</td><td>Level 3</td></tr>
            <tr><td><strong>Innovation Process</strong></td><td>Level 0–1</td><td>Level 1–2</td><td>Level 2–3</td></tr>
          </tbody>
        </table>
      </section>

      <!-- ── 12. CONCLUSION ── -->
      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Conclusion: Process Maturity as Durable Competitive Advantage</h2>

        <p class="leading-relaxed mb-4">In a market where features can be replicated in months and technology choices rebuilt with capital, engineering process maturity becomes one of the few durable competitive advantages available to a B2B software company.</p>

        <p class="leading-relaxed mb-4">A company with Level 3 maturity across its critical KPAs can onboard engineers faster, ship features more predictably, recover from incidents more quickly, and adapt to market changes with less chaos than a competitor relying on individual heroics and tribal knowledge. These advantages compound over time. They are expensive to imitate — not because of technical complexity, but because they require genuine cultural and behavioral change, which takes quarters, not weeks.</p>

        <p class="leading-relaxed mb-4">CMMI gave the software industry its first rigorous language for process quality. This framework translates that language for modern cloud-native, AI-enabled B2B software companies. With <span style="display:inline-flex;align-items:center;gap:6px;vertical-align:middle;"><img src="/static/looking-glass-logo.png" alt="Looking Glass" style="height:18px;width:auto;vertical-align:middle;"/></span>, it is no longer a spreadsheet — it is a live operational instrument producing a <strong>Development Proficiency Score</strong> and a <strong>Tech Stack Score</strong> for every portfolio company, every quarter, without a single manual audit.</p>

        <div class="highlight-box" style="margin-top:1.5rem;">
          <p class="font-semibold mb-3" style="color:#02203E;"><i class="fas fa-compass mr-2" style="color:#1B6CA8;"></i>Practical Guidance for Founders and Engineering Leaders</p>
          <ul style="list-style:none;padding:0;margin:0;">
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">1.</span><span><strong>Start with Database Schema and Architecture</strong> — these are the decisions that will constrain you longest. Get them right before scaling.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">2.</span><span><strong>Invest in CI/CD before you "need" it</strong> — the time to build delivery automation is before the system is too complex to safely change.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">3.</span><span><strong>Treat process improvement as engineering work</strong> — budget engineering time for retrospectives, technical debt, and tooling investment. It is not overhead; it is capital maintenance.</span></li>
            <li style="display:flex;gap:10px;margin-bottom:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">4.</span><span><strong>Measure what matters to you</strong> — DORA metrics are an excellent starting point. Any team that cannot report its deployment frequency and MTTR is operating blind.</span></li>
            <li style="display:flex;gap:10px;"><span style="color:#1B6CA8;font-weight:700;flex-shrink:0;">5.</span><span><strong>Stage-appropriate ambition</strong> — Level 4 across all 19 KPAs is not the goal for a Series A company. The goal is the right processes, at the right level of maturity, for the current stage — and a deliberate plan for evolving them as you scale.</span></li>
          </ul>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>Wikipedia. <a href="https://en.wikipedia.org/wiki/Capability_Maturity_Model" class="citation" target="_blank" rel="noopener">Capability Maturity Model.</a></li>
            <li>CMMI Institute. <a href="https://cmmiinstitute.com/learning/appraisals/levels" class="citation" target="_blank" rel="noopener">CMMI Maturity Levels.</a></li>
            <li>CMMI Institute. (2025). <a href="https://cmmiinstitute.com/getattachment/738104c0-a6f0-4e1c-8bbe-35076b75f36e/CMMI-Technical-Report-Performance-Results_May-2025.pdf" class="citation" target="_blank" rel="noopener">CMMI Technical Report — Performance Results 2025.</a></li>
            <li>Google Cloud / DORA. (2024). <a href="https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report" class="citation" target="_blank" rel="noopener">2024 DORA State of DevOps Report.</a></li>
            <li>DORA. <a href="https://dora.dev/guides/dora-metrics/" class="citation" target="_blank" rel="noopener">DORA Metrics Guide.</a></li>
            <li>SEI, Carnegie Mellon. (1993). <a href="https://www.sei.cmu.edu/documents/1092/1993_005_001_16211.pdf" class="citation" target="_blank" rel="noopener">The Capability Maturity Model for Software, Version 1.1.</a></li>
            <li>McKinsey &amp; Company. (2024). <a href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" class="citation" target="_blank" rel="noopener"><em>The State of AI 2024 (incl. data engineering benchmarks).</em></a> McKinsey Digital. <em>(The "Global Data Engineering Report" is an internal benchmark study; the State of AI 2024 report covers related data maturity findings.)</em></li>
            <li>Stack Overflow. (2024). <a href="https://survey.stackoverflow.co/2024/professional-developers" class="citation" target="_blank" rel="noopener"><em>Developer Survey 2024 — Professional Developers.</em></a> Stack Overflow Research.</li>
          </ol>
        </div>
      </section>

    </div><!-- /main col -->
  </div><!-- /grid -->
</div><!-- /container -->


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
            <a href="https://www.isaacshi.com/essays/dont-code-before-reading-this" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Don't Code Before Reading This</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">A developer's pairing — the culture, craft, and orchestrated chaos of high-performing engineering teams, told through Anthony Bourdain's kitchen.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/cognitive-biases-data-and-decision-making" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Cognitive Biases, Data &amp; Decision Making</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">How Kahneman's System 1 &amp; 2 apply to engineering leadership — making sound maturity assessments under uncertainty without falling into cognitive traps.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with engineering leaders and investors evaluating software development maturity.</div>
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
    <div style="display:grid;grid-template-columns:1fr;gap:14px;" class="art-nav-grid">
      <a href="/thesis/Relational-vs-NoSQL-The-Architects-Dilemma" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">Relational vs. NoSQL: The Architect&#39;s Dilemma</div>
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
