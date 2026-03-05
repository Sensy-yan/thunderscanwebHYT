import { Hono } from 'hono'
export const articleDbSchemaApp = new Hono()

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
    <a href="/thesis/OpenClaw-Security-Risk-and-the-SaaS-Reckoning" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">OpenClaw: Security Risk and the SaaS Reckoning</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/Vector-Databases-and-Embedding-Architecture" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Vector Databases & Embedding Architecture</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleDbSchemaApp.get('/thesis/Database-Schema-Design-for-AI-Ready-Systems', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Database Schema Design for AI-Ready Systems — Thor ThunderScan Thesis</title>
  <meta property="og:title" content="Database Schema Design for AI-Ready Systems"/>
  <meta property="og:description" content="How to design database schemas that are ready for AI and machine learning workloads — embedding-friendly structures, vector support, and schema patterns for modern AI applications."/>
  <meta property="og:image" content="${baseUrl}/static/og-db-schema.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/Database-Schema-Design-for-AI-Ready-Systems"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-db-schema.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #1a2332 0%, #1e4d5c 55%, #2a7a8c 100%);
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
    .code-block .kw { color: #f6ad55; }
    .code-block .cm { color: #68d391; }
    .code-block .st { color: #90cdf4; }
    .pattern-badge { display: inline-block; background: rgba(27,108,168,0.1); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin-bottom: 8px; border: 1px solid rgba(27,108,168,0.2); }
    .warning-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    html { scroll-padding-top: 80px; }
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
            <i class="fas fa-database" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">Data Architecture</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">Database Schema Design for AI-Ready Systems</h1>
        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">Why Your Schema Architecture Determines Whether AI Succeeds or Fails — and the Patterns That Get It Right</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">December 10, 2025</div>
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
<div class="container mx-auto px-4 max-w-6xl py-12">
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">

    <!-- Table of Contents -->
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
        <a href="#executive-summary">Executive Summary</a>
        <a href="#why-schema-matters">Why Schema Determines AI Success</a>
        <a href="#the-ai-schema-gap">The AI Schema Gap</a>
        <a href="#normalization-vs-ai">Normalization vs. AI Readiness</a>
        <a href="#naming-conventions">Naming Conventions</a>
        <a href="#indexing-strategy">Indexing for AI Workloads</a>
        <a href="#temporal-data">Temporal Data Modeling</a>
        <a href="#feature-store">Feature Stores</a>
        <a href="#embedding-schema">Embedding Schema Patterns</a>
        <a href="#anti-patterns">Anti-Patterns to Avoid</a>
        <a href="#migration">Migration Strategy</a>
        <a href="#checklist">AI Readiness Checklist</a>
        <a href="#conclusion">Conclusion</a>
      </div>
    </div>

    <!-- Main Content -->
    <div class="lg:col-span-3">

      <section id="executive-summary" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Executive Summary</h2>
        <p class="leading-relaxed mb-6">The single most underestimated cause of failed AI projects is not the model — it is the database schema. Gartner predicts that by 2026, <span class="font-bold" style="color:#1B6CA8;">60% of AI initiatives</span> lacking AI-ready data will be abandoned before they reach production. Yet most engineering teams continue designing schemas the same way they did in 2015, then wonder why their AI pipelines produce hallucinations, stale predictions, or cannot scale past proof-of-concept.</p>
        <div class="highlight-box">
          <p>AI systems do not query databases the way applications do. They require high-volume batch reads, temporal consistency, semantic enrichment pipelines, and embedding-aware retrieval. A schema designed only for transactional reads will systematically fail AI workloads — not spectacularly, but slowly, through degraded model quality, rising infrastructure costs, and frozen feature iteration cycles.</p>
        </div>
      </section>

      <section id="why-schema-matters" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Why Schema Determines AI Success</h2>
        <p class="leading-relaxed mb-4">Data scientists spend an estimated <span class="font-bold" style="color:#1B6CA8;">45–80% of their time</span> cleaning, reshaping, and preparing data rather than building models — a range confirmed across multiple surveys, from Anaconda's 2020 study (45%) to CrowdFlower's widely cited 2016 estimate (80%), as discussed in a <a href="https://techcrunch.com/2021/08/19/companies-betting-on-data-must-value-people-as-much-as-ai/" class="citation" target="_blank" rel="noopener">TechCrunch analysis</a>. Most of that preparation time is a direct consequence of schema decisions made years earlier by engineers who had no AI use case in mind.</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="metric-card text-center">
            <div class="metric-value">45–80%</div>
            <div class="text-sm text-gray-600 mt-1">of data scientist time spent on data wrangling instead of model building (Anaconda–CrowdFlower range)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">60%</div>
            <div class="text-sm text-gray-600 mt-1">of AI projects without AI-ready data will be abandoned by 2026 (Gartner)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">$5M+</div>
            <div class="text-sm text-gray-600 mt-1">annual losses estimated by >25% of organizations from poor data quality (Forrester, 2023)</div>
          </div>
        </div>

        <p class="leading-relaxed mb-4">The problem is structural. Relational schemas were designed around three principles: eliminate redundancy (normalization), enforce referential integrity (foreign keys), and optimize transactional reads (indexes on primary keys and foreign keys). These are correct principles — for transactional systems. AI workloads have a fundamentally different access pattern:</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">AI vs. Transactional Access Patterns</h3>
          <p class="leading-relaxed mb-4">Traditional OLTP databases are optimized for a completely different workload than AI and ML pipelines demand. The gap is structural — not a tuning problem.</p>
          <table>
            <thead><tr><th>Dimension</th><th>Transactional (OLTP)</th><th>AI / ML Workloads</th></tr></thead>
            <tbody>
              <tr><td>Read pattern</td><td>Single row by primary key</td><td>Millions of rows per batch job</td></tr>
              <tr><td>Join depth</td><td>2–3 tables max</td><td>6–10 tables for feature assembly</td></tr>
              <tr><td>Time sensitivity</td><td>Latest state only</td><td>Full historical record required</td></tr>
              <tr><td>Schema rigidity</td><td>Fixed columns preferred</td><td>Semi-structured or EAV-style attributes for sparse feature sets</td></tr>
              <tr><td>Null tolerance</td><td>Enforced NOT NULL</td><td>Explicit NULL/sentinel values required; silent NULLs break feature pipelines</td></tr>
              <tr><td>Write volume</td><td>High concurrent writes</td><td>Append-only, bulk inserts dominate</td></tr>
              <tr><td>Index type needed</td><td>B-tree on IDs and FKs</td><td>B-tree + vector + full-text + partial</td></tr>
            </tbody>
          </table>
          <p style="font-size:0.82rem;color:#718096;margin-top:8px;margin-bottom:16px;font-style:italic;">Vector indexes support semantic search; partial indexes reduce index size for sparse AI features.</p>
          <div style="background:#f0f7ff;border-radius:8px;padding:14px 18px;margin-bottom:4px;">
            <p style="font-size:0.92rem;color:#2d4a62;margin:0;">Most production databases are optimized for the left column. AI readiness requires deliberately designing for the right.</p>
          </div>
        </div>

        <p class="leading-relaxed">The moment an engineering team tries to train a model or build a RAG pipeline on a pure OLTP schema, they encounter this mismatch. Features require 8-way joins. Historical patterns are inaccessible because rows are overwritten. Embeddings have nowhere to live. The pipeline becomes a patchwork of ETL scripts that are brittle, slow, and unmaintainable.</p>
      </section>

      <section id="the-ai-schema-gap" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The AI Schema Gap: What Most Teams Are Missing</h2>

        <p class="leading-relaxed mb-4">Through analysis of common enterprise database schemas, a consistent set of structural gaps emerges that block AI adoption. Understanding these gaps is the prerequisite to fixing them.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Gap 1 — Destructive Updates (No History)</h3>
          <p class="leading-relaxed mb-3">The most damaging schema anti-pattern for AI is <strong>UPDATE semantics applied to business-critical state</strong>. When an application updates a customer's plan tier, risk score, or usage limit in-place, the historical value is permanently lost. Models trained on such schemas can only learn from current state, not the trajectory that led to it.</p>
          <div style="background:#fffbeb;border-radius:8px;padding:14px 18px;margin-top:12px;">
            <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#b45309;margin-bottom:6px;">⚠ CRITICAL AI BLOCKER</div>
            <p style="font-size:0.88rem;color:#44403c;margin:0;">A churn prediction model trained on current subscription status cannot learn from cancellation trajectories if plan downgrades are overwritten rather than recorded as events. The signal is permanently destroyed at the storage layer.</p>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Gap 2 — Implicit Enum Values</h3>
          <p class="leading-relaxed mb-3">Storing categorical values as integers (<code>status = 2</code>) or inconsistent strings (<code>"active"</code>, <code>"Active"</code>, <code>"ACTIVE"</code>) creates lookup overhead and encoding inconsistency that flows directly into model features. Feature pipelines must deduplicate, normalize, and re-encode — work that should be eliminated at the schema level.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Gap 3 — Unindexed Temporal Columns</h3>
          <p class="leading-relaxed mb-3">Nearly every AI feature involves a time window: "usage in the last 30 days," "events since onboarding," "average over trailing 90 days." Schemas without composite indexes on <code>(entity_id, created_at)</code> force full table scans for every temporal query — which at millions of rows means feature pipelines take hours instead of minutes.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Gap 4 — Missing Embedding Infrastructure</h3>
          <p class="leading-relaxed">Most schemas have no designated location for vector embeddings. Teams improvise: storing embeddings as JSON in text columns, in separate unlinked tables with no foreign key enforcement, or in external files. The result is embedding drift — embeddings that go stale because there is no systematic process for detecting when the source entity has changed.</p>
        </div>
      </section>

      <section id="normalization-vs-ai" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Normalization vs. AI Readiness: Finding the Balance</h2>

        <p class="leading-relaxed mb-4">The standard advice in database textbooks — normalize to Third Normal Form (3NF), then denormalize only for performance — is insufficient guidance for AI workloads. A more nuanced framework is required.</p>

        <p class="leading-relaxed mb-4">Research from the <a href="https://wjaets.com/sites/default/files/fulltext_pdf/WJAETS-2025-0633.pdf" class="citation" target="_blank" rel="noopener">2025 World Journal of Advanced Engineering Technology and Sciences</a> establishes that AI-optimized databases require <strong>strategic denormalization</strong> balanced against storage efficiency — specifically, pre-joining entities that will always be accessed together in training pipelines, while maintaining normalized sources of truth for operational writes.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Dual-Schema Pattern</h3>
          <p class="leading-relaxed mb-3">Leading AI-native teams implement a dual-schema architecture within the same database:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="metric-card">
              <div class="pattern-badge">OPERATIONAL LAYER</div>
              <p class="font-bold text-gray-800 mb-2">Normalized 3NF Schema</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Handles all application writes</li>
                <li>• ACID-compliant transactions</li>
                <li>• Strict foreign key enforcement</li>
                <li>• Optimized for row-level access</li>
              </ul>
            </div>
            <div class="metric-card">
              <div class="pattern-badge">AI LAYER</div>
              <p class="font-bold text-gray-800 mb-2">Denormalized Feature Tables</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Pre-joined for model training</li>
                <li>• Append-only (no destructive updates)</li>
                <li>• Enriched with computed aggregates</li>
                <li>• Maintained by scheduled pipelines</li>
              </ul>
            </div>
          </div>
          <p class="leading-relaxed text-sm text-gray-600">This approach prevents the "AI tax" — the hidden cost of running expensive joins on every training run — while preserving data integrity in the operational layer.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">When to Denormalize: Decision Framework</h3>
          <table>
            <thead><tr><th>Scenario</th><th>Recommendation</th><th>Reason</th></tr></thead>
            <tbody>
              <tr><td>Entity + attributes always joined in model features</td><td>Denormalize into feature table</td><td>Eliminates repeated join cost in training pipelines</td></tr>
              <tr><td>High-cardinality lookup tables (>10K rows)</td><td>Keep normalized, add index</td><td>Storage savings outweigh join cost</td></tr>
              <tr><td>Aggregates computed at query time</td><td>Materialize as separate columns</td><td>Prevents recalculation on each training run</td></tr>
              <tr><td>JSON/semi-structured attributes</td><td>Flatten to typed columns</td><td>Type inference for ML features requires fixed schema</td></tr>
              <tr><td>Status/state fields with history value</td><td>Convert to event log</td><td>Historical state is critical signal for predictive models</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="naming-conventions" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Naming Conventions: The Hidden AI Productivity Multiplier</h2>

        <p class="leading-relaxed mb-4">Naming conventions are frequently dismissed as aesthetic preference, but they have measurable impact on AI pipeline productivity. In practice, inconsistent naming is a primary cause of feature engineering bugs — a column named <code>user_id</code> in one table and <code>userId</code> in another causes silent join failures that corrupt training data without raising errors.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Recommended Naming Standards for AI-Ready Schemas</h3>
          <div class="code-block">
<span class="cm">-- ✅ GOOD: Consistent, predictable, machine-readable naming</span>

<span class="cm">-- Table names: plural snake_case nouns</span>
<span class="kw">CREATE TABLE</span> user_accounts (
  <span class="cm">-- Primary keys: {table_singular}_id</span>
  user_account_id  <span class="kw">BIGINT</span> <span class="kw">PRIMARY KEY</span>,

  <span class="cm">-- Temporal columns: always explicit timezone</span>
  created_at       <span class="kw">TIMESTAMPTZ</span> <span class="kw">NOT NULL DEFAULT NOW()</span>,
  updated_at       <span class="kw">TIMESTAMPTZ</span> <span class="kw">NOT NULL DEFAULT NOW()</span>,

  <span class="cm">-- Status fields: use CHECK constraints, not magic integers</span>
  account_status   <span class="kw">TEXT</span> <span class="kw">NOT NULL CHECK</span>(account_status IN (<span class="st">'active'</span>, <span class="st">'suspended'</span>, <span class="st">'churned'</span>)),

  <span class="cm">-- Boolean columns: explicit is_ prefix</span>
  is_verified      <span class="kw">BOOLEAN</span> <span class="kw">NOT NULL DEFAULT FALSE</span>,

  <span class="cm">-- Foreign keys: reference pattern {referenced_table_singular}_id</span>
  organization_id  <span class="kw">BIGINT</span> <span class="kw">REFERENCES</span> organizations(organization_id)
);</div>

          <p class="leading-relaxed mt-4 text-sm text-gray-700">The discipline here extends beyond aesthetics: consistent naming enables <strong>automated feature discovery</strong>. Tools like <a href="https://www.astera.com/type/blog/ai-powered-data-modeling/" class="citation" target="_blank" rel="noopener">AI-powered data modeling platforms</a> can automatically infer join relationships, identify temporal columns for time-series features, and suggest feature candidates — but only when schema naming follows predictable patterns.</p>
        </div>
      </section>

      <!-- NATURE IMAGE 1 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(2,32,62,0.11);">
        <img src="/static/img-db-schema-1.jpg" alt="A city bridge at dusk — foundations built to last, like a well-structured database schema" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          A well-engineered bridge endures not because of its surface, but because of what was planned beneath it — schema design works the same way.
        </p>
      </div>

      <section id="indexing-strategy" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Indexing Strategy for AI Workloads</h2>

        <p class="leading-relaxed mb-4">Index design for AI workloads is fundamentally different from OLTP indexing. The primary objective shifts from optimizing single-row lookups to enabling efficient bulk reads across time windows, status filters, and semantic similarity searches.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Five Index Types Every AI-Ready Schema Needs</h3>

          <div class="metric-card mb-4">
            <div class="pattern-badge">TYPE 1</div>
            <p class="font-bold text-gray-800 mb-1">Composite Temporal Index</p>
            <p class="text-sm text-gray-600 mb-2">Essential for time-window feature queries. Covers "all events for entity X between dates Y and Z" — the most common AI data access pattern.</p>
            <div class="code-block">
<span class="cm">-- Enables: WHERE user_id = ? AND created_at BETWEEN ? AND ?</span>
<span class="kw">CREATE INDEX</span> idx_events_user_time
  <span class="kw">ON</span> user_events (user_id, created_at <span class="kw">DESC</span>)
  <span class="kw">INCLUDE</span> (event_type, event_value);</div>
          </div>

          <div class="metric-card mb-4">
            <div class="pattern-badge">TYPE 2</div>
            <p class="font-bold text-gray-800 mb-1">Partial Index on Active Records</p>
            <p class="text-sm text-gray-600 mb-2">When training on active entities only, partial indexes eliminate dead rows from scans — often reducing index size by 40–70%.</p>
            <div class="code-block">
<span class="cm">-- Only index active subscriptions for model training queries</span>
<span class="kw">CREATE INDEX</span> idx_subs_active_feature
  <span class="kw">ON</span> subscriptions (organization_id, plan_tier, mrr)
  <span class="kw">WHERE</span> status = <span class="st">'active'</span>;</div>
          </div>

          <div class="metric-card mb-4">
            <div class="pattern-badge">TYPE 3</div>
            <p class="font-bold text-gray-800 mb-1">HNSW Vector Index</p>
            <p class="text-sm text-gray-600 mb-2">Required for semantic similarity search, RAG retrieval, and nearest-neighbor lookups. HNSW (Hierarchical Navigable Small World) is the dominant algorithm for production deployments due to its O(log n) query complexity.</p>
            <div class="code-block">
<span class="cm">-- pgvector HNSW index — 471 QPS at 99% recall on 50M vectors</span>
<span class="cm">-- (Timescale pgvectorscale benchmark, May 2025)</span>
<span class="kw">CREATE INDEX</span> idx_docs_embedding_hnsw
  <span class="kw">ON</span> documents <span class="kw">USING</span> hnsw (embedding vector_cosine_ops)
  <span class="kw">WITH</span> (m = 16, ef_construction = 64);</div>
          </div>

          <div class="metric-card mb-4">
            <div class="pattern-badge">TYPE 4</div>
            <p class="font-bold text-gray-800 mb-1">Full-Text Search Index</p>
            <p class="text-sm text-gray-600 mb-2">Powers hybrid search — combining keyword relevance with vector similarity for RAG pipelines that need both precision and recall.</p>
            <div class="code-block">
<span class="cm">-- GIN index for full-text search (hybrid RAG pattern)</span>
<span class="kw">CREATE INDEX</span> idx_docs_fts
  <span class="kw">ON</span> documents <span class="kw">USING</span> gin(to_tsvector(<span class="st">'english'</span>, title || <span class="st">' '</span> || content));</div>
          </div>

          <div class="metric-card">
            <div class="pattern-badge">TYPE 5</div>
            <p class="font-bold text-gray-800 mb-1">Expression Index on Computed Values</p>
            <p class="text-sm text-gray-600 mb-2">When features require normalized values (e.g., lowercase email for deduplication, date truncation for cohort grouping), expression indexes push computation to write time and eliminate it from query time.</p>
            <div class="code-block">
<span class="cm">-- Pre-compute for ML feature normalization at query time</span>
<span class="kw">CREATE INDEX</span> idx_users_email_lower
  <span class="kw">ON</span> users (lower(email));

<span class="kw">CREATE INDEX</span> idx_events_date_trunc
  <span class="kw">ON</span> events (date_trunc(<span class="st">'day'</span>, created_at));</div>
          </div>
        </div>
      </section>

      <section id="temporal-data" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Temporal Data Modeling: The Most Important Pattern</h2>

        <p class="leading-relaxed mb-4">If there is a single schema decision that separates AI-ready systems from legacy systems, it is how they handle <strong>time</strong>. Most OLTP schemas treat the current state as the only state. AI models require the full history of state transitions — the trajectory that led to current status contains most of the predictive signal.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Three Temporal Modeling Patterns</h3>

          <div class="metric-card mb-4">
            <div class="pattern-badge">PATTERN A — ANTI-PATTERN ❌</div>
            <p class="font-bold text-red-600 mb-2">Mutable Status Fields</p>
            <div class="code-block">
<span class="cm">-- ❌ BAD: History is permanently lost on update</span>
<span class="kw">UPDATE</span> subscriptions
  <span class="kw">SET</span> plan = <span class="st">'starter'</span>, mrr = 49, updated_at = <span class="kw">NOW()</span>
  <span class="kw">WHERE</span> id = 12345;
<span class="cm">-- Previous plan and MRR are now gone forever</span>
<span class="cm">-- Churn prediction model cannot learn from downgrade trajectory</span></div>
          </div>

          <div class="metric-card mb-4">
            <div class="pattern-badge">PATTERN B — GOOD ✅</div>
            <p class="font-bold text-gray-800 mb-2">Event-Sourced State Changes</p>
            <p class="text-sm text-gray-600 mb-2">Every state change is appended as an immutable event. Current state is derived by replaying or querying the latest event per entity.</p>
            <div class="code-block">
<span class="cm">-- ✅ GOOD: Append-only event log preserves full history</span>
<span class="kw">CREATE TABLE</span> subscription_events (
  event_id          <span class="kw">BIGINT PRIMARY KEY</span>,
  subscription_id   <span class="kw">BIGINT NOT NULL</span>,
  event_type        <span class="kw">TEXT NOT NULL CHECK</span>(event_type IN (
                      <span class="st">'created'</span>, <span class="st">'upgraded'</span>, <span class="st">'downgraded'</span>,
                      <span class="st">'paused'</span>, <span class="st">'cancelled'</span>, <span class="st">'renewed'</span>)),
  from_plan         <span class="kw">TEXT</span>,
  to_plan           <span class="kw">TEXT NOT NULL</span>,
  from_mrr          <span class="kw">NUMERIC(10,2)</span>,
  to_mrr            <span class="kw">NUMERIC(10,2) NOT NULL</span>,
  occurred_at       <span class="kw">TIMESTAMPTZ NOT NULL DEFAULT NOW()</span>,
  actor_type        <span class="kw">TEXT NOT NULL CHECK</span>(actor_type IN (<span class="st">'user'</span>, <span class="st">'system'</span>, <span class="st">'billing'</span>))
);

<span class="cm">-- Index for "subscription history in time window" feature query</span>
<span class="kw">CREATE INDEX</span> idx_sub_events_time
  <span class="kw">ON</span> subscription_events (subscription_id, occurred_at <span class="kw">DESC</span>);</div>
          </div>

          <div class="metric-card">
            <div class="pattern-badge">PATTERN C — ENTERPRISE ✅</div>
            <p class="font-bold text-gray-800 mb-2">Bi-Temporal Modeling (System Time + Valid Time)</p>
            <p class="text-sm text-gray-600 mb-2">Tracks both when a fact became true in the real world (valid_time) and when it was recorded in the system (system_time). Essential for regulated industries where retroactive corrections must be auditable.</p>
            <div class="code-block">
<span class="cm">-- Enterprise bi-temporal pattern for BFSI / healthcare</span>
<span class="kw">CREATE TABLE</span> customer_risk_scores (
  record_id         <span class="kw">BIGINT PRIMARY KEY</span>,
  customer_id       <span class="kw">BIGINT NOT NULL</span>,
  risk_score        <span class="kw">NUMERIC(5,2) NOT NULL</span>,
  <span class="cm">-- When this score was valid in the real world</span>
  valid_from        <span class="kw">DATE NOT NULL</span>,
  valid_to          <span class="kw">DATE</span>,
  <span class="cm">-- When this record was entered / corrected in the system</span>
  system_from       <span class="kw">TIMESTAMPTZ NOT NULL DEFAULT NOW()</span>,
  system_to         <span class="kw">TIMESTAMPTZ</span>
);</div>
          </div>
        </div>
      </section>

      <section id="feature-store" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Feature Stores: The Missing Infrastructure Layer</h2>

        <p class="leading-relaxed mb-4">A <strong>feature store</strong> is a specialized data system that sits between your operational database and your AI models. It materializes, versions, and serves the pre-computed features that models consume — ensuring that the feature engineering logic is defined once, executed consistently, and available both at training time and at inference time.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The Training-Serving Skew Problem</p>
          <p class="text-sm">The most common cause of model performance degradation in production is <strong>training-serving skew</strong>: the features used to train the model are computed differently than the features computed at prediction time. A feature store eliminates this by ensuring both paths use identical transformation logic.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Feature Store Schema Architecture</h3>
          <div class="code-block">
<span class="cm">-- Offline feature table (historical, for training)</span>
<span class="kw">CREATE TABLE</span> user_churn_features_offline (
  feature_row_id    <span class="kw">BIGINT PRIMARY KEY</span>,
  user_id           <span class="kw">BIGINT NOT NULL</span>,
  snapshot_date     <span class="kw">DATE NOT NULL</span>,

  <span class="cm">-- Usage features (trailing 30 days)</span>
  logins_last_30d   <span class="kw">INTEGER NOT NULL DEFAULT 0</span>,
  api_calls_last_30d <span class="kw">BIGINT NOT NULL DEFAULT 0</span>,
  data_exports_30d  <span class="kw">INTEGER NOT NULL DEFAULT 0</span>,

  <span class="cm">-- Engagement features</span>
  days_since_login  <span class="kw">INTEGER NOT NULL</span>,
  support_tickets_open <span class="kw">INTEGER NOT NULL DEFAULT 0</span>,
  nps_score         <span class="kw">NUMERIC(3,1)</span>,

  <span class="cm">-- Commercial features</span>
  current_mrr       <span class="kw">NUMERIC(10,2) NOT NULL</span>,
  mrr_change_90d    <span class="kw">NUMERIC(10,2) NOT NULL DEFAULT 0</span>,
  plan_tier         <span class="kw">TEXT NOT NULL</span>,
  months_as_customer <span class="kw">INTEGER NOT NULL</span>,

  <span class="cm">-- Label (for supervised training)</span>
  churned_within_30d <span class="kw">BOOLEAN</span>,

  <span class="kw">UNIQUE</span>(user_id, snapshot_date)
);

<span class="cm">-- Online feature table (low-latency, for real-time inference)</span>
<span class="kw">CREATE TABLE</span> user_churn_features_online (
  user_id           <span class="kw">BIGINT PRIMARY KEY</span>,
  <span class="cm">-- Subset of most-predictive features, updated frequently</span>
  days_since_login  <span class="kw">INTEGER NOT NULL</span>,
  api_calls_last_7d <span class="kw">BIGINT NOT NULL DEFAULT 0</span>,
  open_tickets      <span class="kw">INTEGER NOT NULL DEFAULT 0</span>,
  computed_at       <span class="kw">TIMESTAMPTZ NOT NULL DEFAULT NOW()</span>
);</div>
        </div>

        <p class="leading-relaxed mt-4">The offline table stores the full historical feature set at each snapshot date — used for training, backtesting, and model evaluation. The online table stores only the most current, most frequently refreshed features needed for sub-100ms inference. This two-tier architecture mirrors the approach used by <a href="https://feast.dev/" class="citation" target="_blank" rel="noopener">Feast</a>, <a href="https://www.tecton.ai/" class="citation" target="_blank" rel="noopener">Tecton</a>, and internal feature stores at Uber, LinkedIn, and Meta.</p>
      </section>

      <section id="embedding-schema" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Embedding Schema Patterns for RAG and Semantic Search</h2>

        <p class="leading-relaxed mb-4">As RAG (Retrieval-Augmented Generation) becomes the standard architecture for enterprise AI applications, schemas must accommodate vector embeddings as first-class citizens — not afterthoughts stored in JSON columns or external files.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Standard Embedding Schema Pattern</h3>
          <div class="code-block">
<span class="cm">-- pgvector extension for embedding storage</span>
<span class="kw">CREATE EXTENSION IF NOT EXISTS</span> vector;

<span class="cm">-- Source documents table (normalized)</span>
<span class="kw">CREATE TABLE</span> knowledge_documents (
  document_id     <span class="kw">BIGINT PRIMARY KEY</span>,
  tenant_id       <span class="kw">BIGINT NOT NULL</span>,
  title           <span class="kw">TEXT NOT NULL</span>,
  content         <span class="kw">TEXT NOT NULL</span>,
  content_hash    <span class="kw">TEXT NOT NULL</span>,   <span class="cm">-- SHA-256 for change detection</span>
  source_url      <span class="kw">TEXT</span>,
  document_type   <span class="kw">TEXT NOT NULL</span>,
  created_at      <span class="kw">TIMESTAMPTZ NOT NULL DEFAULT NOW()</span>,
  last_embedded_at <span class="kw">TIMESTAMPTZ</span>    <span class="cm">-- NULL = needs embedding</span>
);

<span class="cm">-- Chunk-level embeddings (separate table for indexing performance)</span>
<span class="kw">CREATE TABLE</span> document_chunks (
  chunk_id        <span class="kw">BIGINT PRIMARY KEY</span>,
  document_id     <span class="kw">BIGINT NOT NULL REFERENCES</span> knowledge_documents,
  tenant_id       <span class="kw">BIGINT NOT NULL</span>,
  chunk_index     <span class="kw">INTEGER NOT NULL</span>,
  chunk_text      <span class="kw">TEXT NOT NULL</span>,
  token_count     <span class="kw">INTEGER NOT NULL</span>,
  embedding       <span class="kw">vector(1536)</span>,    <span class="cm">-- OpenAI text-embedding-3-small dimensions</span>
  embedding_model <span class="kw">TEXT NOT NULL</span>,   <span class="cm">-- 'text-embedding-3-small' for migration tracking</span>
  embedded_at     <span class="kw">TIMESTAMPTZ</span>,
  <span class="kw">UNIQUE</span>(document_id, chunk_index)
);

<span class="cm">-- HNSW index: 471 QPS at 99% recall on 50M vectors (Timescale benchmark)</span>
<span class="kw">CREATE INDEX</span> idx_chunks_embedding_hnsw
  <span class="kw">ON</span> document_chunks <span class="kw">USING</span> hnsw (embedding vector_cosine_ops)
  <span class="kw">WITH</span> (m = 16, ef_construction = 64);

<span class="cm">-- Partial index — only index completed embeddings</span>
<span class="kw">CREATE INDEX</span> idx_chunks_tenant_embedded
  <span class="kw">ON</span> document_chunks (tenant_id, embedded_at)
  <span class="kw">WHERE</span> embedding <span class="kw">IS NOT NULL</span>;</div>

          <p class="leading-relaxed mt-4 text-sm text-gray-700">Key design decisions in this schema: (1) the <code>content_hash</code> column enables detecting stale embeddings when source content changes; (2) <code>embedding_model</code> tracks which model version produced each embedding, enabling selective re-embedding when models are upgraded; (3) <code>last_embedded_at = NULL</code> serves as a work queue for background embedding jobs; (4) the separate <code>document_chunks</code> table keeps the HNSW index compact and fast by excluding the large <code>content</code> text column.</p>
        </div>
      </section>

      <!-- NATURE IMAGE 2 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(2,32,62,0.11);">
        <img src="/static/img-db-schema-2.jpg" alt="Ancient forest canopy — layered, organised, each element supporting the whole" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          A mature forest organises itself in layers — canopy, understorey, floor — each with a distinct role. A healthy schema does the same.
        </p>
      </div>

      <section id="anti-patterns" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Anti-Patterns That Silently Kill AI Projects</h2>

        <div class="warning-box mb-4">
          <div class="label">⚠ ANTI-PATTERN 1: The God Table</div>
          <p class="text-sm">A single <code>events</code> or <code>activity_log</code> table with an <code>event_data JSONB</code> column for everything. While initially flexible, this pattern makes type-safe feature engineering impossible. AI pipelines cannot infer schema from JSON, cannot enforce NOT NULL constraints on event fields, and cannot use typed indexes. The technical debt compounds as the model grows.</p>
        </div>

        <div class="warning-box mb-4">
          <div class="label">⚠ ANTI-PATTERN 2: Float Timestamps</div>
          <p class="text-sm">Storing timestamps as Unix epoch floats or integers instead of <code>TIMESTAMPTZ</code>. This prevents the database from using timezone-aware temporal functions, breaks window functions used in feature engineering, and causes subtle bugs in DST-affected time ranges.</p>
        </div>

        <div class="warning-box mb-4">
          <div class="label">⚠ ANTI-PATTERN 3: Storing Embeddings in Application Memory</div>
          <p class="text-sm">Some teams avoid vector columns and instead load all embeddings into application memory (Python dicts, NumPy arrays) at startup. This creates cold-start delays, limits dataset size to available RAM, prevents multi-tenant isolation, and makes embeddings invisible to database monitoring and backup processes.</p>
        </div>

        <div class="warning-box">
          <div class="label">⚠ ANTI-PATTERN 4: No Tenant Isolation in Multi-Tenant AI</div>
          <p class="text-sm">Multi-tenant SaaS applications that store all tenants' embeddings in the same vector index without row-level filtering create two risks: (1) information leakage between tenants during approximate nearest-neighbor search, and (2) quality degradation as one large tenant's data drowns out smaller tenants in retrieval. The fix: always include <code>tenant_id</code> as a pre-filter in vector queries.</p>
        </div>
      </section>

      <section id="migration" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Migration Strategy: From Legacy Schema to AI-Ready</h2>

        <p class="leading-relaxed mb-4">Most teams cannot rebuild their entire schema from scratch. The practical path to AI readiness is an incremental migration strategy that adds AI capabilities without disrupting operational systems.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Four-Phase Migration Roadmap</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#1B6CA8;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;">1</span>
                <p class="font-bold text-gray-800">Audit & Instrument (Weeks 1–2)</p>
              </div>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Run ThunderScan AI Readiness assessment</li>
                <li>• Identify UPDATE patterns on business-critical state</li>
                <li>• Map all temporal queries lacking indexes</li>
                <li>• Document all implicit enum / magic integer patterns</li>
              </ul>
            </div>
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#1B6CA8;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;">2</span>
                <p class="font-bold text-gray-800">Add Temporal Infrastructure (Weeks 3–5)</p>
              </div>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Create event log tables for key state entities</li>
                <li>• Add composite temporal indexes on high-query tables</li>
                <li>• Backfill historical snapshots from audit logs where available</li>
                <li>• Set up change-data-capture triggers for dual-write</li>
              </ul>
            </div>
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#1B6CA8;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;">3</span>
                <p class="font-bold text-gray-800">Build Feature Store (Weeks 6–8)</p>
              </div>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Create offline feature tables from event logs</li>
                <li>• Define feature transformation SQL/dbt models</li>
                <li>• Schedule materialization pipelines (daily/hourly)</li>
                <li>• Validate feature distributions against business expectations</li>
              </ul>
            </div>
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#1B6CA8;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;">4</span>
                <p class="font-bold text-gray-800">Add Embedding Infrastructure (Weeks 9–12)</p>
              </div>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Install pgvector or provision dedicated vector DB</li>
                <li>• Create document and chunk tables with HNSW indexes</li>
                <li>• Build background embedding pipeline with staleness detection</li>
                <li>• Implement hybrid search combining BM25 + vector similarity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="checklist" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">AI Schema Readiness Checklist</h2>
        <p class="leading-relaxed mb-4">Use this checklist to assess whether your current schema is ready to support AI workloads. Each item maps to a specific failure mode in AI pipelines when not addressed.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="success-box">
            <div class="label">✓ TEMPORAL COMPLETENESS</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ All business-critical state changes recorded as events</li>
              <li>□ Timestamps stored as TIMESTAMPTZ (not floats)</li>
              <li>□ Composite (entity_id, created_at) indexes present</li>
              <li>□ Historical backfill strategy defined</li>
            </ul>
          </div>
          <div class="success-box">
            <div class="label">✓ SCHEMA CONSISTENCY</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ Snake_case naming enforced across all tables</li>
              <li>□ Status fields use CHECK constraints not integers</li>
              <li>□ Boolean columns prefixed with is_ / has_</li>
              <li>□ FK naming follows {table}_id convention</li>
            </ul>
          </div>
          <div class="success-box">
            <div class="label">✓ AI INDEXING</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ HNSW vector index on embedding columns</li>
              <li>□ Full-text GIN index on searchable content</li>
              <li>□ Partial indexes on high-value subsets</li>
              <li>□ Expression indexes on normalized lookup columns</li>
            </ul>
          </div>
          <div class="success-box">
            <div class="label">✓ FEATURE INFRASTRUCTURE</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ Offline feature table per ML use case defined</li>
              <li>□ Online feature table for real-time inference</li>
              <li>□ Feature materialization pipeline scheduled</li>
              <li>□ Training-serving skew validation in place</li>
            </ul>
          </div>
          <div class="success-box">
            <div class="label">✓ EMBEDDING MANAGEMENT</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ content_hash column for change detection</li>
              <li>□ embedding_model column tracks model version</li>
              <li>□ last_embedded_at serves as work queue sentinel</li>
              <li>□ tenant_id pre-filter on all vector queries</li>
            </ul>
          </div>
          <div class="success-box">
            <div class="label">✓ GOVERNANCE</div>
            <ul class="text-sm space-y-1 mt-2">
              <li>□ PII columns annotated for masking in AI pipelines</li>
              <li>□ Retention policies enforce data lifecycle</li>
              <li>□ Row-level security for multi-tenant isolation</li>
              <li>□ Schema migrations tracked and versioned</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Conclusion</h2>
        <p class="leading-relaxed mb-4">The database schema is not a backend implementation detail — it is the foundational constraint on everything an AI system can learn and do. A schema that was designed purely for transactional performance will systematically limit the quality, speed, and maintainability of every AI initiative built on top of it.</p>

        <p class="leading-relaxed mb-4">The seven patterns covered in this article — temporal event modeling, strategic denormalization, AI-optimized indexing, feature store architecture, embedding schema design, anti-pattern avoidance, and incremental migration — form a coherent framework for making any production database AI-ready without a full rebuild.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The bottom line for engineering leaders:</p>
          <p>Every month that business-critical state changes are overwritten rather than recorded as events is a month of training signal permanently lost. The cost of retrofitting temporal modeling after the fact — backfilling history from incomplete audit logs, retraining models on partial data — is an order of magnitude higher than designing it correctly from the start.</p>
          <p class="mt-3">The organizations that will lead the next decade of AI-driven competition are not the ones with the best models. They are the ones with the best data infrastructure behind those models.</p>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>World Journal of Advanced Engineering Technology and Sciences. (2025). <a href="https://wjaets.com/sites/default/files/fulltext_pdf/WJAETS-2025-0633.pdf" class="citation" target="_blank" rel="noopener">Data Modeling for AI-Ready Systems.</a></li>
            <li>Acceldata. (2025). <a href="https://www.acceldata.io/blog/data-modeling-best-practices-optimizing-schema-design-for-scalability" class="citation" target="_blank" rel="noopener">Data Modeling Best Practices: Optimizing Schema Design for Scalability.</a></li>
            <li>TigerData / Timescale. (May 2025). <a href="https://dev.to/tigerdata/postgresql-vs-qdrant-for-vector-search-50m-embedding-benchmark-3hhe" class="citation" target="_blank" rel="noopener">PostgreSQL vs. Qdrant for Vector Search: 50M Embedding Benchmark.</a> 471 QPS at 99% recall with pgvectorscale.</li>
            <li>Gartner. (2025). <a href="https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk" class="citation" target="_blank" rel="noopener">Lack of AI-Ready Data Puts AI Projects at Risk.</a> Gartner Press Release, Feb 26, 2025.</li>
            <li>Forrester Research. (2023). <a href="https://www.forrester.com/report/millions-lost-in-2023-due-to-poor-data-quality-potential-for-billions-to-be-lost-with-ai-without-intervention/RES181258" class="citation" target="_blank" rel="noopener">Millions Lost in 2023 Due to Poor Data Quality.</a> Forrester Report RES181258.</li>
          </ol>
        </div>
      </section>

    </div><!-- end main content -->
  </div><!-- end grid -->
</div>

<!-- SHARE BAR -->
<div class="container mx-auto px-4 max-w-6xl pb-8 no-print">
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:2.5rem;">
    <div></div>
    <div>
    <div style="background:#f0f6fb;border:1.5px solid #dce8f5;border-radius:14px;padding:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
    <div>
      <div style="font-family:'Inter',sans-serif;font-size:1rem;font-weight:700;color:#02203E;margin-bottom:4px;">Found this useful?</div>
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more architects build AI-ready data layers.</div>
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
      <a href="/thesis/OpenClaw-Security-Risk-and-the-SaaS-Reckoning" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#dc2626';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#dc2626;background:rgba(220,38,38,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Security</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">OpenClaw: Security Risk and the SaaS Reckoning</div>
      </a>
      <a href="/thesis/Vector-Databases-and-Embedding-Architecture" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#6366f1';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#6366f1;background:rgba(99,102,241,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Infrastructure</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">Vector Databases &amp; Embedding Architecture</div>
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
