import { Hono } from 'hono'
export const articleNormalizationApp = new Hono()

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
  .metric-card, .phase-card, .industry-card, .nf-card {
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

const PREV_NEXT_STRIP = `
<div class="no-print" style="background:#fff;border-bottom:1px solid #e8f0f8;">
  <div style="max-width:1200px;margin:0 auto;padding:0 32px;height:36px;display:flex;align-items:center;justify-content:space-between;">
    <a href="/thesis/THOR-Text-to-SQL-Engine" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">THOR Text-to-SQL Engine</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/SOC-2-Compliance-for-Data-Driven-SaaS" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">SOC 2 Compliance</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleNormalizationApp.get('/thesis/Database-Normalization-and-Schema-Design', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Database Normalization & Schema Design — Thor ThunderScan Thesis</title>
  <meta property="og:title" content="Database Normalization &amp; Schema Design"/>
  <meta property="og:description" content="Why a properly normalized schema is the load-bearing wall of every successful software application. A deep dive into normal forms, schema pitfalls, and the God Table anti-pattern."/>
  <meta property="og:image" content="${baseUrl}/static/og-normalization.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/Database-Normalization-and-Schema-Design"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-normalization.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #1f2430 0%, #2c3e5a 55%, #3d6494 100%);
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
    .warning-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .danger-box { background: #fff5f5; border-left: 4px solid #e53e3e; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .danger-box .label { color: #c53030; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .oltp-card { background: linear-gradient(135deg,#ebf8ff,#e6fffa); border: 2px solid #bee3f8; border-radius: 0.75rem; padding: 1.5rem; }
    .olap-card { background: linear-gradient(135deg,#f3e8ff,#ffe0e0); border: 2px solid #d6bcfa; border-radius: 0.75rem; padding: 1.5rem; }
    .nf-badge { display: inline-flex; align-items: center; justify-content: center; width: 2.2rem; height: 2.2rem; background: #02203E; color: white; border-radius: 50%; font-size: 0.75rem; font-weight: 800; margin-right: 10px; flex-shrink: 0; }
    .nf-row { display: flex; align-items: flex-start; margin-bottom: 1.25rem; }
    html { scroll-padding-top: 80px; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }
    .checklist li { list-style: none; padding: 0.4rem 0; display: flex; align-items: flex-start; gap: 10px; }
    .checklist li::before { content: "✓"; color: #38a169; font-weight: 800; flex-shrink: 0; }
    .xlist li { list-style: none; padding: 0.4rem 0; display: flex; align-items: flex-start; gap: 10px; }
    .xlist li::before { content: "\u2717"; color: #e53e3e; font-weight: 800; flex-shrink: 0; }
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
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.35);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-layer-group" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">Data Architecture</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">Database Normalization &amp; Schema Design</h1>
        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">Why a Properly Normalized Schema Is the Load-Bearing Wall of Every Successful Software Application</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">April 7, 2025</div>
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
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">

    <!-- ── TABLE OF CONTENTS ── -->
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
        <a href="#executive-summary">Executive Summary</a>
        <a href="#why-normalization">Why Normalization Is Architecture</a>
        <a href="#normal-forms">The Normal Forms, Explained</a>
        <a href="#oltp-vs-olap">OLTP vs. OLAP</a>
        <a href="#referential-integrity">Referential Integrity &amp; Foreign Keys</a>
        <a href="#orphan-data">Orphan Data &amp; Cascading Failures</a>
        <a href="#god-tables">God Tables &amp; Other Anti-Patterns</a>
        <a href="#design-pitfalls">7 Common Design Pitfalls</a>
        <a href="#best-practices">Best Practices Playbook</a>
        <a href="#checklist">Schema Health Checklist</a>
        <a href="#conclusion">Conclusion</a>
      </div>
    </div>

    <!-- ── MAIN CONTENT ── -->
    <div class="lg:col-span-3">

      <!-- EXECUTIVE SUMMARY -->
      <section id="executive-summary" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Executive Summary</h2>
        <p class="leading-relaxed mb-6">Every software application — from a two-table side project to a billion-row enterprise platform — is only as solid as the relational schema beneath it. Poor normalization decisions made in week one routinely surface as catastrophic data inconsistencies, cascading bugs, and multi-year refactoring debts in year three. IBM research estimated that U.S. businesses alone lose <span class="font-bold" style="color:#1B6CA8;">$3.1 trillion annually</span> to poor data quality — and the majority of those losses trace back not to hardware or network failures, but to structural design decisions that were never enforced at the schema level. A <a href="https://www.ibm.com/think/insights/cost-of-poor-data-quality" class="citation" target="_blank" rel="noopener">2025 IBM IBV report</a> confirms the problem is worsening: over a quarter of organizations now estimate losses exceeding $5 million annually due to data quality issues.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The core argument of this article:</p>
          <p>Normalization is not a theoretical exercise from a 1970s textbook. It is the engineering discipline that determines whether your application can grow, whether your data can be trusted, and whether your AI initiatives have a foundation worth building on. The teams that treat schema design as a first-class architectural concern ship faster, debug less, and scale further.</p>
        </div>


        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="metric-card text-center">
            <div class="metric-value">$3.1T</div>
            <div class="text-sm text-gray-600 mt-1">lost annually to poor data quality in the U.S. alone (IBM/Redman, 2016)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">68%</div>
            <div class="text-sm text-gray-600 mt-1">of critical business applications require multi-step transactional integrity to prevent data corruption (Percona, 2024)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">4–10×</div>
            <div class="text-sm text-gray-600 mt-1">more expensive to fix tech debt post-launch than at design time (McKinsey Digital, 2022)</div>
          </div>
        </div>
      </section>

      <!-- WHY NORMALIZATION IS ARCHITECTURE -->
      <section id="why-normalization" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Why Normalization Is Architecture</h2>
        <p class="leading-relaxed mb-4">Edgar F. Codd introduced relational normalization in his landmark 1970 paper <a href="https://dl.acm.org/doi/10.1145/362384.362685" class="citation" target="_blank" rel="noopener">"A Relational Model of Data for Large Shared Data Banks"</a>. His insight was deceptively simple: by organizing data into relations (tables) that follow precise mathematical rules, you eliminate entire classes of anomalies — insert anomalies, update anomalies, and delete anomalies — at the structural level, before a single line of application code is written.</p>

        <p class="leading-relaxed mb-4">Most engineers understand normalization superficially: "don't repeat data." But the deeper principle is about <em>dependency management</em>. Every column in a table should depend on the key, the whole key, and nothing but the key. When that rule breaks down, your database becomes an inconsistency engine — a system that allows true and false to coexist silently.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Three Fundamental Anomalies Normalization Prevents</h3>
          <div class="warning-box" style="margin-bottom:1rem;">
            <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> INSERT ANOMALY</div>
            <p>You cannot record a fact without recording an unrelated fact. Example: you cannot add a new course to your catalog until at least one student enrols — because the course lives inside the student-enrollment table.</p>
          </div>
          <div class="warning-box" style="margin-bottom:1rem;">
            <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> UPDATE ANOMALY</div>
            <p>A single real-world change requires updating multiple rows. If a customer changes their address and it is stored in every order row, you must update dozens of records in perfect unison — or the database becomes inconsistent, with the customer simultaneously having two addresses.</p>
          </div>
          <div class="warning-box">
            <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> DELETE ANOMALY</div>
            <p>Deleting one entity accidentally destroys knowledge about another. Example: deleting the last student enrolled in a course also deletes all metadata about that course — its instructor, credits, and description vanish with the record.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4">These are not edge cases. They are the everyday reality of applications built on under-normalized schemas. ThunderScan detects all three anomaly patterns through static schema analysis — and finds at least one in <strong style="color:#1B6CA8;">over 80% of the production databases it scans</strong>.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;"><i class="fas fa-lightbulb mr-2" style="color:#f59e0b;"></i>First Principles Framing</p>
          <p>Think of your database schema the way a structural engineer thinks about a building's load-bearing walls. You can renovate freely as long as you never cut a load-bearing wall. In databases, the load-bearing walls are your normalization structure and referential constraints. Violate them once, and every subsequent floor you add increases structural risk.</p>
        </div>
      </section>

      <!-- THE NORMAL FORMS -->
      <section id="normal-forms" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The Normal Forms, Explained for Practitioners</h2>
        <p class="leading-relaxed mb-4">Normal forms are progressive levels of schema discipline. Each higher form adds a stricter rule about how columns can depend on each other. In practice, achieving <strong>Third Normal Form (3NF)</strong> is the industry standard for transactional systems, while <strong>Boyce-Codd Normal Form (BCNF)</strong> covers edge cases in tables with multiple candidate keys.</p>

        <div style="margin:2rem 0;">
          <div class="nf-row">
            <span class="nf-badge">1NF</span>
            <div>
              <strong>First Normal Form — Atomic Values</strong>
              <p class="text-gray-600 mt-1 text-sm">Every column contains only atomic (indivisible) values. No repeating groups, no comma-separated lists, no JSON blobs masquerading as columns. Each row is uniquely identifiable by a primary key.</p>
              <div class="danger-box" style="margin-top:0.5rem;padding:0.75rem 1rem;">
                <div class="label">VIOLATION EXAMPLE</div>
                <code style="font-size:0.82rem;">users.roles = "admin,editor,viewer"</code> — storing multiple values in one column breaks 1NF and makes every query that filters by role either wrong or catastrophically slow.
              </div>
            </div>
          </div>

          <div class="nf-row">
            <span class="nf-badge">2NF</span>
            <div>
              <strong>Second Normal Form — No Partial Dependencies</strong>
              <p class="text-gray-600 mt-1 text-sm">Applies to tables with composite primary keys. Every non-key column must depend on the <em>entire</em> composite key, not just part of it. A table with a (order_id, product_id) composite key should not store the product's description — that depends only on product_id, making it a partial dependency.</p>
              <div class="code-block" style="margin-top:0.5rem;">
<span class="cm">-- ✗ VIOLATES 2NF: product_name depends only on product_id, not the full key</span>
<span class="kw">CREATE TABLE</span> order_items (
  order_id      <span class="st">INT</span>,
  product_id    <span class="st">INT</span>,
  product_name  <span class="st">VARCHAR(255)</span>,  <span class="cm">-- partial dependency!</span>
  quantity      <span class="st">INT</span>,
  <span class="kw">PRIMARY KEY</span> (order_id, product_id)
);

<span class="cm">-- ✓ 2NF-compliant: separate the product entity</span>
<span class="kw">CREATE TABLE</span> products (
  product_id    <span class="st">INT PRIMARY KEY</span>,
  product_name  <span class="st">VARCHAR(255) NOT NULL</span>
);
<span class="kw">CREATE TABLE</span> order_items (
  order_id      <span class="st">INT</span>,
  product_id    <span class="st">INT REFERENCES</span> products(product_id),
  quantity      <span class="st">INT NOT NULL</span>,
  <span class="kw">PRIMARY KEY</span> (order_id, product_id)
);</div>
            </div>
          </div>

          <div class="nf-row">
            <span class="nf-badge">3NF</span>
            <div>
              <strong>Third Normal Form — No Transitive Dependencies</strong>
              <p class="text-gray-600 mt-1 text-sm">Every non-key column must depend <em>directly</em> on the primary key, not on another non-key column. If column C depends on column B, which depends on the key A — that transitive dependency (A → B → C) must be broken by moving B and C into their own table.</p>
              <div class="code-block" style="margin-top:0.5rem;">
<span class="cm">-- ✗ VIOLATES 3NF: city depends on zip_code, not on user_id directly</span>
<span class="kw">CREATE TABLE</span> users (
  user_id   <span class="st">INT PRIMARY KEY</span>,
  zip_code  <span class="st">CHAR(5)</span>,
  city      <span class="st">VARCHAR(100)</span>  <span class="cm">-- transitive: user→zip→city</span>
);

<span class="cm">-- ✓ 3NF-compliant</span>
<span class="kw">CREATE TABLE</span> zip_codes (
  zip_code <span class="st">CHAR(5) PRIMARY KEY</span>,
  city     <span class="st">VARCHAR(100) NOT NULL</span>
);
<span class="kw">CREATE TABLE</span> users (
  user_id  <span class="st">INT PRIMARY KEY</span>,
  zip_code <span class="st">CHAR(5) REFERENCES</span> zip_codes(zip_code)
);</div>
            </div>
          </div>

          <div class="nf-row">
            <span class="nf-badge" style="font-size:0.65rem;">BCNF</span>
            <div>
              <strong>Boyce-Codd Normal Form — Every Determinant is a Candidate Key</strong>
              <p class="text-gray-600 mt-1 text-sm">A stricter version of 3NF that handles edge cases with multiple overlapping candidate keys. For every non-trivial functional dependency X → Y, X must be a superkey. In practice, most well-designed 3NF schemas are already BCNF-compliant unless the table has two or more composite candidate keys that share columns.</p>
            </div>
          </div>
        </div>

        <div class="key-point">
          <strong>Practitioner Rule of Thumb:</strong> Aim for 3NF as your baseline. Denormalize <em>deliberately</em> — only for specific, measured performance needs — and document every deviation. Accidental denormalization is technical debt; intentional denormalization with compensating controls is a pragmatic engineering decision.
        </div>
      </section>

      <!-- NATURE IMAGE 1 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(31,36,48,0.11);">
        <img src="/static/img-normalization-1.jpg" alt="Rugged mountain trail — precision underfoot, every step placed with intention" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          Normalization is the bedrock trail of software architecture — unglamorous, disciplined, and the reason nothing collapses under load.
        </p>
      </div>

      <!-- OLTP VS OLAP -->
      <section id="oltp-vs-olap" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">OLTP vs. OLAP: Two Databases, Two Design Philosophies</h2>
        <p class="leading-relaxed mb-4">One of the most consequential and most frequently misunderstood decisions in data architecture is whether you are building a transactional system or an analytical system — because the schema design rules are <em>fundamentally different</em>, and conflating the two is a direct path to a system that does neither job well.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div class="oltp-card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:1rem;">
              <div style="background:#1B6CA8;color:white;border-radius:8px;padding:6px 12px;font-size:0.75rem;font-weight:800;letter-spacing:0.05em;">OLTP</div>
              <span style="font-weight:700;color:#02203E;">Online Transaction Processing</span>
            </div>
            <p class="text-sm text-gray-700 mb-3"><strong>Purpose:</strong> Power the live application. Handle every user action — sign-ups, orders, payments, updates — with low latency and ACID guarantees.</p>
            <ul class="checklist text-sm text-gray-700">
              <li>Highly normalized (3NF or BCNF)</li>
              <li>Optimized for concurrent writes</li>
              <li>Short, targeted transactions</li>
              <li>Row-by-row access patterns</li>
              <li>Indexes on PKs, FKs, lookup columns</li>
              <li>Strong referential integrity (FK constraints)</li>
              <li>Low data volume per query</li>
            </ul>
            <div style="margin-top:1rem;padding:0.75rem;background:rgba(27,108,168,0.07);border-radius:6px;font-size:0.8rem;color:#2c5282;">
              <strong>Examples:</strong> PostgreSQL, MySQL, Oracle, SQL Server — powering e-commerce checkouts, banking transactions, CRM operations, SaaS feature workflows.
            </div>
          </div>

          <div class="olap-card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:1rem;">
              <div style="background:#6b46c1;color:white;border-radius:8px;padding:6px 12px;font-size:0.75rem;font-weight:800;letter-spacing:0.05em;">OLAP</div>
              <span style="font-weight:700;color:#44337a;">Online Analytical Processing</span>
            </div>
            <p class="text-sm text-gray-700 mb-3"><strong>Purpose:</strong> Power business intelligence, reporting, ML feature engineering, and data science. Aggregate across billions of rows to answer strategic questions.</p>
            <ul class="checklist text-sm text-gray-700">
              <li>Intentionally denormalized (star/snowflake schemas)</li>
              <li>Optimized for column-scan reads</li>
              <li>Long-running analytical queries</li>
              <li>Aggregations over millions of rows</li>
              <li>Columnar storage (Parquet, ORC)</li>
              <li>Relaxed FK enforcement for performance</li>
              <li>High data volume per query</li>
            </ul>
            <div style="margin-top:1rem;padding:0.75rem;background:rgba(107,70,193,0.07);border-radius:6px;font-size:0.8rem;color:#44337a;">
              <strong>Examples:</strong> Snowflake, BigQuery, Redshift, ClickHouse — powering executive dashboards, revenue attribution, churn prediction, cohort analysis.
            </div>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">The OLTP vs. OLAP Design Matrix</h3>
          <table>
            <thead>
              <tr><th>Design Dimension</th><th>OLTP</th><th>OLAP</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Schema style</strong></td><td>Normalized (3NF/BCNF)</td><td>Denormalized (Star/Snowflake)</td></tr>
              <tr><td><strong>Primary operations</strong></td><td>INSERT, UPDATE, DELETE</td><td>SELECT, GROUP BY, window functions</td></tr>
              <tr><td><strong>Latency target</strong></td><td>&lt; 10 ms per query</td><td>Seconds to minutes acceptable</td></tr>
              <tr><td><strong>Concurrency model</strong></td><td>Thousands of concurrent users</td><td>Tens of concurrent analysts</td></tr>
              <tr><td><strong>Data freshness</strong></td><td>Real-time, millisecond precision</td><td>Hourly / daily ETL is standard</td></tr>
              <tr><td><strong>Storage format</strong></td><td>Row-oriented (heap files)</td><td>Column-oriented (Parquet, ORC)</td></tr>
              <tr><td><strong>Index strategy</strong></td><td>B-tree on PKs, FKs, filters</td><td>Bitmap, zone maps, bloom filters</td></tr>
              <tr><td><strong>Join style</strong></td><td>Many normalized joins</td><td>Pre-joined wide tables preferred</td></tr>
              <tr><td><strong>Data volume</strong></td><td>GB to low-TB range</td><td>TB to PB range</td></tr>
              <tr><td><strong>Integrity enforcement</strong></td><td>Strict FK + CHECK constraints</td><td>Application-layer or ETL-layer</td></tr>
              <tr><td><strong>History tracking</strong></td><td>Latest state (mutable rows)</td><td>Immutable append-only history</td></tr>
              <tr><td><strong>Failure impact</strong></td><td>User-facing — immediate, visible</td><td>Reporting lag — delayed, reported</td></tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">The Star Schema: OLAP's Answer to Normalization</h3>
          <p class="leading-relaxed mb-3">Where OLTP uses 3NF to eliminate redundancy, OLAP uses the <strong>Star Schema</strong> to deliberately re-introduce controlled redundancy in exchange for query performance. A star schema has one central <em>fact table</em> (containing measurable business events: sales amounts, page views, transactions) surrounded by <em>dimension tables</em> (describing the who, what, where, when of those events).</p>

          <div class="code-block">
<span class="cm">-- OLAP Star Schema: a sales data warehouse</span>
<span class="kw">CREATE TABLE</span> dim_customers (
  customer_key  <span class="st">INT PRIMARY KEY</span>,   <span class="cm">-- surrogate key</span>
  customer_id   <span class="st">VARCHAR(36)</span>,         <span class="cm">-- natural key from OLTP</span>
  full_name     <span class="st">VARCHAR(200)</span>,
  country       <span class="st">VARCHAR(100)</span>,
  segment       <span class="st">VARCHAR(50)</span>           <span class="cm">-- denormalized for fast GROUP BY</span>
);

<span class="kw">CREATE TABLE</span> dim_products (
  product_key   <span class="st">INT PRIMARY KEY</span>,
  product_id    <span class="st">VARCHAR(36)</span>,
  product_name  <span class="st">VARCHAR(255)</span>,
  category      <span class="st">VARCHAR(100)</span>,         <span class="cm">-- denormalized from category table</span>
  brand         <span class="st">VARCHAR(100)</span>
);

<span class="kw">CREATE TABLE</span> dim_dates (
  date_key      <span class="st">INT PRIMARY KEY</span>,
  full_date     <span class="st">DATE</span>,
  year          <span class="st">INT</span>,
  quarter       <span class="st">INT</span>,
  month         <span class="st">INT</span>,
  week_of_year  <span class="st">INT</span>,
  is_holiday    <span class="st">BOOLEAN</span>
);

<span class="cm">-- The fact table: one row per business event</span>
<span class="kw">CREATE TABLE</span> fact_sales (
  sale_key      <span class="st">BIGINT PRIMARY KEY</span>,
  customer_key  <span class="st">INT REFERENCES</span> dim_customers,
  product_key   <span class="st">INT REFERENCES</span> dim_products,
  date_key      <span class="st">INT REFERENCES</span> dim_dates,
  amount        <span class="st">NUMERIC(12,2)</span>,
  quantity      <span class="st">INT</span>,
  discount_pct  <span class="st">NUMERIC(5,2)</span>
);</div>

          <div class="success-box">
            <div class="label"><i class="fas fa-check-circle mr-1"></i> WHY THIS WORKS FOR OLAP</div>
            <p>Analysts can query <code>SELECT country, SUM(amount) FROM fact_sales JOIN dim_customers USING (customer_key) GROUP BY country</code> in seconds because the country is pre-joined into the dimension, avoiding runtime joins across normalized geography tables. The denormalization cost (storage) is worth the analytical gain.</p>
          </div>
        </div>

        <div class="warning-box">
          <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> THE CRITICAL MISTAKE: MIXING OLTP AND OLAP WORKLOADS</div>
          <p>Running analytical queries directly against your production OLTP database is one of the most common and most expensive operational mistakes in B2B SaaS. A single <code>SELECT COUNT(*) FROM events GROUP BY user_id</code> that scans 50M rows can lock pages, spike CPU to 100%, and cause timeouts for every active user — all from one analyst's ad-hoc report. The correct architecture is a separate data warehouse (Snowflake, BigQuery, Redshift) fed by a CDC pipeline from OLTP, keeping both systems optimized for their intended workloads.</p>
        </div>
      </section>

      <!-- REFERENTIAL INTEGRITY -->
      <section id="referential-integrity" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Referential Integrity &amp; Foreign Key Dependencies</h2>
        <p class="leading-relaxed mb-4">Referential integrity is the guarantee that every foreign key value in one table corresponds to an existing row in the referenced table. It is the database's equivalent of a contract: if an order references customer_id = 42, then a customer with id = 42 must exist. Without this contract, your data is a legal fiction — a set of claims that may or may not correspond to reality.</p>

        <p class="leading-relaxed mb-4">Shockingly, a large fraction of production systems — particularly those built rapidly in early startup stages or migrated from NoSQL — operate without foreign key constraints. Developers disable them for "performance" or "flexibility," not realizing they are trading away the foundation of data reliability for a marginal write throughput gain.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div class="success-box" style="margin:0;">
            <div class="label"><i class="fas fa-shield-alt mr-1"></i> WITH FK CONSTRAINTS</div>
            <ul class="text-sm mt-2" style="padding-left:1rem;line-height:2;">
              <li>✓ Database rejects invalid references at insert time</li>
              <li>✓ Cascading deletes/nulls handled automatically</li>
              <li>✓ Query optimiser can exploit FK for join planning</li>
              <li>✓ Self-documenting schema relationships</li>
              <li>✓ AI tools can auto-infer entity relationships</li>
            </ul>
          </div>
          <div class="danger-box" style="margin:0;">
            <div class="label"><i class="fas fa-times-circle mr-1"></i> WITHOUT FK CONSTRAINTS</div>
            <ul class="text-sm mt-2" style="padding-left:1rem;line-height:2;">
              <li>✗ Silent orphan row accumulation over months</li>
              <li>✗ Application logic must manually enforce integrity</li>
              <li>✗ Bugs in one service corrupt another service's view</li>
              <li>✗ Impossible to reason about data correctness</li>
              <li>✗ AI models trained on corrupted relationship data</li>
            </ul>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">Foreign Key Cascade Strategies</h3>
          <p class="leading-relaxed mb-3">When you delete or update a parent row, the database must decide what to do with child rows that reference it. PostgreSQL (and most RDBMS) offer four strategies, each with distinct semantics:</p>
          <table>
            <thead><tr><th>Strategy</th><th>ON DELETE / ON UPDATE</th><th>Best Used When</th><th>Risk</th></tr></thead>
            <tbody>
              <tr><td><code>CASCADE</code></td><td>Deletes / updates children automatically</td><td>Children have no independent existence (order_items → orders)</td><td>Accidental mass deletion if a parent is deleted without warning</td></tr>
              <tr><td><code>SET NULL</code></td><td>Sets FK column to NULL in children</td><td>Children may exist independently (posts → deleted users)</td><td>Requires FK column to be nullable; must handle NULLs in queries</td></tr>
              <tr><td><code>RESTRICT</code></td><td>Prevents deletion if children exist</td><td>Hard business rule — a company with employees cannot be deleted</td><td>Can frustrate UX if user-facing; must present clear error</td></tr>
              <tr><td><code>SET DEFAULT</code></td><td>Sets FK to column's default value</td><td>Reassigning orphans to a "system" or "unknown" entity</td><td>Default must reference a valid parent; easy to get wrong</td></tr>
            </tbody>
          </table>

          <div class="code-block">
<span class="cm">-- Well-designed referential integrity with explicit cascade strategy</span>
<span class="kw">CREATE TABLE</span> organizations (
  id          <span class="st">UUID DEFAULT gen_random_uuid() PRIMARY KEY</span>,
  name        <span class="st">TEXT NOT NULL</span>,
  created_at  <span class="st">TIMESTAMPTZ DEFAULT now()</span>
);

<span class="kw">CREATE TABLE</span> users (
  id              <span class="st">UUID DEFAULT gen_random_uuid() PRIMARY KEY</span>,
  organization_id <span class="st">UUID NOT NULL</span>
    <span class="kw">REFERENCES</span> organizations(id) <span class="kw">ON DELETE RESTRICT</span>,
  email           <span class="st">TEXT UNIQUE NOT NULL</span>,
  created_at      <span class="st">TIMESTAMPTZ DEFAULT now()</span>
);

<span class="kw">CREATE TABLE</span> audit_logs (
  id         <span class="st">BIGSERIAL PRIMARY KEY</span>,
  user_id    <span class="st">UUID</span>
    <span class="kw">REFERENCES</span> users(id) <span class="kw">ON DELETE SET NULL</span>,  <span class="cm">-- preserve logs even after user deletion</span>
  action     <span class="st">TEXT NOT NULL</span>,
  created_at <span class="st">TIMESTAMPTZ DEFAULT now()</span>
);

<span class="kw">CREATE TABLE</span> orders (
  id          <span class="st">UUID DEFAULT gen_random_uuid() PRIMARY KEY</span>,
  user_id     <span class="st">UUID NOT NULL</span>
    <span class="kw">REFERENCES</span> users(id) <span class="kw">ON DELETE RESTRICT</span>,
  created_at  <span class="st">TIMESTAMPTZ DEFAULT now()</span>
);

<span class="kw">CREATE TABLE</span> order_items (
  id         <span class="st">BIGSERIAL PRIMARY KEY</span>,
  order_id   <span class="st">UUID NOT NULL</span>
    <span class="kw">REFERENCES</span> orders(id) <span class="kw">ON DELETE CASCADE</span>,   <span class="cm">-- items die with the order</span>
  product_id <span class="st">UUID NOT NULL</span>
    <span class="kw">REFERENCES</span> products(id) <span class="kw">ON DELETE RESTRICT</span>,
  quantity   <span class="st">INT NOT NULL CHECK (quantity &gt; 0)</span>
);</div>
        </div>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;"><i class="fas fa-balance-scale mr-2" style="color:#1B6CA8;"></i>The "FK Kills Performance" Myth</p>
          <p>The most common objection to foreign keys is that they slow down writes. In modern PostgreSQL (v14+) and MySQL (v8.0+), a well-indexed foreign key costs approximately <strong>1–3% write overhead</strong>. The integrity guarantee it provides is worth orders of magnitude more in avoided debugging time, data recovery costs, and audit compliance. The only valid reason to defer FK enforcement is during bulk-load operations — and even then, constraints should be re-enabled and validated immediately after the load completes.</p>
        </div>
      </section>

      <!-- ORPHAN DATA -->
      <section id="orphan-data" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Orphan Data &amp; Cascading Failures</h2>
        <p class="leading-relaxed mb-4">An <strong>orphan row</strong> is a record whose foreign key references a parent that no longer exists. It is a ghost: present in the database, but referring to nothing real. Orphan data is the single most common data corruption pattern ThunderScan detects — and it is almost always invisible until it causes a customer-facing failure or an audit exception.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">How Orphans Are Born</h3>
          <p class="leading-relaxed mb-3">Orphan rows accumulate through predictable failure modes:</p>
          <table>
            <thead><tr><th>Root Cause</th><th>Mechanism</th><th>Typical Scale of Orphans</th></tr></thead>
            <tbody>
              <tr><td>No FK constraint</td><td>Application deletes parent but forgets children; or two services act on the same data independently</td><td>Often millions of rows over months</td></tr>
              <tr><td>Async microservices</td><td>Service A deletes a user; Service B still creates records for that user_id before receiving the event</td><td>Dozens to thousands per incident</td></tr>
              <tr><td>Migration scripts</td><td>Data migrations that copy parent records without copying children, or vice versa</td><td>Thousands to millions in one event</td></tr>
              <tr><td>Soft delete inconsistency</td><td>"Deleted" parent still has children that queries exclude, but reports still count</td><td>Entire child tables affected</td></tr>
              <tr><td>Multi-tenancy bugs</td><td>Tenant isolation failure: records created under tenant A reference parent rows under tenant B</td><td>Scattered, hard to detect</td></tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Real-World Consequences of Orphan Data</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div class="metric-card" style="border-color:#fc8181;">
              <div style="color:#e53e3e;font-size:1.5rem;font-weight:800;">NPE</div>
              <div class="text-sm text-gray-600 mt-1">Null pointer exceptions when application code dereferences a parent that no longer exists</div>
            </div>
            <div class="metric-card" style="border-color:#f6ad55;">
              <div style="color:#d97706;font-size:1.5rem;font-weight:800;">$$$</div>
              <div class="text-sm text-gray-600 mt-1">Billing discrepancies when orphaned subscription records produce invoices for deleted users</div>
            </div>
            <div class="metric-card" style="border-color:#fc8181;">
              <div style="color:#e53e3e;font-size:1.5rem;font-weight:800;">GDPR</div>
              <div class="text-sm text-gray-600 mt-1">Compliance violations when "deleted" users' data persists in orphaned child tables after an erasure request</div>
            </div>
          </div>
          <p class="leading-relaxed mb-3">Beyond application errors, orphan data is a <strong>GDPR Article 17 ("Right to Erasure") time bomb</strong>. When a user requests deletion, the naive implementation deletes the user row. Without cascades or compensating cleanup logic, every order, session, event, comment, and audit log referencing that user_id remains intact — a directly linked personal data set that is now legally required to be gone but physically still present.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Detecting and Eliminating Existing Orphans</h3>
          <div class="code-block">
<span class="cm">-- Detect orphan order_items where the parent order was deleted</span>
<span class="kw">SELECT</span> oi.id, oi.order_id, oi.product_id
<span class="kw">FROM</span>   order_items oi
<span class="kw">LEFT JOIN</span> orders o <span class="kw">ON</span> o.id = oi.order_id
<span class="kw">WHERE</span>  o.id <span class="kw">IS NULL</span>;

<span class="cm">-- Detect orphan audit_logs where the user was hard-deleted</span>
<span class="kw">SELECT</span> al.id, al.user_id, al.action, al.created_at
<span class="kw">FROM</span>   audit_logs al
<span class="kw">LEFT JOIN</span> users u <span class="kw">ON</span> u.id = al.user_id
<span class="kw">WHERE</span>  al.user_id <span class="kw">IS NOT NULL</span>  <span class="cm">-- intentionally set NULLs are OK</span>
  <span class="kw">AND</span>  u.id <span class="kw">IS NULL</span>;             <span class="cm">-- but broken references are not</span>

<span class="cm">-- Remediate: archive orphans before deleting (never delete without archiving)</span>
<span class="kw">INSERT INTO</span> orphan_archive
  <span class="kw">SELECT</span> 'order_items' <span class="kw">AS</span> source_table, id::text, now()
  <span class="kw">FROM</span> order_items
  <span class="kw">WHERE</span> order_id <span class="kw">NOT IN</span> (<span class="kw">SELECT</span> id <span class="kw">FROM</span> orders);</div>
        </div>

        <div class="warning-box">
          <div class="label"><i class="fas fa-exclamation-triangle mr-1"></i> SOFT DELETE TRAP</div>
          <p>Implementing soft deletes via a <code>deleted_at TIMESTAMPTZ</code> column solves the orphan problem only if <em>every query that filters parents</em> also propagates the <code>WHERE deleted_at IS NULL</code> condition to the children. The most common mistake is filtering out soft-deleted parents in application code while leaving their children visible, creating "zombie" child records that appear active but belong to deleted entities. Use database views or row-level security policies to enforce soft-delete filtering at the database layer, not the application layer.</p>
        </div>
      </section>

      <!-- NATURE IMAGE 2 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(31,36,48,0.11);">
        <img src="/static/img-normalization-2.jpg" alt="Still mountain lake at dawn — calm, ordered, every reflection in its right place" style="width:100%;height:320px;object-fit:cover;display:block;"/>

      </div>

      <!-- GOD TABLES & ANTI-PATTERNS -->
      <section id="god-tables" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">God Tables &amp; the Anti-Pattern Taxonomy</h2>
        <p class="leading-relaxed mb-4">A <strong>God Table</strong> is a single database table that has grown — through years of feature additions, misplaced convenience, and unreviewed migrations — to own dozens or hundreds of columns, represent multiple distinct entities, and serve as the catch-all home for data that has nowhere better to go. It is the database equivalent of a God Object in object-oriented programming: a single class that knows too much and does too much.</p>

        <div class="danger-box">
          <div class="label"><i class="fas fa-skull-crossbones mr-1"></i> THE GOD TABLE IN THE WILD</div>
          <p>ThunderScan regularly encounters tables with 80–200+ columns in production SaaS databases. One common variant: a <code>users</code> table that contains not just user identity, but also billing address, Stripe subscription state, Salesforce CRM ID, last login device fingerprint, product feature flags, gamification points, email notification preferences, and A/B test cohort assignments — all in a single 120-column table. This table is queried by every feature, indexed in 40 different ways, and impossible to change without a full regression suite.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">Why God Tables Form</h3>
          <p class="leading-relaxed mb-3">God tables do not appear overnight. They grow through predictable engineering shortcuts:</p>
          <table>
            <thead><tr><th>Growth Pattern</th><th>How It Happens</th><th>Long-Term Cost</th></tr></thead>
            <tbody>
              <tr><td><strong>Feature Gravity</strong></td><td>"Users already exist, let's add the new column to users"</td><td>Table lock contention on every schema change</td></tr>
              <tr><td><strong>Migration Laziness</strong></td><td>Adding nullable columns is easier than creating a new table</td><td>Most queries fetch columns they don't need</td></tr>
              <tr><td><strong>No Schema Review</strong></td><td>PRs add columns without architectural oversight</td><td>No clear entity boundary; impossible to test in isolation</td></tr>
              <tr><td><strong>Copy-Paste Seeding</strong></td><td>A wide seed CSV is imported and the columns become permanent</td><td>Structural redundancy with no owner</td></tr>
              <tr><td><strong>NoSQL Migration</strong></td><td>MongoDB document with 60 fields is naively mapped to a 60-column table</td><td>Entire document loaded for every access pattern</td></tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">Decomposing a God Table</h3>
          <p class="leading-relaxed mb-3">The remedy is entity extraction: identify distinct <em>concerns</em> within the God Table and decompose them into separate tables connected by a shared primary key (1-to-1 relationship). This is called <strong>vertical partitioning</strong>.</p>
          <div class="code-block">
<span class="cm">-- ✗ God Table: 'users' with 80+ columns covering five distinct concerns</span>
<span class="cm">-- users (id, email, ..., stripe_customer_id, stripe_subscription_status,</span>
<span class="cm">--        salesforce_lead_id, billing_address_line1, ..., feature_flag_dark_mode,</span>
<span class="cm">--        feature_flag_ai_assistant, notification_email, notification_slack, ...)</span>

<span class="cm">-- ✓ Decomposed into single-responsibility tables</span>
<span class="kw">CREATE TABLE</span> users (              <span class="cm">-- identity only</span>
  id         <span class="st">UUID PRIMARY KEY</span>,
  email      <span class="st">TEXT UNIQUE NOT NULL</span>,
  created_at <span class="st">TIMESTAMPTZ DEFAULT now()</span>
);

<span class="kw">CREATE TABLE</span> user_billing (       <span class="cm">-- billing concern</span>
  user_id              <span class="st">UUID PRIMARY KEY REFERENCES</span> users(id) <span class="kw">ON DELETE CASCADE</span>,
  stripe_customer_id   <span class="st">TEXT</span>,
  stripe_subscription  <span class="st">TEXT</span>,
  billing_address      <span class="st">JSONB</span>
);

<span class="kw">CREATE TABLE</span> user_crm (           <span class="cm">-- CRM integration</span>
  user_id           <span class="st">UUID PRIMARY KEY REFERENCES</span> users(id) <span class="kw">ON DELETE CASCADE</span>,
  salesforce_lead_id <span class="st">TEXT</span>,
  hubspot_contact_id <span class="st">TEXT</span>
);

<span class="kw">CREATE TABLE</span> user_feature_flags ( <span class="cm">-- feature flags: one row per flag</span>
  user_id    <span class="st">UUID NOT NULL REFERENCES</span> users(id) <span class="kw">ON DELETE CASCADE</span>,
  flag_name  <span class="st">TEXT NOT NULL</span>,
  enabled    <span class="st">BOOLEAN NOT NULL DEFAULT false</span>,
  <span class="kw">PRIMARY KEY</span> (user_id, flag_name)
);

<span class="kw">CREATE TABLE</span> user_notifications (  <span class="cm">-- notification preferences</span>
  user_id  <span class="st">UUID PRIMARY KEY REFERENCES</span> users(id) <span class="kw">ON DELETE CASCADE</span>,
  email    <span class="st">BOOLEAN NOT NULL DEFAULT true</span>,
  slack    <span class="st">BOOLEAN NOT NULL DEFAULT false</span>,
  webhook  <span class="st">TEXT</span>
);</div>
          <div class="success-box">
            <div class="label"><i class="fas fa-check-circle mr-1"></i> BENEFITS OF DECOMPOSITION</div>
            <p>Each table now has a single owner and a single reason to change. Feature flag changes never lock the billing table. Billing schema changes are isolated from identity. Queries fetch only what they need. New engineers can understand each table in isolation. And AI tools can accurately classify entity types — a prerequisite for any LLM-powered schema analysis or feature engineering pipeline.</p>
          </div>
        </div>
      </section>

      <!-- 7 DESIGN PITFALLS -->
      <section id="design-pitfalls" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">7 Common Schema Design Pitfalls</h2>
        <p class="leading-relaxed mb-6">Beyond God Tables, ThunderScan detects a consistent taxonomy of seven schema design failures across production databases. Each one has a precise cause, a detectable signature, and a corrective action.</p>

        <div style="counter-reset: pitfall-counter;">

          <!-- Pitfall 1 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">1</span>
              <strong class="text-lg">Using VARCHAR(255) Everywhere</strong>
              <span class="pattern-badge">Type Laziness</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">Defaulting every text column to <code>VARCHAR(255)</code> is a cargo-cult habit inherited from MySQL's era when varchar length affected storage. In PostgreSQL, it has negligible storage impact — but it communicates nothing about the domain, prevents constraint-based validation, and signals that no one thought carefully about the data model. Use <code>TEXT</code> for unconstrained strings and appropriate CHECK constraints or ENUM types for domain-constrained values.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Use <code>EMAIL TEXT CHECK (email ~* '^[^@]+@[^@]+$')</code>, <code>status TEXT CHECK (status IN ('active','inactive','pending'))</code>, and domain-specific lengths like <code>phone_e164 VARCHAR(16)</code> where the constraint is meaningful.
            </div>
          </div>

          <!-- Pitfall 2 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">2</span>
              <strong class="text-lg">Storing Flags as Separate Boolean Columns</strong>
              <span class="pattern-badge">Schema Sprawl</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">A table with <code>is_admin, is_verified, is_beta_user, is_churned, is_trial, has_mobile_app</code> as separate boolean columns will need a schema migration every time a new state is added. This pattern leads directly to 200-column God Tables. Instead, use a separate flags/features table (as shown above) or a JSONB column for dynamic flags, depending on whether you need to query by flag.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Use <code>user_feature_flags (user_id, flag_name, enabled, granted_at)</code> for queryable flags, or <code>metadata JSONB</code> for non-queryable attributes that are only read in aggregate.
            </div>
          </div>

          <!-- Pitfall 3 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">3</span>
              <strong class="text-lg">Using Integer Auto-Increment PKs Across Microservices</strong>
              <span class="pattern-badge">Distributed Systems Trap</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">Sequential integer primary keys expose your data volume to competitors (a new order with id=10043 implies your previous order was 10042 — revealing business metrics). More critically, in a distributed system or microservices architecture, sequential integers from two databases will collide. Use <code>UUID</code> (v4 for randomness, v7 for time-ordered) or <code>ULID</code> as primary keys for any entity that crosses service boundaries.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              <code>id UUID DEFAULT gen_random_uuid() PRIMARY KEY</code> in PostgreSQL 13+. For time-ordered UUIDs (better index performance), use UUIDv7 via a custom function or the <code>pg_uuidv7</code> extension.
            </div>
          </div>

          <!-- Pitfall 4 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">4</span>
              <strong class="text-lg">Storing Derived Data as Columns</strong>
              <span class="pattern-badge">Computed State Problem</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">Columns like <code>total_orders INT</code> on a <code>users</code> table are derived from counting the <code>orders</code> table. Unless there is a measured performance reason and a rigorous update strategy, storing computed aggregates is an update anomaly waiting to happen. The count column drifts from reality the moment any insert or delete bypasses the update logic — which happens inevitably via migrations, backfills, or direct SQL access.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Use SQL views, materialized views (refreshed on a schedule), or application-layer caching (Redis) for aggregates. Only store derived data in the base table when a generated column (<code>GENERATED ALWAYS AS</code>) or a trigger with a comprehensive test suite can guarantee correctness.
            </div>
          </div>

          <!-- Pitfall 5 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">5</span>
              <strong class="text-lg">Polymorphic Foreign Keys (EAV Pattern)</strong>
              <span class="pattern-badge">False Flexibility</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">The Entity-Attribute-Value (EAV) pattern and its cousin, the polymorphic association (a <code>parent_type TEXT, parent_id UUID</code> pair as a "foreign key" to any table), are attempts to build schema flexibility that instead build query complexity and destroy referential integrity. You cannot create a database-level FK constraint on a polymorphic parent. You lose all type safety, index efficiency, and query planner optimisation.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Use table inheritance, JSONB columns for dynamic attributes, or explicit join tables per entity type (<code>post_comments, video_comments</code> instead of a polymorphic <code>comments</code> table). For truly dynamic schemas, consider JSONB with GIN indexes over the EAV pattern.
            </div>
          </div>

          <!-- Pitfall 6 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">6</span>
              <strong class="text-lg">Missing Created/Updated Timestamps</strong>
              <span class="pattern-badge">Temporal Blindness</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">A table without <code>created_at</code> and <code>updated_at</code> is an analytical dead end. You cannot answer "how many users signed up last week?", "which records changed since my last sync?", or "what was the state of this entity at time T?" These columns cost nothing to add at creation and are extraordinarily expensive to reconstruct from audit logs or WAL after the fact.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Make <code>created_at TIMESTAMPTZ DEFAULT now() NOT NULL</code> and <code>updated_at TIMESTAMPTZ DEFAULT now() NOT NULL</code> mandatory in every table's base definition. Enforce <code>updated_at</code> via a trigger or an ORM lifecycle hook — never trust application code alone.
            </div>
          </div>

          <!-- Pitfall 7 -->
          <div class="metric-card" style="margin-bottom:1.5rem;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem;">
              <span class="nf-badge" style="background:#e53e3e;width:2rem;height:2rem;font-size:0.85rem;">7</span>
              <strong class="text-lg">Case-Insensitive String Lookups Without Proper Collation</strong>
              <span class="pattern-badge">Silent Data Duplication</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">Without explicit collation or normalization, <code>user@Example.COM</code> and <code>user@example.com</code> are treated as different email addresses by a UNIQUE constraint in most databases. This creates duplicate accounts, broken login flows, and compliance issues. Similarly, names stored with inconsistent casing prevent meaningful deduplication and create AI training noise.</p>
            <div class="warning-box" style="margin:0;padding:0.75rem 1rem;">
              <div class="label">FIX</div>
              Normalize at insert time: store emails as <code>LOWER(TRIM(email))</code>. For case-insensitive unique constraints in PostgreSQL, use <code>CREATE UNIQUE INDEX ON users (LOWER(email))</code>. For full case-insensitive collation, use the <code>citext</code> extension.
            </div>
          </div>

        </div>
      </section>

      <!-- BEST PRACTICES PLAYBOOK -->
      <section id="best-practices" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Best Practices Playbook</h2>
        <p class="leading-relaxed mb-6">The following practices represent the distilled engineering standard for production relational schema design — the habits that differentiate teams that scale cleanly from those that spend their third year rewriting their data model.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 class="text-lg font-bold mb-3" style="color:#02203E;"><i class="fas fa-shield-alt mr-2" style="color:#1B6CA8;"></i>Schema Integrity Rules</h3>
            <ul class="checklist text-sm text-gray-700">
              <li>Enforce all FKs at the database level, not application level</li>
              <li>Use NOT NULL as the default; nullable columns require explicit justification</li>
              <li>Add CHECK constraints for domain-restricted values (status, type enums)</li>
              <li>Never allow application writes to bypass constraints via raw SQL without review</li>
              <li>Test cascade strategies in staging before deploying to production</li>
              <li>Audit FK coverage as part of every database review cycle</li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-3" style="color:#02203E;"><i class="fas fa-sitemap mr-2" style="color:#1B6CA8;"></i>Entity Design Rules</h3>
            <ul class="checklist text-sm text-gray-700">
              <li>One table = one entity = one business concept</li>
              <li>Tables with &gt; 30 columns are candidates for vertical decomposition</li>
              <li>Never co-locate billing, identity, and preferences in one table</li>
              <li>Use junction tables for many-to-many relationships — never comma-separated IDs</li>
              <li>Separate mutable state from immutable event history</li>
              <li>Use UUID/ULIDs for cross-service entities; BIGSERIAL for internal-only tables</li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-3" style="color:#02203E;"><i class="fas fa-code-branch mr-2" style="color:#1B6CA8;"></i>Migration &amp; Change Management</h3>
            <ul class="checklist text-sm text-gray-700">
              <li>Every schema change goes through a migration file — never hand-edit production</li>
              <li>Add columns as nullable, then backfill, then add NOT NULL constraint</li>
              <li>Use concurrent index creation (<code>CREATE INDEX CONCURRENTLY</code>) to avoid locks</li>
              <li>Test migrations on a production-sized data clone before deployment</li>
              <li>Keep a rollback migration for every forward migration</li>
              <li>Review migration PRs with the same rigour as application code PRs</li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-3" style="color:#02203E;"><i class="fas fa-tachometer-alt mr-2" style="color:#1B6CA8;"></i>Performance Without Compromising Integrity</h3>
            <ul class="checklist text-sm text-gray-700">
              <li>Profile before denormalizing — most "slow joins" are actually missing indexes</li>
              <li>Use materialized views for expensive aggregations, not derived columns</li>
              <li>Separate OLAP workloads to a replica or dedicated warehouse — never run analytics on OLTP primary</li>
              <li>Use partial indexes for high-selectivity filters (WHERE deleted_at IS NULL)</li>
              <li>Partition large tables by date range, not by adding columns</li>
              <li>Document every intentional denormalization with a comment and a Jira link</li>
            </ul>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-4">The Base Table Template Every Table Should Start From</h3>
          <div class="code-block">
<span class="cm">-- Every table in your schema should begin with this foundation</span>
<span class="kw">CREATE TABLE</span> entities (
  <span class="cm">-- Identity: use UUID for cross-service entities</span>
  id              <span class="st">UUID DEFAULT gen_random_uuid() PRIMARY KEY</span>,

  <span class="cm">-- Multi-tenancy: always scope to an organization if applicable</span>
  organization_id <span class="st">UUID NOT NULL</span>
    <span class="kw">REFERENCES</span> organizations(id) <span class="kw">ON DELETE RESTRICT</span>,

  <span class="cm">-- Domain columns go here — typed precisely, constrained explicitly</span>
  name            <span class="st">TEXT NOT NULL CHECK (length(trim(name)) &gt; 0)</span>,
  status          <span class="st">TEXT NOT NULL DEFAULT 'active'</span>
    <span class="kw">CHECK</span> (status <span class="kw">IN</span> (<span class="st">'active'</span>, <span class="st">'inactive'</span>, <span class="st">'archived'</span>)),

  <span class="cm">-- Audit columns: mandatory on every table</span>
  created_by      <span class="st">UUID REFERENCES</span> users(id) <span class="kw">ON DELETE SET NULL</span>,
  created_at      <span class="st">TIMESTAMPTZ NOT NULL DEFAULT now()</span>,
  updated_at      <span class="st">TIMESTAMPTZ NOT NULL DEFAULT now()</span>,

  <span class="cm">-- Soft delete: use when hard deletes would create orphan risk</span>
  deleted_at      <span class="st">TIMESTAMPTZ</span>   <span class="cm">-- NULL = not deleted</span>
);

<span class="cm">-- Always index the FK columns and the soft-delete filter</span>
<span class="kw">CREATE INDEX</span> idx_entities_org
  <span class="kw">ON</span> entities(organization_id)
  <span class="kw">WHERE</span> deleted_at <span class="kw">IS NULL</span>;

<span class="cm">-- Auto-update updated_at on every write</span>
<span class="kw">CREATE OR REPLACE FUNCTION</span> <span class="fn">touch_updated_at</span>()
<span class="kw">RETURNS TRIGGER AS</span> $$
<span class="kw">BEGIN</span>
  NEW.updated_at = now();
  <span class="kw">RETURN NEW</span>;
<span class="kw">END</span>;
$$ <span class="kw">LANGUAGE</span> plpgsql;

<span class="kw">CREATE TRIGGER</span> trg_entities_updated_at
<span class="kw">BEFORE UPDATE ON</span> entities
<span class="kw">FOR EACH ROW EXECUTE FUNCTION</span> <span class="fn">touch_updated_at</span>();</div>
        </div>
      </section>

      <!-- SCHEMA HEALTH CHECKLIST -->
      <section id="checklist" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Schema Health Checklist</h2>
        <p class="leading-relaxed mb-6">Use this checklist as a pre-launch gate and a quarterly schema review framework. ThunderScan runs the equivalent of this checklist automatically across your full production schema.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div style="background:#f0fff4;border:1px solid #c6f6d5;border-radius:0.75rem;padding:1.5rem;">
            <h4 style="color:#276749;font-weight:700;margin-bottom:1rem;"><i class="fas fa-lock mr-2"></i>Integrity Gates</h4>
            <ul class="checklist text-sm text-gray-700">
              <li>All FK relationships enforced at DB level</li>
              <li>No tables with zero foreign keys (except root entities)</li>
              <li>All FK columns have a supporting index</li>
              <li>Cascade strategies explicitly documented</li>
              <li>Zero orphan rows (validated by LEFT JOIN check)</li>
              <li>CHECK constraints on all status/type columns</li>
              <li>UNIQUE constraints on natural keys (email, slug)</li>
            </ul>
          </div>

          <div style="background:#ebf8ff;border:1px solid #bee3f8;border-radius:0.75rem;padding:1.5rem;">
            <h4 style="color:#2c5282;font-weight:700;margin-bottom:1rem;"><i class="fas fa-table mr-2"></i>Normalization Gates</h4>
            <ul class="checklist text-sm text-gray-700">
              <li>No table exceeds 30 columns without explicit justification</li>
              <li>No comma-separated values in any column</li>
              <li>No repeated column groups (col1, col2, col3 for same concept)</li>
              <li>All many-to-many relationships use junction tables</li>
              <li>No polymorphic FKs without compensating design</li>
              <li>Boolean flag columns (3+) extracted to flag table</li>
              <li>No derived/computed columns without trigger or generated column</li>
            </ul>
          </div>

          <div style="background:#fffbeb;border:1px solid #fbd38d;border-radius:0.75rem;padding:1.5rem;">
            <h4 style="color:#92400e;font-weight:700;margin-bottom:1rem;"><i class="fas fa-clock mr-2"></i>Temporal &amp; Audit Gates</h4>
            <ul class="checklist text-sm text-gray-700">
              <li>Every table has created_at TIMESTAMPTZ NOT NULL</li>
              <li>Every mutable table has updated_at with trigger</li>
              <li>Soft-delete pattern uses deleted_at (not is_deleted boolean)</li>
              <li>Soft-delete filter enforced at DB layer (view or RLS)</li>
              <li>Audit log table present for regulated entities</li>
              <li>No DATETIME without timezone (always TIMESTAMPTZ)</li>
            </ul>
          </div>

          <div style="background:#fff5f5;border:1px solid #fed7d7;border-radius:0.75rem;padding:1.5rem;">
            <h4 style="color:#9b2c2c;font-weight:700;margin-bottom:1rem;"><i class="fas fa-tachometer-alt mr-2"></i>Performance Gates</h4>
            <ul class="checklist text-sm text-gray-700">
              <li>No analytical queries running against OLTP primary</li>
              <li>All high-selectivity WHERE filters have a supporting index</li>
              <li>No unused indexes (wasted write overhead)</li>
              <li>Partial indexes used for filtered access patterns</li>
              <li>Large tables (&gt;10M rows) have a partition strategy</li>
              <li>No sequential scans on production tables &gt;100K rows</li>
            </ul>
          </div>

        </div>
      </section>

      <!-- CONCLUSION -->
      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Conclusion</h2>
        <p class="leading-relaxed mb-4">Database normalization is not a theoretical formalism that engineers graduate beyond once they have shipped a production system. It is the ongoing discipline that determines whether your application accumulates data debt or data capital. Every orphan row is a broken promise to a user. Every God Table is a tax levied on every engineer who touches the codebase. Every missing foreign key is an integrity guarantee that does not exist — only an assumption that the application will compensate.</p>

        <p class="leading-relaxed mb-4">The teams that treat schema design with the same rigour they apply to API design, system architecture, and security posture are the teams that can iterate faster in year three than in year one — because their data model remains a firm foundation rather than a shifting floor. Conversely, the teams that treat the database as a simple persistence layer, adding columns wherever convenient, disabling constraints for speed, and deferring normalization to "later" are the teams that spend years three through five rewriting instead of building.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-3" style="color:#02203E;">The Four Principles to Take Away</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span style="background:#1B6CA8;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;flex-shrink:0;margin-top:2px;">1</span>
              <div><strong>Normalize by default.</strong> Denormalize by exception, with documentation, compensation, and a measured performance rationale.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span style="background:#1B6CA8;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;flex-shrink:0;margin-top:2px;">2</span>
              <div><strong>Enforce integrity at the database layer.</strong> Application code is too unreliable to be the sole guardian of referential correctness.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span style="background:#1B6CA8;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;flex-shrink:0;margin-top:2px;">3</span>
              <div><strong>Separate OLTP from OLAP.</strong> A schema that tries to serve both workloads optimally serves neither — architect the boundary explicitly.</div>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-start;">
              <span style="background:#1B6CA8;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;flex-shrink:0;margin-top:2px;">4</span>
              <div><strong>Schema review is architecture review.</strong> Treat every <code>ALTER TABLE</code> migration PR with the same scrutiny as a core API change.</div>
            </div>
          </div>
        </div>

        <p class="leading-relaxed mt-6 mb-4">Thor ThunderScan was built on the premise that most database problems are preventable if caught at the schema layer, before they compound into application bugs, data corruption, and compliance failures. The checklist and patterns in this article are a reflection of the signals ThunderScan detects every day across real production databases — the same signals that separate a healthy data foundation from a silent liability.</p>

        <div style="background:linear-gradient(135deg,#02203E,#1B6CA8);color:white;border-radius:0.75rem;padding:2rem;margin-top:2rem;text-align:center;">
          <h3 style="font-family:'Merriweather',serif;font-size:1.4rem;margin-bottom:0.75rem;">Run ThunderScan on Your Schema</h3>
          <p style="opacity:0.9;margin-bottom:1.25rem;font-size:0.95rem;">ThunderScan performs automated normalization analysis, orphan detection, FK coverage auditing, and OLTP/OLAP separation checks across your full production schema in minutes.</p>
          <a href="/app/login"
             style="display:inline-block;background:#f59e0b;color:#02203E;font-weight:800;padding:12px 28px;border-radius:8px;text-decoration:none;font-size:0.95rem;">
            <i class="fas fa-bolt mr-2"></i>Start Your Free Scan
          </a>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>Codd, E.F. (1970). <a href="https://dl.acm.org/doi/10.1145/362384.362685" class="citation" target="_blank" rel="noopener">"A Relational Model of Data for Large Shared Data Banks."</a> <em>Communications of the ACM</em>, 13(6), 377–387.</li>
            <li>IBM/Redman, T.C. (2016). "Bad Data Costs the U.S. $3 Trillion Per Year." <em>Harvard Business Review</em>; updated: IBM Institute for Business Value. (2025). <a href="https://www.ibm.com/think/insights/cost-of-poor-data-quality" class="citation" target="_blank" rel="noopener">"The True Cost of Poor Data Quality."</a></li>
            <li>Percona. (2024/2025). <a href="https://experience.percona.com/reports/state-of-open-source-db-management-2025/executive-summary" class="citation" target="_blank" rel="noopener">"State of Open Source Database Management 2025 — Annual Survey (covering 2024 data)."</a></li>
            <li>McKinsey Digital. (2022). <a href="https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/demystifying-digital-dark-matter-a-new-standard-to-tame-technical-debt" class="citation" target="_blank" rel="noopener">"Demystifying digital dark matter: A new standard to tame technical debt."</a></li>
            <li>PostgreSQL Global Development Group. (2025). <a href="https://www.postgresql.org/docs/current/ddl-constraints.html" class="citation" target="_blank" rel="noopener">"PostgreSQL Documentation: Constraints."</a></li>
            <li>Kimball, R. &amp; Ross, M. (2013). <em>The Data Warehouse Toolkit: The Definitive Guide to Dimensional Modeling</em>, 3rd Ed. Wiley.</li>
            <li>Kleppmann, M. (2017). <em>Designing Data-Intensive Applications.</em> O'Reilly Media.</li>
            <li>AICPA-CIMA. (2022). <a href="https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022" class="citation" target="_blank" rel="noopener">2017 Trust Services Criteria with Revised Points of Focus (2022).</a> <em>(Operative SOC 2 standard; no "2025 AI update" has been officially published.)</em></li>
          </ol>
        </div>

      </section>

    </div><!-- end main content -->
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
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">Data without structure is "without form and void" — the case for why schema discipline is the foundation of business intelligence.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/cognitive-biases-data-and-decision-making" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Cognitive Biases, Data &amp; Decision Making</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">Good schema design requires deliberate System 2 thinking — Kahneman's framework for making sound analytical decisions under uncertainty.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more engineers build clean, scalable schemas.</div>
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
      <a href="/thesis/THOR-Text-to-SQL-Engine" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#7c3aed';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#7c3aed;background:rgba(124,58,237,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Product</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">THOR: The Plain-English SQL Engine</div>
      </a>
      <a href="/thesis/SOC-2-Compliance-for-Data-Driven-SaaS" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#38a169';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#38a169;background:rgba(56,161,105,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Compliance</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">SOC 2 Compliance for Data-Driven SaaS</div>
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
