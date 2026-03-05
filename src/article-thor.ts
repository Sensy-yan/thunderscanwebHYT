import { Hono } from 'hono'
export const articleThorApp = new Hono()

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
  .metric-card, .phase-card, .industry-card, .agent-card {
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
    <a href="/thesis/From-CRUD-to-Cognition" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">From CRUD to Cognition</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/Database-Normalization-and-Schema-Design" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Database Normalization</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleThorApp.get('/thesis/THOR-Text-to-SQL-Engine', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>THOR: The Plain-English SQL Engine Built for Enterprise — Thor ThunderScan Thesis</title>
  <meta name="description" content="How the THOR module lets non-technical business users query any enterprise database in plain English — safely, reliably, and with no SQL expertise required. A founder-focused breakdown of the research paper by eSapiens."/>
  <meta property="og:title" content="THOR: The Plain-English SQL Engine Built for Enterprise"/>
  <meta property="og:description" content="A business-oriented breakdown of the THOR research paper — the AI engine that converts natural language questions into verified, read-only SQL for enterprise databases."/>
  <meta property="og:type" content="article"/>
  <meta property="og:image" content="${baseUrl}/static/thor-sketch.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/THOR-Text-to-SQL-Engine"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/thor-sketch.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700&display=swap" rel="stylesheet"/>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
  <style>
    html { scroll-padding-top: 80px; }
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .article-branded-header { background: linear-gradient(135deg, #02203E 0%, #0d3b64 60%, #1B6CA8 100%); color: white; padding: 2.8rem 0 2.4rem; }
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
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 600; }
    .citation:hover { text-decoration: underline; }
    .highlight-box { background: #f0f6fb; border-left: 4px solid #1B6CA8; padding: 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .key-point { background: #edf7ed; border-left: 4px solid #16a34a; padding: 1rem 1.25rem; border-radius: 0 8px 8px 0; margin: 1rem 0; }
    .warning-box { background: #fff7ed; border-left: 4px solid #f59e0b; padding: 1rem 1.25rem; border-radius: 0 8px 8px 0; margin: 1rem 0; }
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 2rem; border-radius: 10px; position: sticky; top: 80px; border: 1px solid #dce8f5; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a:last-child { border-bottom: none; }
    .agent-card { background: white; border: 1.5px solid #dce8f5; border-radius: 10px; padding: 1.25rem 1.5rem; margin: 0.75rem 0; transition: all 0.2s; }
    .agent-card:hover { border-color: #1B6CA8; box-shadow: 0 4px 16px rgba(27,108,168,0.1); }
    .agent-icon { width: 40px; height: 40px; background: linear-gradient(135deg, #02203E, #1B6CA8); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .metric-card { background: white; border: 1.5px solid #dce8f5; border-radius: 10px; padding: 1.5rem; text-align: center; }
    .metric-value { font-size: 2.4rem; font-weight: 800; color: #1B6CA8; line-height: 1; }
    .metric-label { color: #718096; font-size: 0.85rem; margin-top: 0.5rem; font-family: 'Inter', sans-serif; }
    .sql-block { background: #0f172a; border-radius: 10px; padding: 1.5rem; margin: 1rem 0; overflow-x: auto; }
    .sql-block code { color: #e2e8f0; font-family: 'Courier New', monospace; font-size: 0.82rem; line-height: 1.7; white-space: pre; }
    .sql-kw { color: #7dd3fc; }
    .sql-fn { color: #a5f3fc; }
    .sql-str { color: #86efac; }
    .sql-cmt { color: #94a3b8; font-style: italic; }
    .comparison-table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    .comparison-table th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    .comparison-table td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; }
    .comparison-table tr:nth-child(even) td { background: #f7fafc; }
    .comparison-table tr:hover td { background: #ebf4ff; }
    .pass { color: #16a34a; font-weight: 700; }
    .fail { color: #dc2626; font-weight: 700; }
    .pipeline-step { display: flex; align-items: flex-start; gap: 16px; padding: 1rem 0; border-bottom: 1px solid #e2e8f0; }
    .pipeline-step:last-child { border-bottom: none; }
    .step-num { width: 32px; height: 32px; background: #1B6CA8; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; flex-shrink: 0; margin-top: 2px; }
    .arxiv-badge { display: inline-flex; align-items: center; gap: 8px; background: #fff; border: 1.5px solid #1B6CA8; color: #1B6CA8; padding: 8px 18px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 0.85rem; transition: all 0.2s; }
    .arxiv-badge:hover { background: #1B6CA8; color: white; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
${ARTICLE_NAV}

<!-- HERO -->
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
            <i class="fas fa-terminal" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">Text-to-SQL</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.52rem,3.28vw,2.30rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">THOR: The Plain-English SQL Engine Built for Enterprise</h1>
        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">A business-oriented breakdown of the THOR research paper — the AI engine that converts natural-language questions into verified, read-only SQL for enterprise databases</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">July 17, 2025</div>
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
          <a href="https://arxiv.org/abs/2507.09592" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.45);color:#fbbf24;font-weight:600;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;transition:background 0.2s;font-family:'Inter',sans-serif;"
             onmouseover="this.style.background='rgba(245,158,11,0.32)'" onmouseout="this.style.background='rgba(245,158,11,0.18)'">
            <i class="fas fa-file-alt" style="font-size:0.8rem;"></i>
            Read Full Paper (arXiv)
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
${PREV_NEXT_STRIP}

<!-- BODY -->
<div class="container mx-auto px-4 max-w-6xl py-12">
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">

    <!-- TOC -->
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-family:'Merriweather',serif;font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
        <a href="#the-problem">The Business Problem</a>
        <a href="#what-is-thor">What Is THOR?</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#self-correction">Self-Correction Engine</a>
        <a href="#compliance">Safety &amp; Compliance</a>
        <a href="#case-studies">Real-World Results</a>
        <a href="#sql-comparison">SQL Quality Comparison</a>
        <a href="#limitations">Known Limitations</a>
        <a href="#roadmap">What's Coming Next</a>
        <a href="#founder-takeaway">Founder Takeaway</a>
        <a href="#references">References &amp; Paper</a>
        <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid #dce8f5;">
          <a href="https://arxiv.org/abs/2507.09592" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;gap:8px;background:#02203E;color:white;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:0.82rem;justify-content:center;">
            <i class="fas fa-external-link-alt"></i> Full Paper on arXiv
          </a>
        </div>
      </div>
    </div>

    <!-- ARTICLE CONTENT -->
    <div class="lg:col-span-3">

      <!-- INTRO / BUSINESS HOOK -->
      <section id="the-problem" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">The Business Problem No Dashboard Solves</h2>
        <div class="prose prose-lg">
          <p class="leading-relaxed mb-6" style="color:#2d3748;">
            Modern enterprises operate on structured data (Database). Yet in many organizations, that data remains inaccessible to key decision-makers — whether a logistics company analyzing on-time delivery rates and route efficiency, a real estate brokerage evaluating housing sales performance by broker or agent, or a restaurant group identifying top-selling dishes and menu performance across locations.
          </p>

          <div class="warning-box">
            <p style="margin:0;font-weight:600;color:#92400e;"><i class="fas fa-exclamation-triangle mr-2"></i>The Hidden Tax on Every Data Team</p>
            <p style="margin:8px 0 0;color:#78350f;">Business Intelligence tools handle fixed dashboards well — but break down the moment someone needs a one-off join, a custom filter, or an exploratory slice. The fallback is exporting CSVs, filing data tickets, or waiting 2–3 days for a report. Data teams become report factories. Decisions wait.</p>
          </div>

          <p class="leading-relaxed mb-4">
            This is the problem my team at <a href="https://www.esapiens.ai/" class="citation" target="_blank" rel="noopener">eSapiens</a> set out to solve with the <strong>THOR Module</strong> — <strong>Transformer Heuristics for On-Demand Retrieval</strong>. We published the architecture and results as a research paper on arXiv (<a href="https://arxiv.org/abs/2507.09592" class="citation" target="_blank" rel="noopener">arXiv:2507.09592</a>) in July 2025. This post translates the technical paper into a practical breakdown for software founders and technical leaders who want to understand what we built, how it works, and what it means for your product.
          </p>

          <div class="grid grid-cols-3 gap-4 my-8">
            <div class="metric-card">
              <div class="metric-value">90%+</div>
              <div class="metric-label">Time savings on routine reporting tasks in logistics case study</div>
            </div>
            <div class="metric-card">
              <div class="metric-value">5×</div>
              <div class="metric-label">Self-correction retry limit before graceful failure</div>
            </div>
            <div class="metric-card">
              <div class="metric-value">0</div>
              <div class="metric-label">Write operations ever permitted — read-only by architecture</div>
            </div>
          </div>

          <p class="leading-relaxed mb-4">
            THOR converts plain-language questions into verified, <strong>read-only SQL analytics</strong> for enterprise databases — then goes further, generating human-readable narratives and handing raw data to a downstream visualization and forecasting engine. Non-technical users get answers in seconds, not days.
          </p>
        </div>
      </section>

      <!-- WHAT IS THOR -->
      <section id="what-is-thor" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">What Is THOR?</h2>

        <p class="leading-relaxed mb-4">
          <strong>THOR</strong> (Transformer Heuristics for On-Demand Retrieval) is a <strong>Text-to-SQL engine</strong> — but calling it that undersells it. Most Text-to-SQL prototypes fail in production because they are single-step: they send a natural-language question to an LLM and hope the SQL comes out right. They don't handle schema ambiguity, fuzzy text matching, unit conversion, future-dated data, or execution errors. They certainly don't enforce compliance guardrails.
        </p>

        <figure style="margin:2rem 0 2.5rem;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(2,32,62,0.13);">
          <img src="/static/thor-sketch.jpg" alt="THOR architecture concept sketch — Norse Data Fusion, Whisper Interface, and the data center pipeline" style="width:100%;display:block;" />
          <figcaption style="background:#f0f6fb;padding:12px 20px;font-size:0.82rem;color:#4D526C;font-family:'Inter',sans-serif;line-height:1.5;border-top:1px solid #dce8f5;">
            <em>Concept sketch: Thor wielding his hammer against the enterprise data stack — Norse Data Fusion and Whisper Interface bridging natural language to SQL execution.</em>
          </figcaption>
        </figure>

        <div class="highlight-box">
          <p style="font-weight:700;color:#02203E;margin-bottom:0.5rem;"><i class="fas fa-bolt mr-2" style="color:#f59e0b;"></i>What Makes THOR Different</p>
          <p style="margin:0;color:#2d3748;">THOR is a <em>closed-loop, multi-agent system</em>. It separates orchestration from execution, wraps generation in a self-correction loop, enforces read-only compliance by construction, and produces human-readable insights — not just raw SQL output. It was built to pass enterprise compliance review, not just academic benchmarks.</p>
        </div>

        <p class="leading-relaxed mb-4">
          The full technical specification, architecture diagrams, and Appendix with natural-language prompts and generated SQL are available in the original paper: <a href="https://arxiv.org/abs/2507.09592" class="citation" target="_blank" rel="noopener"><strong><em>THOR: Transformer Heuristics for On-Demand Retrieval</em></strong></a> (Shi, Li, Liu, Wang, He, Yang, Shi — <a href="https://www.esapiens.ai/" class="citation" target="_blank" rel="noopener">eSapiens</a>, arXiv 2025).
        </p>
      </section>

      <!-- HOW IT WORKS -->
      <section id="how-it-works" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">How It Works: A 5-Step Pipeline</h2>

        <p class="leading-relaxed mb-6">
          THOR uses a <strong>decoupled orchestration/execution architecture</strong> — the orchestration layer decides what to do, and the execution layer does it. This separation is what makes the system composable, debuggable, and safe. Here is the complete pipeline:
        </p>

        <div style="background:white;border:1.5px solid #dce8f5;border-radius:12px;padding:1.5rem;margin-bottom:2rem;">
          <div class="pipeline-step">
            <div class="step-num">1</div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Task Analysis &amp; Routing — <em>Supervisor Agent</em></p>
              <p style="margin:0;color:#4a5568;font-size:0.95rem;">A Supervisor Agent receives the natural-language question, determines whether it requires structured database querying (versus a conversational answer), and routes it to the SQL generation lane. This prevents the system from wasting LLM cycles on questions that don't need SQL.</p>
            </div>
          </div>
          <div class="pipeline-step">
            <div class="step-num">2</div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Schema Injection — <em>Dynamic Context Retrieval</em></p>
              <p style="margin:0;color:#4a5568;font-size:0.95rem;">The most underrated step. THOR dynamically fetches the relevant table names, column names, and field semantics for the user's question and injects them into the LLM prompt at query time. This is what allows the system to work across arbitrary enterprise schemas — no hardcoded table knowledge required.</p>
            </div>
          </div>
          <div class="pipeline-step">
            <div class="step-num">3</div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">SQL Generation — <em>GPT-4o, Read-Only Enforced</em></p>
              <p style="margin:0;color:#4a5568;font-size:0.95rem;">The SQL Generation Agent constructs a single <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">SELECT</code> statement using the injected schema context. By design, it only emits <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">SELECT</code> — never <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">UPDATE</code>, <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">DELETE</code>, or <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">INSERT</code>. This read-only guardrail is enforced architecturally, not by prompt instruction alone.</p>
            </div>
          </div>
          <div class="pipeline-step">
            <div class="step-num">4</div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Self-Correction &amp; Rating Loop</p>
              <p style="margin:0;color:#4a5568;font-size:0.95rem;">If the query returns an empty result, an execution error, or a low quality score, the Self-Correction Module fires automatically. It uses LLM feedback to diagnose the failure and regenerates the SQL — up to five times — before gracefully failing. This is the component that turns a "sometimes works" prototype into a production-grade engine.</p>
            </div>
          </div>
          <div class="pipeline-step">
            <div class="step-num">5</div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Result Interpretation &amp; Insight Delivery</p>
              <p style="margin:0;color:#4a5568;font-size:0.95rem;">Once a valid result is obtained, a Result Interpretation Agent converts the raw tabular data into a concise, human-readable narrative — key values, trends, and actionable highlights. The raw rows are simultaneously handed to the downstream Insight &amp; Intelligence engine for charts, forecasts, or exports.</p>
            </div>
          </div>
        </div>

        <!-- AGENTS BREAKDOWN -->
        <h3 style="font-family:'Merriweather',serif;font-size:1.4rem;font-weight:700;color:#02203E;margin-bottom:1rem;">The Four Specialized Agents</h3>
        <div class="grid grid-cols-1 gap-3 mb-6">
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon"><i class="fas fa-sitemap" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Supervisor Agent</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">Routes incoming queries. Decides if structured SQL is needed or if the question can be answered conversationally. Acts as the traffic controller for the entire pipeline.</p>
            </div>
          </div>
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon"><i class="fas fa-code" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">SQL Generation Agent</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">Converts natural language + schema context into a single verified <code style="background:#f0f6fb;padding:1px 4px;border-radius:3px;font-size:0.85em;">SELECT</code> statement. Uses GPT-4o with carefully engineered schema-aware prompts. Handles fuzzy matching, unit conversions, and date semantics.</p>
            </div>
          </div>
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon"><i class="fas fa-comments" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Result Interpretation Agent</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">Turns raw query results into plain-English insights. Extracts key values, identifies trends, and writes a short narrative that non-technical users can act on immediately without parsing a table.</p>
            </div>
          </div>
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon"><i class="fas fa-sync-alt" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Self-Correction Module</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">Monitors every query execution for empty results, syntax errors, or low quality scores. Uses LLM feedback to diagnose the root cause, patches the SQL, and retries — up to five times. The bounded retry prevents infinite loops while maximizing resolution rate.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- SELF-CORRECTION -->
      <section id="self-correction" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">The Self-Correction Engine: Why It Matters</h2>

        <p class="leading-relaxed mb-4">
          The self-correction loop is the single most important engineering decision in THOR. Every Text-to-SQL system generates wrong SQL sometimes. The question is: what happens next?
        </p>

        <p class="leading-relaxed mb-4">
          In most prototypes, the answer is: nothing. The user sees an error or an empty table and gives up. In THOR, when a failure is detected — whether it is a syntax error, an empty result set, or a quality score below threshold — the system automatically:
        </p>

        <ol style="margin:1rem 0 1.5rem 1.5rem;color:#2d3748;">
          <li style="margin-bottom:0.75rem;"><strong>Feeds the error back into the LLM</strong> with the original question, the failed SQL, and the error message as context</li>
          <li style="margin-bottom:0.75rem;"><strong>Asks the model to diagnose the failure</strong> and propose a corrected query</li>
          <li style="margin-bottom:0.75rem;"><strong>Re-executes the patched SQL</strong> against the live database</li>
          <li style="margin-bottom:0.75rem;"><strong>Repeats up to five times</strong> — then gracefully fails with a clear explanation rather than looping indefinitely</li>
        </ol>

        <div class="key-point">
          <p style="margin:0;font-weight:700;color:#14532d;"><i class="fas fa-check-circle mr-2"></i>What the Paper Demonstrated</p>
          <p style="margin:8px 0 0;color:#166534;">Across all seven test prompts spanning logistics and retail schemas, the self-correction loop resolved failures that baseline agents could not recover from. Common failure modes it handled: ambiguous column names, schema mismatches, unit conversion errors (meters vs. miles), and future-dated data that needed relative date anchoring.</p>
        </div>

        <div class="highlight-box" style="margin-top:1.5rem;">
          <p style="font-weight:700;color:#02203E;margin-bottom:0.75rem;"><i class="fas fa-lightbulb mr-2" style="color:#f59e0b;"></i>Semantic Guardrails Inside the Generation Step</p>
          <p style="margin:0 0 8px;color:#2d3748;">Beyond retry logic, THOR embeds semantic heuristics directly into the SQL generation step. These include:</p>
          <ul style="margin:0 0 0 1.25rem;color:#2d3748;">
            <li style="margin-bottom:4px;"><strong>Unit awareness</strong> — automatically converts distance fields from meters to miles when the question uses miles</li>
            <li style="margin-bottom:4px;"><strong>Fuzzy text matching</strong> — uses <code style="background:#f0f6fb;padding:1px 4px;border-radius:3px;font-size:0.85em;">LIKE '%hip-hop%' OR LIKE '%hip hop%' OR LIKE '%hiphop%'</code> rather than exact string equality</li>
            <li style="margin-bottom:4px;"><strong>Date anchoring</strong> — correctly handles "past 3 months" against datasets that contain future-dated rows</li>
            <li><strong>NULL safety</strong> — uses <code style="background:#f0f6fb;padding:1px 4px;border-radius:3px;font-size:0.85em;">COALESCE</code> and defensive <code style="background:#f0f6fb;padding:1px 4px;border-radius:3px;font-size:0.85em;">CASE</code> branches to prevent division-by-zero and null propagation</li>
          </ul>
        </div>
      </section>

      <!-- COMPLIANCE -->
      <section id="compliance" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">Enterprise Safety &amp; Compliance: Built In, Not Bolted On</h2>

        <p class="leading-relaxed mb-4">
          This is the part most AI demos skip. Letting an LLM touch a production database introduces two hard risks that will block any enterprise deal:
        </p>

        <div class="grid grid-cols-2 gap-4 mb-6">
          <div style="background:#fff5f5;border:1.5px solid #fed7d7;border-radius:10px;padding:1.25rem;">
            <p style="font-weight:700;color:#c53030;margin:0 0 6px;"><i class="fas fa-exclamation-circle mr-2"></i>Write Risk</p>
            <p style="margin:0;color:#742a2a;font-size:0.93rem;">A hallucinated <code style="background:#fed7d7;padding:1px 4px;border-radius:3px;font-size:0.85em;">UPDATE</code> or <code style="background:#fed7d7;padding:1px 4px;border-radius:3px;font-size:0.85em;">DELETE</code> statement could corrupt or destroy live production data. No enterprise security team will approve a system where this is possible.</p>
          </div>
          <div style="background:#fff7ed;border:1.5px solid #fed7aa;border-radius:10px;padding:1.25rem;">
            <p style="font-weight:700;color:#9a3412;margin:0 0 6px;"><i class="fas fa-eye-slash mr-2"></i>Compliance Risk</p>
            <p style="margin:0;color:#7c2d12;font-size:0.93rem;">Query results may expose rows or columns shielded by row-level or column-level security policies. Without fine-grained auditing, NL-to-SQL systems fail compliance review — before they ever reach production.</p>
          </div>
        </div>

        <p class="leading-relaxed mb-4">
          THOR addresses both through architectural design, not just prompt engineering:
        </p>

        <div class="subsection">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">Read-Only Guardrail</h3>
          <p style="margin:0;color:#2d3748;">The SQL Generation Agent emits <em>only</em> single-statement <code style="background:#f0f6fb;padding:1px 5px;border-radius:4px;font-size:0.85em;">SELECT</code> queries. This is enforced at the architecture level — the execution layer will reject any statement that is not a read-only query, regardless of what the LLM generated. Write operations are impossible by construction.</p>
        </div>

        <div class="subsection">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">Column-Level Access Control</h3>
          <p style="margin:0;color:#2d3748;">The schema injection step only injects metadata for tables and columns the requesting user is authorized to access. If a column is restricted, it never enters the prompt — so the model cannot reference it. The system correctly refuses unauthorized column requests, demonstrating data governance compliance in the paper's smoke tests.</p>
        </div>

        <div class="subsection">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">Audit Logging</h3>
          <p style="margin:0;color:#2d3748;">Every query — including the original natural-language question, the generated SQL, execution results, and any self-correction attempts — is logged. This provides a full audit trail for compliance review, security investigation, and model improvement.</p>
        </div>
      </section>

      <!-- CASE STUDIES -->
      <section id="case-studies" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">Real-World Results: Logistics Case Study</h2>

        <p class="leading-relaxed mb-4">
          The paper documents a logistics operational oversight deployment where THOR was connected to a live logistics platform spanning Warehouse Management (WMS), Transportation Management (TMS), and ERP data. The results were significant:
        </p>

        <table class="comparison-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Before THOR</th>
              <th>With THOR</th>
              <th>Time Saved</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Daily shipment status report</td>
              <td>2–3 hours manual SQL + formatting</td>
              <td>Automated, runs on schedule</td>
              <td style="color:#16a34a;font-weight:700;">~90%</td>
            </tr>
            <tr>
              <td>Ad-hoc delay root cause query</td>
              <td>Data team ticket, 1–2 days wait</td>
              <td>Natural-language query, seconds</td>
              <td style="color:#16a34a;font-weight:700;">~99%</td>
            </tr>
            <tr>
              <td>Cross-system KPI join (WMS + TMS)</td>
              <td>Custom report request, 3–5 days</td>
              <td>Unified searchable workspace</td>
              <td style="color:#16a34a;font-weight:700;">~95%</td>
            </tr>
            <tr>
              <td>Periodic exception alert</td>
              <td>Manual check, reactive</td>
              <td>Scheduled alert, proactive</td>
              <td style="color:#16a34a;font-weight:700;">Continuous</td>
            </tr>
          </tbody>
        </table>

        <div class="key-point" style="margin-top:1.5rem;">
          <p style="margin:0;font-weight:700;color:#14532d;"><i class="fas fa-check-circle mr-2"></i>Key Outcome</p>
          <p style="margin:8px 0 0;color:#166534;">Teams shifted from reactive to proactive operations. Front-line managers could ask questions like "What are the top 3 reasons for shipment delays last week?" and receive a verified, chart-ready answer in seconds — without filing a ticket or writing a single line of SQL.</p>
        </div>
      </section>

      <!-- SQL COMPARISON -->
      <section id="sql-comparison" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">SQL Quality Comparison: Where Baselines Fall Short</h2>

        <p class="leading-relaxed mb-4">
          The paper includes a direct comparison of THOR against three anonymized baseline Text-to-SQL products across seven real-world prompts. The failure patterns were consistent and instructive. Here are three representative examples from the Appendix:
        </p>

        <!-- Example 1: Unit conversion -->
        <div class="subsection" style="margin-bottom:2rem;">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">
            <span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:4px;font-size:0.85rem;font-family:'Inter',sans-serif;margin-right:8px;">Prompt 3</span>
            Unit Conversion Awareness
          </h3>
          <p style="color:#4a5568;font-size:0.93rem;margin-bottom:1rem;"><em>"Top 10 regions by income per mile over past 3 months. Note: distance field is in meters."</em></p>

          <p style="font-weight:600;color:#dc2626;margin-bottom:0.5rem;font-size:0.9rem;"><i class="fas fa-times-circle mr-1"></i> Baseline (Product Y) — silently wrong:</p>
          <div class="sql-block">
            <code><span class="sql-cmt">-- Divides by meters directly — gives income per meter, not per mile</span>
<span class="sql-kw">SUM</span>(fee_total_calculated) / <span class="sql-kw">SUM</span>(distance) <span class="sql-kw">AS</span> income_per_mile</code>
          </div>

          <p style="font-weight:600;color:#16a34a;margin-bottom:0.5rem;font-size:0.9rem;margin-top:1rem;"><i class="fas fa-check-circle mr-1"></i> THOR — correctly converts units + handles zero-distance edge case:</p>
          <div class="sql-block">
            <code><span class="sql-kw">CASE</span>
  <span class="sql-kw">WHEN</span> <span class="sql-fn">SUM</span>(dr.distance / <span class="sql-str">1609.34</span>) = <span class="sql-str">0</span> <span class="sql-kw">THEN</span> <span class="sql-str">0</span>
  <span class="sql-kw">ELSE</span>  <span class="sql-fn">SUM</span>(dr.fee_total_calculated / <span class="sql-str">1000</span>) /
        <span class="sql-fn">SUM</span>(dr.distance / <span class="sql-str">1609.34</span>)
<span class="sql-kw">END</span> <span class="sql-kw">AS</span> revenue_per_mile</code>
          </div>
        </div>

        <!-- Example 2: Fuzzy matching -->
        <div class="subsection" style="margin-bottom:2rem;">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">
            <span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:4px;font-size:0.85rem;font-family:'Inter',sans-serif;margin-right:8px;">Prompt 5</span>
            Fuzzy Text Matching
          </h3>
          <p style="color:#4a5568;font-size:0.93rem;margin-bottom:1rem;"><em>"How many hip-hop tracks are there in the database?"</em></p>

          <p style="font-weight:600;color:#dc2626;margin-bottom:0.5rem;font-size:0.9rem;"><i class="fas fa-times-circle mr-1"></i> Baseline (Product Z) — misses variant spellings:</p>
          <div class="sql-block">
            <code><span class="sql-kw">WHERE</span> <span class="sql-fn">LOWER</span>(genre) = <span class="sql-str">'hip hop'</span>
<span class="sql-cmt">-- Returns 0 if stored as "Hip-Hop" or "HipHop"</span></code>
          </div>

          <p style="font-weight:600;color:#16a34a;margin-bottom:0.5rem;font-size:0.9rem;margin-top:1rem;"><i class="fas fa-check-circle mr-1"></i> THOR — covers all three common spellings:</p>
          <div class="sql-block">
            <code><span class="sql-kw">WHERE</span> <span class="sql-fn">LOWER</span>(genre) <span class="sql-kw">LIKE</span> <span class="sql-str">'%hiphop%'</span>
   <span class="sql-kw">OR</span> <span class="sql-fn">LOWER</span>(genre) <span class="sql-kw">LIKE</span> <span class="sql-str">'%hip hop%'</span>
   <span class="sql-kw">OR</span> <span class="sql-fn">LOWER</span>(genre) <span class="sql-kw">LIKE</span> <span class="sql-str">'%hip-hop%'</span></code>
          </div>
        </div>

        <!-- Example 3: Future data handling -->
        <div class="subsection" style="margin-bottom:1rem;">
          <h3 style="font-family:'Merriweather',serif;font-size:1.2rem;font-weight:700;color:#02203E;margin-bottom:0.75rem;">
            <span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:4px;font-size:0.85rem;font-family:'Inter',sans-serif;margin-right:8px;">Prompt 6</span>
            Date Anchoring with Future Data
          </h3>
          <p style="color:#4a5568;font-size:0.93rem;margin-bottom:1rem;"><em>"Provide the sales data for the past three months." Note: the dataset contains future-dated rows.</em></p>
          <p style="margin:0;color:#2d3748;font-size:0.93rem;">Both baseline products used standard relative date filters without an upper bound — causing them to include future invoice rows in "past 3 months" results. THOR generated an explicit date range with a <code style="background:#f0f6fb;padding:1px 4px;border-radius:3px;font-size:0.85em;">BETWEEN</code> clause anchored to the actual current date, excluding future-dated rows correctly.</p>
        </div>

        <p class="leading-relaxed mt-4" style="color:#4a5568;">
          The full SQL listings for all seven prompts are published in Appendix A of the paper at <a href="https://arxiv.org/abs/2507.09592" class="citation" target="_blank" rel="noopener">arXiv:2507.09592</a>.
        </p>
      </section>

      <!-- LIMITATIONS -->
      <section id="limitations" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">Known Limitations — We're Being Honest</h2>

        <p class="leading-relaxed mb-4">
          The paper documents three current limitations that are important to understand if you are evaluating THOR for production deployment:
        </p>

        <div class="warning-box" style="margin-bottom:1.25rem;">
          <p style="font-weight:700;color:#92400e;margin:0 0 4px;"><i class="fas fa-1 mr-2"></i><strong>Complex Relational Logic</strong></p>
          <p style="margin:0;color:#78350f;font-size:0.93rem;">Performance on queries requiring multiple nested subqueries or advanced window functions has not been fully validated. For highly complex analytical queries, human review of generated SQL is still advisable.</p>
        </div>

        <div class="warning-box" style="margin-bottom:1.25rem;">
          <p style="font-weight:700;color:#92400e;margin:0 0 4px;"><i class="fas fa-2 mr-2"></i><strong>Large-Scale Schema Scalability</strong></p>
          <p style="margin:0;color:#78350f;font-size:0.93rem;">Dynamic schema injection faces LLM context window limits at enterprise data warehouses with hundreds or thousands of tables. Current architecture works well for departmental databases and mid-scale warehouses — very large schemas require additional filtering before injection.</p>
        </div>

        <div class="warning-box">
          <p style="font-weight:700;color:#92400e;margin:0 0 4px;"><i class="fas fa-3 mr-2"></i><strong>Domain-Specific Jargon</strong></p>
          <p style="margin:0;color:#78350f;font-size:0.93rem;">Without a dedicated semantic layer, the system relies on the LLM's general knowledge. Industry-specific terminology, proprietary metric names, or implicit business rules (e.g., "active customer" means different things in different companies) may produce logically valid but contextually wrong results.</p>
        </div>
      </section>

      <!-- ROADMAP -->
      <section id="roadmap" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">What's Coming Next</h2>

        <p class="leading-relaxed mb-6">
          The paper outlines three specific engineering workstreams on the near-term roadmap, each directly targeting one of the current limitations:
        </p>

        <div class="grid grid-cols-1 gap-4">
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon" style="background:linear-gradient(135deg,#1B6CA8,#2563eb);"><i class="fas fa-book" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Domain Schema Enrichment &amp; Synonym Mapping</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">A lightweight dictionary linking business terms, acronyms, and metric names to their underlying tables and columns. Injected into the prompt, this helps the model choose the correct field even when users ask with informal or company-specific phrasing — addressing the jargon problem directly.</p>
            </div>
          </div>
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon" style="background:linear-gradient(135deg,#1B6CA8,#2563eb);"><i class="fas fa-project-diagram" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Graph-Aware Join Planner</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">An internal graph of foreign key relationships and common join paths. Before generating SQL, the system will propose valid join templates — reducing accidental Cartesian products and missing link errors that are a common failure mode in multi-table queries.</p>
            </div>
          </div>
          <div class="agent-card" style="display:flex;align-items:flex-start;gap:16px;">
            <div class="agent-icon" style="background:linear-gradient(135deg,#1B6CA8,#2563eb);"><i class="fas fa-graduation-cap" style="color:white;font-size:0.9rem;"></i></div>
            <div>
              <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Live Execution Feedback Loop &amp; Nightly Fine-Tuning</p>
              <p style="margin:0;color:#4a5568;font-size:0.93rem;">Real-world database error messages and result sanity checks will feed into a nightly fine-tuning script and a growing regression suite. The model will learn from production missteps over time — making THOR a self-improving engine rather than a static deployment.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- FOUNDER TAKEAWAY -->
      <section id="founder-takeaway" class="section">
        <h2 style="font-family:'Merriweather',serif;font-size:2rem;font-weight:700;color:#02203E;margin-bottom:1.5rem;padding-bottom:0.75rem;border-bottom:2px solid #dce8f5;">The Founder Takeaway</h2>

        <p class="leading-relaxed mb-4">
          If you are building a B2B SaaS product that touches enterprise databases, there are three architectural lessons from this work that apply directly to your product decisions:
        </p>

        <div style="background:white;border:1.5px solid #dce8f5;border-radius:12px;overflow:hidden;margin-bottom:2rem;">
          <div style="background:#02203E;padding:1rem 1.5rem;">
            <p style="color:white;font-weight:700;margin:0;font-size:1rem;">Three Lessons for B2B SaaS Founders</p>
          </div>
          <div style="padding:1.5rem;">
            <div class="pipeline-step">
              <div class="step-num" style="background:#1B6CA8;">1</div>
              <div>
                <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Single-step LLM pipelines do not work in production</p>
                <p style="margin:0;color:#4a5568;font-size:0.93rem;">Any AI feature that sends one prompt and expects a reliable result will fail under real-world conditions. Enterprise AI products need closed-loop architectures with explicit error handling, self-correction, and quality scoring. The five-retry loop in THOR is not a hack — it is the engineering baseline for production reliability.</p>
              </div>
            </div>
            <div class="pipeline-step">
              <div class="step-num" style="background:#1B6CA8;">2</div>
              <div>
                <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Compliance must be architectural, not prompt-based</p>
                <p style="margin:0;color:#4a5568;font-size:0.93rem;">You cannot rely on "please only generate SELECT statements" as your safety guarantee. Your enterprise customers' security teams will not accept it. Read-only enforcement in THOR is at the execution layer — the system will reject non-SELECT statements regardless of what the LLM generated. Build your compliance constraints into the architecture, not into the prompts.</p>
              </div>
            </div>
            <div class="pipeline-step">
              <div class="step-num" style="background:#1B6CA8;">3</div>
              <div>
                <p style="font-weight:700;color:#02203E;margin:0 0 4px;">Schema awareness is the hardest and most valuable part</p>
                <p style="margin:0;color:#4a5568;font-size:0.93rem;">The most differentiated component in THOR is not the LLM call — it is the dynamic schema injection that fetches and injects the right metadata at query time. Any competitor can call GPT-4o. The enterprise moat is the schema understanding layer: knowing which tables matter for this question, injecting only authorized metadata, and mapping business terminology to the actual column names in the database.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="highlight-box">
          <p style="font-weight:700;color:#02203E;margin-bottom:0.5rem;"><i class="fas fa-link mr-2" style="color:#1B6CA8;"></i>Try It Yourself</p>
          <p style="margin:0;color:#2d3748;">The THOR module powers the data conversation layer inside <a href="https://www.esapiens.ai/" class="citation" target="_blank" rel="noopener">eSapiens</a>. You can explore the platform at <a href="https://www.esapiens.ai/" class="citation" target="_blank" rel="noopener">esapiens.ai</a>, and scan your own database's structural health with <a href="/" class="citation">Thor ThunderScan</a> — which uses the same schema analysis engine to identify structural risks, performance gaps, and AI-readiness scores across your production database.</p>
        </div>
      </section>

      <!-- REFERENCES -->
      <section id="references" class="section">
        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>Shi, I., Li, Z., Liu, F., Wang, W., He, L., Yang, Y., &amp; Shi, T. (<a href="https://www.esapiens.ai/" class="citation" target="_blank" rel="noopener">eSapiens</a>, 2025). <a href="https://arxiv.org/abs/2507.09592" class="citation" target="_blank" rel="noopener">THOR: Transformer Heuristics for On-Demand Retrieval — An LLM Solution Enabling Conversation with Relational Databases.</a> <em>arXiv:2507.09592 [cs.DB]</em></li>
            <li>Zhong, V., Xiong, C., &amp; Socher, R. (2017). <a href="https://arxiv.org/abs/1709.00103" class="citation" target="_blank" rel="noopener">Seq2SQL: Generating Structured Queries from Natural Language using Reinforcement Learning.</a> <em>arXiv:1709.00103</em></li>
            <li>Xu, X., Liu, C., &amp; Song, D. (2017). <a href="https://arxiv.org/abs/1711.04436" class="citation" target="_blank" rel="noopener">SQLNet: Generating Structured Queries without Reinforcement Learning.</a> <em>arXiv:1711.04436</em></li>
            <li>Yu, T. et al. (2018). <a href="https://arxiv.org/abs/1809.08887" class="citation" target="_blank" rel="noopener">Spider: A Large-Scale Human-Labeled Dataset for Complex and Cross-Domain Semantic Parsing and Text-to-SQL Task.</a> <em>EMNLP 2018</em></li>
            <li>Wang, B. et al. (2020). <a href="https://arxiv.org/abs/1911.04942" class="citation" target="_blank" rel="noopener">RAT-SQL: Relation-Aware Schema Encoding and Linking for Text-to-SQL Parsers.</a> <em>ACL 2020</em></li>
            <li>Scholak, T., Schucher, N., &amp; Bahdanau, D. (2021). <a href="https://arxiv.org/abs/2109.05093" class="citation" target="_blank" rel="noopener">PICARD: Parsing Incrementally for Constrained Auto-Regressive Decoding from Language Models.</a> <em>arXiv:2109.05093</em></li>
            <li>Gao, D. et al. (2023). <a href="https://arxiv.org/abs/2308.05389" class="citation" target="_blank" rel="noopener">DAIL-SQL: Efficient In-Context Learning for Text-to-SQL with Data Administration Instructions and Augmented Language.</a> <em>arXiv:2308.05389</em></li>
            <li>Aiweiya, N. &amp; Li, J. (2024). <a href="https://arxiv.org/abs/2401.03714" class="citation" target="_blank" rel="noopener">LLM-Enhanced Text-to-SQL: A Survey of Prompt Design, Schema Retrieval, and Agent Pipelines.</a> <em>arXiv:2401.03714</em></li>
          </ol>
        </div>
      </section>

    </div><!-- end lg:col-span-3 -->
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
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">The Genesis of Data Sapiens — the vision of conversing directly with your data that THOR makes technically real.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/software-becomes-humanware" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Software Becomes Humanware</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">How the Linguistic Interface (LI) replaces the GUI — the conceptual vision that THOR's Text-to-SQL engine brings to life.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with engineers and data teams exploring natural-language SQL.</div>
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
      <a href="https://arxiv.org/abs/2507.09592" target="_blank" rel="noopener noreferrer"
         style="font-family:'Inter',sans-serif;font-size:0.85rem;font-weight:700;color:#1B6CA8;text-decoration:none;padding:10px 20px;border-radius:8px;background:#fff;border:1.5px solid #dce8f5;display:inline-flex;align-items:center;gap:7px;">
        <i class="fas fa-external-link-alt"></i> arXiv Paper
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
      <a href="/thesis/From-CRUD-to-Cognition" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#6366f1';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#6366f1;background:rgba(99,102,241,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">From CRUD to Cognition</div>
      </a>
      <a href="/thesis/Database-Normalization-and-Schema-Design" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">Database Normalization &amp; Schema Design</div>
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
