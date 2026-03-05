import { Hono } from 'hono'
export const articleVectorDbApp = new Hono()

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
  .metric-card, .phase-card, .industry-card, .db-card {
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
    <a href="/thesis/Database-Schema-Design-for-AI-Ready-Systems" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Database Schema Design for AI-Ready Systems</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Database Design Anti-Patterns: God Tables & EAV</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleVectorDbApp.get('/thesis/Vector-Databases-and-Embedding-Architecture', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Vector Databases and Embedding Architecture for Enterprise AI — Thor ThunderScan Thesis</title>
  <meta property="og:title" content="Vector Databases and Embedding Architecture for Enterprise AI"/>
  <meta property="og:description" content="A comprehensive guide to vector databases, embedding models, and the architectural patterns for integrating semantic search and AI memory into enterprise applications."/>
  <meta property="og:image" content="${baseUrl}/static/og-vector-db.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/Vector-Databases-and-Embedding-Architecture"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-vector-db.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%);
      color: white; padding: 2.8rem 0 2.4rem;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 2.4rem;
      align-items: center;
      text-align: left;
    }
    .hero-stat-panel {
      display: flex; flex-direction: column; gap: 0;
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 14px;
      overflow: hidden;
      min-width: 200px;
      flex-shrink: 0;
    }
    .hero-stat {
      padding: 18px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .hero-stat:last-child { border-bottom: none; }
    @media (max-width: 680px) {
      .hero-grid { grid-template-columns: 1fr; gap: 1.6rem; }
      .hero-stat-panel { min-width: unset; }
    }
    .section { margin-bottom: 3rem; }
    .subsection { margin-bottom: 2rem; padding-left: 1.5rem; border-left: 4px solid #1B6CA8; }
    .highlight-box { background: #f0f6fb; border-left: 4px solid #1B6CA8; padding: 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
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
    .kw { color: #f6ad55; }
    .cm { color: #68d391; }
    .st { color: #90cdf4; }
    .pattern-badge { display: inline-block; background: rgba(27,108,168,0.1); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin-bottom: 8px; border: 1px solid rgba(27,108,168,0.2); }
    .warning-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    html { scroll-padding-top: 80px; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.88rem; }
    th { background: #02203E; color: white; padding: 0.7rem 0.9rem; text-align: left; font-weight: 600; }
    td { padding: 0.6rem 0.9rem; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }
    .db-card { border: 2px solid #e2e8f0; border-radius: 1rem; padding: 1.5rem; margin-bottom: 1.5rem; transition: all 0.3s; background: white; }
    .db-card:hover { border-color: #1B6CA8; box-shadow: 0 6px 20px rgba(27,108,168,0.1); }
    .db-name { font-family: 'Merriweather', serif; font-size: 1.3rem; font-weight: 700; color: #02203E; margin-bottom: 4px; }
    .db-tagline { color: #1B6CA8; font-size: 0.85rem; font-weight: 600; margin-bottom: 12px; }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
${ARTICLE_NAV}

<div class="article-branded-header">
  <div class="container mx-auto px-4 max-w-6xl">
    <div class="hero-grid">

      <!-- LEFT: title + meta -->
      <div>
        <!-- combined eyebrow + tag pill -->
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
          <span style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.11);border:1px solid rgba(255,255,255,0.22);border-radius:20px;padding:4px 14px;">
            <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.7rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.07em;color:rgba(255,255,255,0.9);">THOR THUNDERSCAN · THESIS</span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.35);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-layer-group" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">AI Infrastructure</span>
          </span>
        </div>

        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">Vector Databases and Embedding Architecture for Enterprise AI</h1>

        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">How to Choose, Architect, and Operate the Semantic Search Infrastructure Behind RAG Pipelines, AI Agents, and Recommendation Engines</p>

        <!-- author row -->
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>

      <!-- RIGHT: date + actions panel -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">October 9, 2025</div>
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
    <div class="lg:col-span-1">
      <div class="toc">
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
        <a href="#executive-summary">Executive Summary</a>
        <a href="#what-vectors-solve">What Vector Databases Actually Solve</a>
        <a href="#how-embeddings-work">How Embeddings Work</a>
        <a href="#hnsw-deep-dive">HNSW: The Algorithm Behind the Magic</a>
        <a href="#database-comparison">Database Comparison: Top 6</a>
        <a href="#architecture-patterns">Enterprise Architecture Patterns</a>
        <a href="#rag-pipeline">Production RAG Pipeline Design</a>
        <a href="#embedding-models">Choosing Embedding Models</a>
        <a href="#chunking-strategy">Chunking Strategy</a>
        <a href="#multi-tenant">Multi-Tenant Vector Architecture</a>
        <a href="#performance">Performance Optimization</a>
        <a href="#decision-framework">Decision Framework</a>
        <a href="#conclusion">Conclusion</a>
      </div>
    </div>

    <div class="lg:col-span-3">

      <section id="executive-summary" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Executive Summary</h2>
        <p class="leading-relaxed mb-6">The vector database market grew from <span class="font-bold" style="color:#1B6CA8;">$1.6 billion in 2023 to a projected $10.6 billion by 2032</span> — a 23.5% CAGR driven almost entirely by the explosion of Retrieval-Augmented Generation (RAG) applications and enterprise AI deployments. Yet most engineering teams making vector database decisions in 2025 are choosing based on marketing materials rather than production evidence.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The core architectural insight:</p>
          <p>The debate is not "vector database vs. relational database." Every production AI system uses both — relational stores for governance, transactions, and metadata; vector stores for semantic retrieval. The decision is where to draw the boundary between them, and for most companies, that boundary is closer to the relational side than vendor marketing suggests.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="metric-card text-center">
            <div class="metric-value">$10.6B</div>
            <div class="text-sm text-gray-600 mt-1">projected vector database market by 2032 — up from $1.6B in 2023 (SNS Insider, 23.5% CAGR)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">471 QPS</div>
            <div class="text-sm text-gray-600 mt-1">pgvectorscale at 99% recall on 50M vectors (Timescale, May 2025)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">Hybrid</div>
            <div class="text-sm text-gray-600 mt-1">Every production AI system uses both vector and relational stores — the debate is only where to draw the boundary</div>
          </div>
        </div>
      </section>

      <section id="what-vectors-solve" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">What Vector Databases Actually Solve</h2>
        <p class="leading-relaxed mb-4">Before choosing a vector database, it is worth understanding exactly what problem the technology solves — and equally importantly, what it does not solve. Vector databases excel at one specific operation: given a query vector, find the N most similar vectors in the index. This "approximate nearest neighbor" search is the foundation of semantic retrieval.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Where SQL Cannot Go</h3>
          <p class="leading-relaxed mb-3">Traditional databases can answer "find all documents where category = 'finance' and date > '2024-01-01'." They cannot answer "find the 10 documents most semantically similar to this query." Similarity search requires comparing a query vector against every indexed vector and returning the closest matches — an operation that does not map to SQL's equality and range predicates.</p>

          <table>
            <thead><tr><th>Query Type</th><th>SQL Database</th><th>Vector Database</th></tr></thead>
            <tbody>
              <tr><td>"Find user with id = 12345"</td><td>✅ Primary key lookup — O(1)</td><td>❌ Not designed for this</td></tr>
              <tr><td>"Find all active users from last 30 days"</td><td>✅ Index scan — efficient</td><td>❌ No native temporal support</td></tr>
              <tr><td>"Find the 10 most similar documents to this query"</td><td>❌ Requires full table scan</td><td>✅ HNSW search — O(log n)</td></tr>
              <tr><td>"Find similar documents that are also from this tenant"</td><td>❌ No vector distance</td><td>✅ Pre-filtered ANN search</td></tr>
              <tr><td>"Find documents matching both keywords AND semantic intent"</td><td>⚠ Full-text only</td><td>✅ Hybrid BM25 + vector</td></tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Seven Production Use Cases</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-search mr-2" style="color:#1B6CA8;"></i>RAG Applications</p>
              <p class="text-sm text-gray-600">The dominant 2025 use case. Retrieve relevant context from a knowledge base before passing it to an LLM. Quality of retrieval determines quality of LLM response. Powers enterprise chatbots, documentation search, and support systems.</p>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-brain mr-2" style="color:#1B6CA8;"></i>Semantic Search</p>
              <p class="text-sm text-gray-600">Search by meaning, not keywords. "Running shoes for wide feet" finds "broad-fit athletic footwear" even with zero keyword overlap. Essential for product discovery, knowledge management, and code search.</p>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-robot mr-2" style="color:#1B6CA8;"></i>Agent Memory</p>
              <p class="text-sm text-gray-600">AI agents need episodic memory — the ability to recall relevant past interactions or knowledge. Vector search retrieves semantically relevant memories in sub-100ms, enabling agents to maintain coherent context across long sessions.</p>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-thumbs-up mr-2" style="color:#1B6CA8;"></i>Recommendation Systems</p>
              <p class="text-sm text-gray-600">Match users to items by embedding proximity. Unlike collaborative filtering on explicit ratings, behavioral embeddings capture preferences users never articulated. Powers Netflix-style "because you watched..." at scale.</p>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-shield-virus mr-2" style="color:#1B6CA8;"></i>Anomaly Detection</p>
              <p class="text-sm text-gray-600">Flag transactions or events far from the expected cluster in embedding space. Vector distance identifies outliers more naturally than threshold-based rules for fraud detection and security monitoring.</p>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-copy mr-2" style="color:#1B6CA8;"></i>Deduplication</p>
              <p class="text-sm text-gray-600">Detect near-duplicate content at scale. Find documents that are semantically equivalent even when phrased differently — critical for data cleaning pipelines and content moderation systems.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- NATURE IMAGE 1 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(13,27,42,0.13);">
        <img src="/static/img-vector-db-1.jpg" alt="Milky Way over a mountain range — infinite points of light mapping an unseen geometry" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          Every star in the Milky Way has coordinates. Every word in a sentence has a vector. Both systems let you measure proximity in spaces too vast to navigate by hand.
        </p>
      </div>

      <section id="how-embeddings-work" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">How Embeddings Work: The Foundation</h2>

        <p class="leading-relaxed mb-4">An embedding is a dense numerical representation of a piece of content — text, image, audio, code — as a vector of floating-point numbers. The key property: semantically similar content produces geometrically nearby vectors. "The capital of France" and "Paris is the largest city in France" will have similar embeddings even though they share few words.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">From Text to Vectors: The Pipeline</h3>
          <div style="background:#f0f6fb;border:1px solid #dce8f5;border-radius:0.75rem;padding:1.5rem;margin-bottom:1rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div style="text-align:center;flex:1;min-width:100px;">
                <div style="background:#02203E;color:white;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;margin-bottom:6px;">Source Text</div>
                <div style="font-size:0.75rem;color:#4a5568;">"Database schema affects AI model quality"</div>
              </div>
              <div style="color:#1B6CA8;font-size:1.2rem;">→</div>
              <div style="text-align:center;flex:1;min-width:100px;">
                <div style="background:#1B6CA8;color:white;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;margin-bottom:6px;">Chunking</div>
                <div style="font-size:0.75rem;color:#4a5568;">512-token chunks with 50-token overlap</div>
              </div>
              <div style="color:#1B6CA8;font-size:1.2rem;">→</div>
              <div style="text-align:center;flex:1;min-width:100px;">
                <div style="background:#2D8CC4;color:white;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;margin-bottom:6px;">Embedding Model</div>
                <div style="font-size:0.75rem;color:#4a5568;">text-embedding-3-small (1536 dims)</div>
              </div>
              <div style="color:#1B6CA8;font-size:1.2rem;">→</div>
              <div style="text-align:center;flex:1;min-width:100px;">
                <div style="background:#38a169;color:white;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;margin-bottom:6px;">Vector</div>
                <div style="font-size:0.75rem;color:#4a5568;">[0.023, -0.891, 0.445, ...]  × 1536</div>
              </div>
              <div style="color:#1B6CA8;font-size:1.2rem;">→</div>
              <div style="text-align:center;flex:1;min-width:100px;">
                <div style="background:#4a5568;color:white;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;margin-bottom:6px;">HNSW Index</div>
                <div style="font-size:0.75rem;color:#4a5568;">Navigable graph for O(log n) search</div>
              </div>
            </div>
          </div>

          <p class="leading-relaxed text-sm text-gray-600">At query time, the user's question goes through the same embedding model to produce a query vector. The vector database then finds the stored vectors with the smallest distance (cosine similarity or dot product) to the query vector. This retrieval takes 1–100ms even across millions of chunks.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Distance Metrics: Choosing the Right One</h3>
          <table>
            <thead><tr><th>Metric</th><th>Formula</th><th>When to Use</th><th>Notes</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Cosine Similarity</strong></td>
                <td>cos(θ) = A·B / (‖A‖‖B‖)</td>
                <td>Text embeddings, semantic search, RAG</td>
                <td>Measures angle between vectors; robust to magnitude variation. Best default choice for text.</td>
              </tr>
              <tr>
                <td><strong>Dot Product</strong></td>
                <td>A·B = Σ(aᵢ × bᵢ)</td>
                <td>Recommendation systems with pre-normalized vectors</td>
                <td>Faster than cosine (no normalization step); requires unit-normalized vectors for meaningful comparison.</td>
              </tr>
              <tr>
                <td><strong>Euclidean (L2)</strong></td>
                <td>‖A-B‖ = √Σ(aᵢ-bᵢ)²</td>
                <td>Image embeddings, clustering tasks</td>
                <td>Measures absolute distance in vector space. More sensitive to magnitude than cosine. Good for clustering.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="hnsw-deep-dive" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">HNSW: The Algorithm Powering Modern Vector Search</h2>

        <p class="leading-relaxed mb-4">Hierarchical Navigable Small World (HNSW) is the index algorithm used by Pinecone, Qdrant, Weaviate, pgvector, and most other production vector databases. Understanding HNSW is essential for tuning index parameters for your workload.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">How HNSW Works</h3>
          <p class="leading-relaxed mb-3">HNSW builds a multi-layer graph where each layer is a navigable small world network. The top layers are sparse (few nodes, long-range connections for fast traversal) and the bottom layer is dense (all nodes, short-range connections for precise search). At query time, the algorithm starts at the top layer and greedily navigates toward the query vector, refining the search in each successive denser layer.</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2">Key HNSW Parameters</p>
              <div style="background:#1a202c;color:#e2e8f0;padding:1rem;border-radius:0.5rem;font-family:'Courier New',monospace;font-size:0.8rem;line-height:1.6;">
<span style="color:#f6ad55;">CREATE INDEX</span> idx_hnsw
  <span style="color:#f6ad55;">ON</span> chunks <span style="color:#f6ad55;">USING</span> hnsw (embedding)
  <span style="color:#f6ad55;">WITH</span> (
    m = 16,             <span style="color:#68d391;">-- connections per node</span>
    ef_construction = 64 <span style="color:#68d391;">-- build quality</span>
  );</div>
              <ul class="text-sm text-gray-600 mt-3 space-y-1">
                <li><strong>m</strong> (default 16): edges per node. Higher = better recall, larger index</li>
                <li><strong>ef_construction</strong> (default 64): build quality. Higher = slower build, better recall</li>
                <li><strong>ef_search</strong>: query quality. Higher = slower query, better recall</li>
              </ul>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2">Recall vs. Performance Trade-offs</p>
              <table style="font-size:0.8rem;margin:0;">
                <thead><tr><th style="padding:4px 8px;">m</th><th style="padding:4px 8px;">ef</th><th style="padding:4px 8px;">Recall@10</th><th style="padding:4px 8px;">QPS</th></tr></thead>
                <tbody>
                  <tr><td style="padding:4px 8px;">8</td><td style="padding:4px 8px;">64</td><td style="padding:4px 8px;">95%</td><td style="padding:4px 8px;">~800</td></tr>
                  <tr><td style="padding:4px 8px;">16</td><td style="padding:4px 8px;">64</td><td style="padding:4px 8px;">97%</td><td style="padding:4px 8px;">~500</td></tr>
                  <tr><td style="padding:4px 8px;">32</td><td style="padding:4px 8px;">128</td><td style="padding:4px 8px;">99%</td><td style="padding:4px 8px;">~200</td></tr>
                  <tr><td style="padding:4px 8px;">64</td><td style="padding:4px 8px;">256</td><td style="padding:4px 8px;">99.5%</td><td style="padding:4px 8px;">~80</td></tr>
                </tbody>
              </table>
              <p class="text-xs text-gray-500 mt-2">Approximate values for 1M vectors, 1536 dimensions. Production benchmarks vary significantly by hardware and dataset.</p>
            </div>
          </div>
        </div>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">Critical insight on recall benchmarks:</p>
          <p class="text-sm">Performance benchmarks only mean something with a recall number attached. Comparing "10ms at 90% recall" to "50ms at 99% recall" is meaningless — they solve different problems. A RAG system at 95% recall misses 1 in 20 relevant documents. At 99%, it misses 1 in 100. That difference determines whether your AI application regularly provides incomplete context or almost never does.</p>
        </div>
      </section>

      <section id="database-comparison" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Vector Database Comparison: The Six That Matter</h2>

        <p class="leading-relaxed mb-4">The vector database landscape has over 20 options in 2025. Based on market adoption, production maturity, and the majority of enterprise use cases, six databases cover approximately 80% of production deployments. Here is an honest comparison — without vendor marketing.</p>

        <div class="db-card">
          <div class="db-name">Pinecone</div>
          <div class="db-tagline">Best managed solution · Zero operational overhead · Production-proven at billions of vectors</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> Fully managed, serverless</div>
            <div><strong>Performance:</strong> ~5–10ms p99 at small scale; higher at production vector counts</div>
            <div><strong>Pricing:</strong> $0.33/GB storage + ops; free tier</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Building commercial AI products, need zero ops</li>
                <li>• Team lacks database operational expertise</li>
                <li>• Need SLA guarantees and enterprise support</li>
                <li>• Time-to-market matters more than cost</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Tight budget (&gt;10M vectors gets expensive fast)</li>
                <li>• Need full infrastructure control</li>
                <li>• Already have PostgreSQL with pgvector capability</li>
                <li>• Vendor lock-in is a concern</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="db-card">
          <div class="db-name">Milvus / Zilliz Cloud</div>
          <div class="db-tagline">Best open-source option · 40K+ GitHub stars · Proven at billions of vectors</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> Open-source (Apache 2.0)</div>
            <div><strong>Performance:</strong> Single-digit ms, sub-30ms p95</div>
            <div><strong>Pricing:</strong> Free (infra costs); Zilliz managed from $99/mo</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Billion-scale vector needs</li>
                <li>• Have strong data engineering capacity</li>
                <li>• Cost-sensitivity with large datasets (saves 70%+ vs managed)</li>
                <li>• Need maximum infrastructure control</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Small team or early-stage startup</li>
                <li>• Under 10M vectors (over-engineered)</li>
                <li>• No Kubernetes operational experience</li>
                <li>• Need fastest time to production</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="db-card">
          <div class="db-name">Weaviate</div>
          <div class="db-tagline">Best hybrid search · Exceptional documentation · Native BM25 + vector fusion</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> Open-source + managed cloud</div>
            <div><strong>Performance:</strong> Sub-100ms for RAG at &lt;50M vectors</div>
            <div><strong>Pricing:</strong> OSS free; Cloud $25/mo after 14-day trial</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Need hybrid search (vectors + keywords + filters)</li>
                <li>• Building RAG systems under 50M vectors</li>
                <li>• Value excellent documentation for fast POC</li>
                <li>• Want modular architecture (swap embedding models)</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Need absolute maximum throughput</li>
                <li>• Scale above 100M vectors</li>
                <li>• Very tight budget (14-day trial limit)</li>
                <li>• Prefer REST API over GraphQL</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="db-card">
          <div class="db-name">Qdrant</div>
          <div class="db-tagline">Best free tier · Rust-native efficiency · Excellent filtering at moderate scale</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> Open-source + managed</div>
            <div><strong>Performance:</strong> 1ms p99 (small), 626 QPS at 1M vectors</div>
            <div><strong>Pricing:</strong> 1GB free forever; $25/mo paid</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Budget-conscious (best free tier in market)</li>
                <li>• Need complex metadata filtering</li>
                <li>• Under 50M vectors</li>
                <li>• Edge or on-device deployment needed</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Above 50M vectors (performance degrades)</li>
                <li>• High concurrent write workloads</li>
                <li>• Need largest ecosystem / community support</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="db-card" style="border-color:#1B6CA8;background:#f0f6fb;">
          <div class="db-name">pgvector + pgvectorscale</div>
          <div class="db-tagline">Best for PostgreSQL shops · 471 QPS at 99% recall on 50M vectors · Zero additional infrastructure</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> PostgreSQL extensions</div>
            <div><strong>Performance:</strong> 471 QPS at 99% recall, 50M vectors</div>
            <div><strong>Pricing:</strong> Free (existing PostgreSQL infra)</div>
          </div>
          <div class="highlight-box" style="margin:0.5rem 0 1rem 0;padding:1rem;">
            <p class="text-sm font-semibold" style="color:#02203E;">May 2025 Benchmark (Timescale):</p>
            <p class="text-sm">pgvectorscale with DiskANN + Statistical Binary Quantization: <strong>471 QPS at 99% recall on 50M vectors</strong> — 11.4x better than Qdrant (41 QPS) at the same recall level. p95 latency 28x lower than Pinecone s1 at 99% recall. Cost savings: ~75% vs managed vector databases at comparable workloads.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Already running PostgreSQL (most B2B SaaS)</li>
                <li>• Need vectors alongside relational data in same queries</li>
                <li>• Under 100M vectors</li>
                <li>• Strong cost-efficiency requirement</li>
                <li>• Want to reduce system complexity</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Above 100M vectors (architectural limits)</li>
                <li>• Pure vector workload at very high throughput</li>
                <li>• No PostgreSQL expertise on team</li>
                <li>• ORM doesn't support pgvector (check Prisma gaps)</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="db-card">
          <div class="db-name">Elasticsearch</div>
          <div class="db-tagline">Best for existing Elastic users · Battle-tested reliability · Unified search + vectors</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
            <div><strong>Type:</strong> Search engine + vector</div>
            <div><strong>Performance:</strong> ~260ms exact kNN, sub-50ms with ANN+quantization</div>
            <div><strong>Pricing:</strong> Elastic Cloud / self-hosted</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="font-semibold text-green-700 mb-1">✅ Choose When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Already running Elasticsearch for search/logging</li>
                <li>• Need traditional search + semantic in one system</li>
                <li>• Value decade of production operational maturity</li>
              </ul>
            </div>
            <div>
              <p class="font-semibold text-red-600 mb-1">⚠ Avoid When</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Pure vector workload (specialized DBs win)</li>
                <li>• Greenfield project (too much overhead)</li>
                <li>• Cost-sensitive (Elastic Cloud is expensive)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="architecture-patterns" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Enterprise Architecture Patterns</h2>

        <p class="leading-relaxed mb-4">After reviewing production AI deployments, four architecture patterns account for the vast majority of enterprise vector database implementations in 2025. Each pattern reflects a specific set of scale, complexity, and operational constraints.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Pattern 1: Hybrid RAG (The Standard — 80% of Enterprise RAG)</h3>
          <div style="background:#1a202c;color:#e2e8f0;padding:1.5rem;border-radius:0.75rem;font-family:'Courier New',monospace;font-size:0.82rem;overflow-x:auto;margin:1rem 0;line-height:1.6;">
<span style="color:#68d391;">┌─────────────────────────────────────────────────────┐</span>
<span style="color:#68d391;">│                  HYBRID RAG ARCHITECTURE             │</span>
<span style="color:#68d391;">└─────────────────────────────────────────────────────┘</span>

<span style="color:#90cdf4;">User Query</span>
     │
     ▼
<span style="color:#f6ad55;">Embedding API</span> (text-embedding-3-small)
     │
     ├──▶ <span style="color:#68d391;">pgvector / Pinecone</span>    ← ANN search (semantic)
     │       Returns top-K chunk IDs + scores
     │
     ├──▶ <span style="color:#68d391;">PostgreSQL (BM25)</span>      ← Full-text search (keyword)
     │       Returns top-K document IDs + BM25 scores
     │
     ▼
<span style="color:#f6ad55;">Reciprocal Rank Fusion</span>    ← Combines semantic + keyword scores
     │
     ▼
<span style="color:#68d391;">Top-K Chunks Retrieved</span> from PostgreSQL (full text)
     │
     ▼
<span style="color:#f6ad55;">LLM API</span> (with retrieved context injected into prompt)
     │
     ▼
<span style="color:#90cdf4;">Response to User</span></div>
          <p class="text-sm text-gray-600 leading-relaxed">The hybrid approach combines vector similarity (captures semantic intent) with keyword matching (captures exact terms, product names, error codes). Reciprocal Rank Fusion (RRF) merges the two result sets. This outperforms pure vector search in enterprise applications where queries often include specific technical terms, names, or identifiers.</p>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Pattern 2: Startup-Optimal (PostgreSQL + pgvector)</h3>
          <p class="leading-relaxed mb-3">For companies under 50M vectors running PostgreSQL, pgvector provides 80% of dedicated vector database performance at 0% of the additional operational cost. The 2025 Timescale benchmarks change the recommendation for early-stage companies: do not add a dedicated vector database until you have empirical evidence that pgvector cannot meet your SLAs.</p>

          <div class="success-box">
            <div class="label">✓ THE STARTUP STACK (RECOMMENDED FOR &lt;50M VECTORS)</div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
              <div class="text-sm">
                <p class="font-semibold text-gray-700">Relational + Vector</p>
                <p class="text-gray-600">PostgreSQL + pgvector + pgvectorscale</p>
              </div>
              <div class="text-sm">
                <p class="font-semibold text-gray-700">Object Storage</p>
                <p class="text-gray-600">S3/GCS for source documents and model artifacts</p>
              </div>
              <div class="text-sm">
                <p class="font-semibold text-gray-700">Cache</p>
                <p class="text-gray-600">Redis for embedding cache (avoid re-embedding identical text)</p>
              </div>
            </div>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Pattern 3: Growth-Scale Architecture (10M–500M Vectors)</h3>
          <p class="leading-relaxed mb-3">When pgvector hits throughput limits — typically at 100M+ vectors or high concurrent query load — the recommended progression is to separate the vector workload into a dedicated service while keeping the relational core in PostgreSQL.</p>
          <table>
            <thead><tr><th>Component</th><th>Technology</th><th>Responsibility</th></tr></thead>
            <tbody>
              <tr><td>Primary database</td><td>PostgreSQL</td><td>User data, permissions, audit logs, metadata</td></tr>
              <tr><td>Vector search</td><td>Pinecone / Weaviate / Qdrant</td><td>ANN search over embedding index</td></tr>
              <tr><td>Cache layer</td><td>Redis</td><td>Recent embeddings, query result cache, rate limiting</td></tr>
              <tr><td>Object store</td><td>S3 / R2</td><td>Source documents, model checkpoints, batch exports</td></tr>
              <tr><td>Message queue</td><td>SQS / Pub/Sub</td><td>Embedding pipeline jobs, document ingestion queue</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- NATURE IMAGE 2 -->
      <div style="margin:2rem 0 2.5rem;border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(13,27,42,0.13);">
        <img src="/static/img-vector-db-2.jpg" alt="Ocean waves breaking on shore — constant retrieval, constant flow" style="width:100%;height:320px;object-fit:cover;display:block;"/>
        <p style="background:#f7fafc;padding:10px 18px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;font-style:italic;">
          A RAG pipeline is like the tide — it retreats into vast storage and returns only what the moment calls for, reliably, every time.
        </p>
      </div>

      <section id="rag-pipeline" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Production RAG Pipeline Design</h2>

        <p class="leading-relaxed mb-4">A RAG pipeline has two phases: indexing (offline) and retrieval (online). Most production failures come from under-engineering the indexing phase, not the retrieval phase.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Indexing Phase Architecture</h3>
          <div style="background:#1a202c;color:#e2e8f0;padding:1.5rem;border-radius:0.75rem;font-family:'Courier New',monospace;font-size:0.82rem;overflow-x:auto;margin:1rem 0;line-height:1.7;">
<span style="color:#68d391;">INDEXING PIPELINE (runs on document ingestion and updates)</span>

<span style="color:#90cdf4;">Source Document</span> (PDF, Markdown, HTML, database record)
     │
     ▼
<span style="color:#f6ad55;">1. EXTRACT</span>        Parse to plain text; strip HTML/PDF artifacts
     │
     ▼
<span style="color:#f6ad55;">2. CHUNK</span>          Split into 512-token chunks, 64-token overlap
     │              Store chunk_index + parent_document_id
     │
     ▼
<span style="color:#f6ad55;">3. ENRICH</span>         Add metadata: source, date, author, section, tenant_id
     │              Compute content_hash for staleness detection
     │
     ▼
<span style="color:#f6ad55;">4. EMBED</span>          Call embedding API (batch for cost efficiency)
     │              Store embedding_model version for migration tracking
     │
     ▼
<span style="color:#f6ad55;">5. INDEX</span>          Upsert into vector store with all metadata
     │              Update last_embedded_at in source record
     │
     ▼
<span style="color:#f6ad55;">6. VALIDATE</span>       Spot-check retrieval quality on test queries
                   Alert if embedding quality degraded</div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Retrieval Phase: The Query Expansion Pattern</h3>
          <p class="leading-relaxed mb-3">A simple improvement that consistently improves RAG retrieval quality: before embedding the user's query, use an LLM to generate 3-5 alternative phrasings. Embed all variations and merge the result sets before RRF. This compensates for the mismatch between how users phrase questions and how documents are written.</p>

          <div style="background:#1a202c;color:#e2e8f0;padding:1.5rem;border-radius:0.75rem;font-family:'Courier New',monospace;font-size:0.82rem;overflow-x:auto;margin:1rem 0;line-height:1.7;">
<span style="color:#68d391;">// Query expansion pattern (TypeScript)</span>
<span style="color:#f6ad55;">async function</span> expandedRetrieval(userQuery: string, tenantId: string) {
  <span style="color:#68d391;">// Step 1: Generate query variants</span>
  <span style="color:#f6ad55;">const</span> variants = <span style="color:#f6ad55;">await</span> llm.generateVariants(userQuery, 3);
  <span style="color:#f6ad55;">const</span> allQueries = [userQuery, ...variants];

  <span style="color:#68d391;">// Step 2: Embed all variants in parallel</span>
  <span style="color:#f6ad55;">const</span> embeddings = <span style="color:#f6ad55;">await</span> Promise.all(
    allQueries.map(q => embedText(q))
  );

  <span style="color:#68d391;">// Step 3: Search for each variant with tenant filter</span>
  <span style="color:#f6ad55;">const</span> resultSets = <span style="color:#f6ad55;">await</span> Promise.all(
    embeddings.map(emb => vectorSearch(emb, { tenantId, k: 20 }))
  );

  <span style="color:#68d391;">// Step 4: Merge via Reciprocal Rank Fusion</span>
  <span style="color:#f6ad55;">return</span> reciprocalRankFusion(resultSets, k = 10);
}</div>
        </div>
      </section>

      <section id="embedding-models" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Choosing Embedding Models</h2>

        <p class="leading-relaxed mb-4">The embedding model is the single most impactful choice in a RAG system — more impactful than which vector database you use. A better embedding model will improve retrieval quality regardless of which database stores the vectors. A poor embedding model cannot be rescued by any database optimization.</p>

        <table>
          <thead><tr><th>Model</th><th>Dimensions</th><th>Best For</th><th>Cost</th><th>Notes</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>OpenAI text-embedding-3-small</strong></td>
              <td>1536</td>
              <td>General English text, RAG, semantic search</td>
              <td>$0.02/1M tokens</td>
              <td>Best price/performance ratio for English. Supports Matryoshka (reducible to 512 dims with minimal loss).</td>
            </tr>
            <tr>
              <td><strong>OpenAI text-embedding-3-large</strong></td>
              <td>3072</td>
              <td>High-stakes retrieval where quality &gt; cost</td>
              <td>$0.13/1M tokens</td>
              <td>Best OpenAI quality. 6.5x more expensive than small — verify improvement before upgrading.</td>
            </tr>
            <tr>
              <td><strong>Cohere embed-v3</strong></td>
              <td>1024</td>
              <td>Multi-language, enterprise, high throughput</td>
              <td>~$0.10/1M tokens</td>
              <td>Strong multilingual support (100+ languages). Separate models for search vs. classification.</td>
            </tr>
            <tr>
              <td><strong>BGE-m3 (BAAI, open-source)</strong></td>
              <td>1024</td>
              <td>Self-hosted deployments, cost control</td>
              <td>Infrastructure only</td>
              <td>State-of-art open-source. Supports dense, sparse, and multi-vector retrieval simultaneously.</td>
            </tr>
            <tr>
              <td><strong>Jina Embeddings v3</strong></td>
              <td>1024</td>
              <td>Long document embeddings (&gt;8K tokens)</td>
              <td>~$0.02/1M tokens</td>
              <td>Supports context windows up to 8192 tokens per chunk — reduces chunking complexity.</td>
            </tr>
          </tbody>
        </table>

        <div class="warning-box mt-4">
          <div class="label">⚠ CRITICAL: Embedding Model Consistency</div>
          <p class="text-sm">You must use the exact same embedding model for indexing and querying. Mixing models (even different versions of the same model) produces vectors in incompatible spaces, causing retrieval to completely fail. Always store the model name + version in your embedding schema and re-index when upgrading models.</p>
        </div>
      </section>

      <section id="chunking-strategy" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Chunking Strategy: The Underestimated Variable</h2>

        <p class="leading-relaxed mb-4">Chunking — how you split source documents before embedding — has a larger impact on RAG quality than most teams realize. The goal is to produce chunks that are semantically self-contained and small enough to fit in the embedding model's context window, while large enough to carry meaningful context.</p>

        <table>
          <thead><tr><th>Strategy</th><th>Chunk Size</th><th>Best For</th><th>Trade-off</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Fixed-size with overlap</strong></td>
              <td>256–512 tokens, 10–15% overlap</td>
              <td>General purpose, homogeneous document collections</td>
              <td>Simple to implement; may split sentences/paragraphs mid-thought</td>
            </tr>
            <tr>
              <td><strong>Sentence-level</strong></td>
              <td>1–5 sentences per chunk</td>
              <td>FAQ databases, customer support documents</td>
              <td>Preserves semantic boundaries; very small chunks may lack context</td>
            </tr>
            <tr>
              <td><strong>Semantic chunking</strong></td>
              <td>Variable (follows topic boundaries)</td>
              <td>Long-form articles, research papers, documentation</td>
              <td>Best quality; requires embedding-based boundary detection; higher indexing cost</td>
            </tr>
            <tr>
              <td><strong>Document hierarchy (parent-child)</strong></td>
              <td>Child: 128 tokens; Parent: 512 tokens</td>
              <td>Documents with sections (APIs docs, legal texts)</td>
              <td>Retrieve small chunks for precision, return parent for context; requires two index layers</td>
            </tr>
          </tbody>
        </table>

        <div class="success-box">
          <div class="label">✓ RECOMMENDED STARTING CONFIGURATION</div>
          <p class="text-sm mt-2">For most enterprise RAG applications: 512 tokens per chunk, 64-token overlap, sentence boundary preservation (do not split mid-sentence). This configuration works well across diverse document types and provides a stable baseline for A/B testing chunk size improvements.</p>
        </div>
      </section>

      <section id="multi-tenant" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Multi-Tenant Vector Architecture</h2>

        <p class="leading-relaxed mb-4">Multi-tenant SaaS applications face unique challenges with vector databases: tenant data isolation, performance fairness (one large tenant should not slow others), and scaling economics (per-tenant index vs. shared index). The choice of isolation strategy has major architectural implications.</p>

        <table>
          <thead><tr><th>Strategy</th><th>Implementation</th><th>Isolation Level</th><th>Scalability</th><th>Best For</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Shared index with tenant_id filter</strong></td>
              <td>Pre-filter on tenant_id before ANN search</td>
              <td>Software (database enforces)</td>
              <td>Best for &lt;1000 tenants, uneven sizes</td>
              <td>Most SaaS apps; simplest to operate</td>
            </tr>
            <tr>
              <td><strong>Namespace per tenant</strong></td>
              <td>Pinecone namespaces, Qdrant collections</td>
              <td>Logical separation in shared infrastructure</td>
              <td>Good; check namespace limits (Pinecone: 20 indexes)</td>
              <td>Mid-market SaaS; moderate tenant count</td>
            </tr>
            <tr>
              <td><strong>Database per tenant</strong></td>
              <td>Turso / separate pgvector per tenant</td>
              <td>Complete isolation</td>
              <td>Excellent for regulated industries</td>
              <td>Healthcare, BFSI, government where hard isolation required</td>
            </tr>
          </tbody>
        </table>

        <div class="warning-box">
          <div class="label">⚠ APPROXIMATE NEAREST NEIGHBOR AND TENANT ISOLATION</div>
          <p class="text-sm">ANN algorithms like HNSW traverse a graph of ALL vectors in the index, then apply post-filters. Without a pre-filter enforced at the database layer (like PostgreSQL RLS or Pinecone's namespace isolation), an ANN query can theoretically visit and score vectors from other tenants before the tenant filter is applied. Always enforce tenant isolation at the database layer, not just the application layer.</p>
        </div>
      </section>

      <section id="performance" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Performance Optimization: Beyond Index Tuning</h2>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Quantization: Shrink Without Sacrifice</h3>
          <p class="leading-relaxed mb-3">Vector quantization reduces memory footprint by representing each dimension with fewer bits. Modern quantization methods maintain high recall while dramatically reducing cost:</p>
          <table>
            <thead><tr><th>Quantization Type</th><th>Memory Reduction</th><th>Recall Impact</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td>None (float32)</td><td>Baseline</td><td>100%</td><td>Full precision; highest memory cost</td></tr>
              <tr><td>int8 (scalar quantization)</td><td>75% reduction</td><td>&gt;99%</td><td>Strong recall; Redis reports 99.99% retention</td></tr>
              <tr><td>Binary quantization</td><td>96% reduction</td><td>~95%</td><td>Extreme compression; requires rescoring with full vectors</td></tr>
              <tr><td>Product quantization (PQ)</td><td>~90% reduction</td><td>95–98%</td><td>FAISS standard; good balance; used in Pinecone serverless</td></tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Embedding Cache: Eliminate Redundant API Calls</h3>
          <p class="leading-relaxed mb-3">Embedding API calls are the primary variable cost in RAG systems. Caching embeddings for recently seen queries typically reduces API costs by 30–60% in production systems where queries exhibit power-law distribution (a small fraction of queries account for most traffic).</p>

          <div style="background:#1a202c;color:#e2e8f0;padding:1.5rem;border-radius:0.75rem;font-family:'Courier New',monospace;font-size:0.82rem;overflow-x:auto;margin:1rem 0;line-height:1.7;">
<span style="color:#68d391;">// Embedding cache pattern (Redis + TTL)</span>
<span style="color:#f6ad55;">async function</span> cachedEmbed(text: string): Promise&lt;number[]&gt; {
  <span style="color:#f6ad55;">const</span> cacheKey = <span style="color:#90cdf4;">\`embed:\${sha256(text)}\`</span>;

  <span style="color:#68d391;">// Check cache first (Redis GET)</span>
  <span style="color:#f6ad55;">const</span> cached = <span style="color:#f6ad55;">await</span> redis.get(cacheKey);
  <span style="color:#f6ad55;">if</span> (cached) <span style="color:#f6ad55;">return</span> JSON.parse(cached);

  <span style="color:#68d391;">// Cache miss: call embedding API</span>
  <span style="color:#f6ad55;">const</span> embedding = <span style="color:#f6ad55;">await</span> embeddingAPI.embed(text);

  <span style="color:#68d391;">// Cache for 24 hours (embeddings are deterministic for same model)</span>
  <span style="color:#f6ad55;">await</span> redis.setex(cacheKey, 86400, JSON.stringify(embedding));

  <span style="color:#f6ad55;">return</span> embedding;
}</div>
        </div>
      </section>

      <section id="decision-framework" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Decision Framework: Choosing the Right Architecture</h2>

        <p class="leading-relaxed mb-4">Use this decision framework to select the right vector database architecture for your specific situation. The most common mistake is over-engineering: teams choose dedicated vector databases before they have validated that PostgreSQL + pgvector cannot meet their requirements.</p>

        <table>
          <thead><tr><th>Your Situation</th><th>Recommended Architecture</th><th>Why</th></tr></thead>
          <tbody>
            <tr>
              <td>Existing PostgreSQL, &lt;50M vectors</td>
              <td><strong>pgvector + pgvectorscale</strong></td>
              <td>471 QPS at 99% recall is sufficient; zero additional infra; lowest cost</td>
            </tr>
            <tr>
              <td>Existing PostgreSQL, 50–100M vectors</td>
              <td><strong>pgvector + pgvectorscale</strong> (evaluate Pinecone if SLA not met)</td>
              <td>Test with your actual workload before adding complexity</td>
            </tr>
            <tr>
              <td>Greenfield, under 10M vectors, small team</td>
              <td><strong>Qdrant Cloud or Weaviate</strong></td>
              <td>Best developer experience; best free tier (Qdrant); minimal ops burden</td>
            </tr>
            <tr>
              <td>Need hybrid search (vectors + keywords)</td>
              <td><strong>Weaviate</strong></td>
              <td>Native BM25 + vector fusion; best hybrid search implementation</td>
            </tr>
            <tr>
              <td>10–100M vectors, want managed + reliable</td>
              <td><strong>Pinecone</strong></td>
              <td>Zero ops; proven SLAs; best support; 7ms p99</td>
            </tr>
            <tr>
              <td>100M+ vectors, cost-sensitive, ops expertise</td>
              <td><strong>Milvus self-hosted / Zilliz Cloud</strong></td>
              <td>70%+ cost savings vs managed; scales to billions</td>
            </tr>
            <tr>
              <td>Regulated industry, hard tenant isolation required</td>
              <td><strong>PostgreSQL RLS + pgvector or per-tenant databases</strong></td>
              <td>Database-native enforcement satisfies SOC 2 / HIPAA auditors</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Conclusion</h2>
        <p class="leading-relaxed mb-4">Vector databases are not magic. They are specialized index structures optimized for one operation — approximate nearest neighbor search in high-dimensional space. Understanding this constraint is the key to making good architectural decisions: use vector databases where their specific capability is required, and avoid adding them to systems where relational databases can meet the requirement.</p>

        <p class="leading-relaxed mb-4">The 2025 benchmark landscape has shifted significantly. pgvectorscale's performance at 50M vectors has narrowed the gap between PostgreSQL extensions and dedicated vector databases to the point where the "start simple" advice is now backed by hard performance numbers. The threshold for adding a dedicated vector database has moved from 10M vectors to 100M vectors for most workloads.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The architecture decision tree in plain language:</p>
          <ul class="text-sm space-y-2 mt-2">
            <li><strong>1.</strong> If you already run PostgreSQL and have under 100M vectors: start with pgvector. Measure. Upgrade if needed.</li>
            <li><strong>2.</strong> If you need hybrid search: add Weaviate or use pgvector's combined GIN + HNSW approach.</li>
            <li><strong>3.</strong> If you need managed and reliable above 100M vectors: Pinecone for zero-ops, Milvus for cost-control.</li>
            <li><strong>4.</strong> The embedding model matters more than the database. Invest in evaluating and upgrading your embedding model before tuning index parameters.</li>
            <li><strong>5.</strong> Chunking strategy matters more than people expect. 512 tokens with 64-token overlap is the right default for most applications. Measure retrieval quality, then optimize.</li>
          </ul>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>FireCrawl. (2025). <a href="https://www.firecrawl.dev/blog/best-vector-databases-2025" class="citation" target="_blank" rel="noopener">Best Vector Databases of 2025: A Comparative Analysis.</a></li>
            <li>Timescale. (2025). <a href="https://www.timescale.com/blog/how-we-made-postgresql-as-fast-as-pinecone-for-vector-data/" class="citation" target="_blank" rel="noopener">pgvectorscale Benchmarks: PostgreSQL vs. Pinecone for Vector Data.</a></li>
            <li>NexAI. (2025). <a href="https://nexaitech.com/vector-vs-relational-databases-designing-for-ai/" class="citation" target="_blank" rel="noopener">Vector vs. Relational Databases: Designing for AI.</a></li>
            <li>World Journal of Advanced Engineering Technology and Sciences. (2025). <a href="https://wjaets.com/sites/default/files/fulltext_pdf/WJAETS-2025-0633.pdf" class="citation" target="_blank" rel="noopener">Data Modeling for AI Systems.</a></li>
            <li>Pinecone. (2025). <a href="https://www.pinecone.io/learn/vector-database/" class="citation" target="_blank" rel="noopener">Vector Database: What It Is &amp; How It Works.</a></li>
          </ol>
        </div>
      </section>

    </div>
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
            <a href="https://www.isaacshi.com/essays/montezumas-revenge" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Montezuma's Revenge</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">Curiosity as humanity's secret algorithm — why semantic search outperforms keyword lookup, and why exploring meaning beats chasing keywords.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/ai-cambrian-explosion-digital-explosion-of-intelligence" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">Silicon Cambrian Explosion</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">Why the explosion of AI intelligence types — including vector-native systems — is the most historically significant moment since the biological Cambrian Explosion.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more engineers design AI-scale vector infrastructure.</div>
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
      <a href="/thesis/Database-Schema-Design-for-AI-Ready-Systems" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">Database Schema Design for AI-Ready Systems</div>
      </a>
      <a href="/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#dc2626';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#dc2626;background:rgba(220,38,38,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">Database Design Anti-Patterns: God Tables &amp; EAV</div>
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
