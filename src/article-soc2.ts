import { Hono } from 'hono'
export const articleSoc2App = new Hono()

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
  .metric-card, .phase-card, .industry-card, .trust-badge {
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
    <a href="/thesis/Database-Normalization-and-Schema-Design" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Database Normalization & Schema Design</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/Relational-vs-NoSQL-The-Architects-Dilemma" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Relational vs. NoSQL: The Architect's Dilemma</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleSoc2App.get('/thesis/SOC-2-Compliance-for-Data-Driven-SaaS', (c) => {
  const host = c.req.header('host') || 'localhost:3000'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>SOC 2 Compliance for Data-Driven SaaS — Thor ThunderScan Thesis</title>
  <!-- Open Graph / LinkedIn share tags -->
  <meta property="og:title" content="SOC 2 Compliance for Data-Driven SaaS"/>
  <meta property="og:description" content="The Engineering and Operational Blueprint for Building Continuous SOC 2 Readiness into Your Data Platform."/>
  <meta property="og:image" content="${baseUrl}/static/og-soc2.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/SOC-2-Compliance-for-Data-Driven-SaaS"/>
  <meta property="og:type" content="article"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-soc2.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet"/>
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.8; color: #1a202c; }
    h1, h2, h3, h4 { font-family: 'Merriweather', serif; font-weight: 700; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 500; }
    .citation:hover { text-decoration: underline; }
    .article-branded-header {
      background: linear-gradient(135deg, #1c1f2e 0%, #2d3561 55%, #4a5899 100%);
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
    .subsection { margin-bottom: 2rem; padding-left: 0; }
    .highlight-box { background: #f0f6fb; border-left: 4px solid #1B6CA8; padding: 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 2rem; border-radius: 0.75rem; position: sticky; top: 5rem; border: 1px solid #e2e8f0; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .metric-card { background: white; border: 2px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; margin: 1rem 0; transition: all 0.3s; }
    .metric-card:hover { border-color: #1B6CA8; box-shadow: 0 8px 24px rgba(27,108,168,0.12); }
    .metric-value { color: #1B6CA8; font-size: 2rem; font-weight: 800; font-family: 'Inter', sans-serif; }
    .pattern-badge { display: inline-block; background: rgba(27,108,168,0.1); color: #1B6CA8; padding: 3px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; margin-bottom: 8px; border: 1px solid rgba(27,108,168,0.2); }
    .warning-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .warning-box .label { color: #d97706; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .success-box { background: #f0fff4; border-left: 4px solid #38a169; padding: 1.25rem 1.5rem; margin: 1.5rem 0; border-radius: 0 8px 8px 0; }
    .success-box .label { color: #276749; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 4px; }
    .phase-card { border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 1rem; }
    html { scroll-padding-top: 80px; }
    table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
    th { background: #02203E; color: white; padding: 0.75rem 1rem; text-align: left; font-weight: 600; }
    td { padding: 0.65rem 1rem; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
    tr:nth-child(even) td { background: #f7fafc; }
    tr:hover td { background: #ebf4ff; }
    .trust-badge { display: inline-flex; align-items: center; gap: 6px; background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 14px; margin: 4px; font-size: 0.85rem; font-weight: 600; }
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
            <i class="fas fa-shield-alt" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">Security &amp; Compliance</span>
          </span>
        </div>
        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">SOC 2 Compliance for Data-Driven SaaS</h1>
        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">The Engineering and Operational Blueprint for Building Continuous SOC 2 Readiness into Your Data Platform</p>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>
      <!-- RIGHT -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">March 11, 2025</div>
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
        <a href="#why-soc2-now">Why SOC 2 Is Now a Revenue Decision</a>
        <a href="#framework">The SOC 2 Framework in 2025</a>
        <a href="#ai-governance">AI Governance Requirements</a>
        <a href="#data-access">Data Access Controls for AI Systems</a>
        <a href="#audit-logging">Audit Logging Architecture</a>
        <a href="#vendor-risk">Third-Party and Vendor Risk</a>
        <a href="#automation">Automation Strategy</a>
        <a href="#timeline">Realistic Timeline and Cost</a>
        <a href="#common-failures">Where SaaS Teams Fail</a>
        <a href="#db-specific">Database-Specific Controls</a>
        <a href="#conclusion">Conclusion</a>
      </div>
    </div>

    <div class="lg:col-span-3">

      <section id="executive-summary" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Executive Summary</h2>
        <p class="leading-relaxed mb-6">SOC 2 has quietly become one of the most important commercial gatekeepers in enterprise software sales. Industry surveys consistently show that <span class="font-bold" style="color:#1B6CA8;">83%+ of enterprise buyers</span> require a SOC 2 report before signing contracts with SaaS vendors managing sensitive data. Yet many data-driven SaaS companies treat SOC 2 as a compliance checkbox — a one-time audit performed to unlock a deal — rather than as the continuous security program it is designed to be.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The ongoing shift in auditor expectations:</p>
          <p>The current operative standard is the <strong>2017 Trust Services Criteria (TSC) with Revised Points of Focus (2022)</strong>, published by the AICPA. While the formal document has not been fully reissued since 2022, auditor practice has evolved substantially: AI and ML governance, continuous automated monitoring evidence, and cloud configuration management are increasingly examined focal points in 2025 engagements. Data-driven SaaS companies face a materially more complex practical compliance landscape than they did two or three years ago.</p>
        </div>


        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="metric-card text-center">
            <div class="metric-value">83%+</div>
            <div class="text-sm text-gray-600 mt-1">of enterprise buyers require SOC 2 from SaaS vendors (GrayGroup / multiple surveys, 2025)</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">$12K–$100K+</div>
            <div class="text-sm text-gray-600 mt-1">typical SOC 2 Type II audit fee alone (Drata, 2025); total program cost is typically 2× higher</div>
          </div>
          <div class="metric-card text-center">
            <div class="metric-value">6–12 mo</div>
            <div class="text-sm text-gray-600 mt-1">average time to first SOC 2 Type II report</div>
          </div>
        </div>
      </section>

      <!-- ── ILLUSTRATION 1: SOC 2 Hero ── -->
      <div style="margin:0 0 2.5rem;display:flex;justify-content:center;">
      <div style="width:75%;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(2,32,62,0.13);">
        <img src="/static/soc2-hero.jpg" alt="The White Tower at the Tower of London — built by William the Conqueror, a thousand-year-old fortress of layered defenses" style="width:100%;height:auto;display:block;"/>
        <p style="background:#f7fafc;padding:14px 20px;margin:0;font-size:0.85rem;color:#4a5568;text-align:center;border-top:1px solid #e2e8f0;line-height:1.6;">
          <i class="fas fa-shield-alt" style="margin-right:7px;color:#1B6CA8;"></i><strong style="color:#2d3748;">The Tower of London wasn't secured by a single wall — it was built with two curtain walls, a moat, watchtowers, and the White Tower keep at its core.</strong>
          <span style="display:block;margin-top:4px;font-size:0.78rem;color:#718096;">SOC 2 works the same way: no single control protects your data. Trust is earned through layers — access controls, encryption, audit logging, incident response — each one a wall your enterprise customers need to see before they hand you their data.
          <a href="https://www.isaacshi.com/essays/the-tower-of-london-and-cybersecurity" target="_blank" rel="noopener" style="color:#1B6CA8;margin-left:6px;white-space:nowrap;">Read the essay ↗</a></span>
        </p>
      </div></div>

      <section id="why-soc2-now" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Why SOC 2 Is Now a Revenue Decision</h2>
        <p class="leading-relaxed mb-4">SOC 2 was originally conceived as an auditing standard for technology service organizations. In practice, it has evolved into the primary trust signal that enterprise buyers use to evaluate B2B SaaS vendors. The commercial dynamics are stark: without a SOC 2 Type II report, most data-driven SaaS companies cannot access enterprise deals above $50K ACV.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Revenue Impact of Compliance Posture</h3>
          <p class="leading-relaxed mb-3">The cost calculus has shifted fundamentally. A first SOC 2 Type II program costs between $30K and $150K in total (audit fees of $12K–$100K+ plus tooling and engineering time). A single blocked enterprise deal often represents $200K to $2M in annual recurring revenue. The math is not ambiguous: delayed compliance is delayed revenue.</p>

          <table>
            <thead><tr><th>SOC 2 Status</th><th>Deal Access</th><th>Sales Cycle Impact</th><th>Typical ACV Range</th></tr></thead>
            <tbody>
              <tr><td>No SOC 2</td><td>SMB only</td><td>Disqualified from enterprise RFPs</td><td>&lt;$25K</td></tr>
              <tr><td>SOC 2 Type I</td><td>Mid-market</td><td>Unblocks early-stage enterprise pilots</td><td>$25K–$150K</td></tr>
              <tr><td>SOC 2 Type II (12-mo)</td><td>Full enterprise</td><td>Eliminates security questionnaire delays</td><td>$150K+</td></tr>
              <tr><td>SOC 2 + AI Governance</td><td>Regulated sectors</td><td>Enables BFSI, healthcare, government</td><td>$500K+</td></tr>
            </tbody>
          </table>
        </div>

        <p class="leading-relaxed">Beyond deal access, SOC 2 shapes customer trust in ways that compound over time. Enterprise buyers share vendor security assessments with their own procurement and legal teams. A clean SOC 2 Type II report accelerates those internal approvals. A report with exceptions — even minor ones — creates disproportionate friction because security teams are trained to treat exceptions as risk signals, regardless of materiality.</p>
      </section>

      <section id="framework" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">The SOC 2 Framework in 2025: What Actually Changed</h2>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The Five Trust Services Categories</h3>
          <p class="leading-relaxed mb-4">SOC 2 is organized around five Trust Services Categories (TSCs). Unlike ISO 27001, which prescribes specific controls, SOC 2 is outcome-based: you design controls that fit your environment, and auditors verify they are designed well and operating consistently. This flexibility is powerful but demands disciplined design.</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="metric-card">
              <div class="pattern-badge">REQUIRED</div>
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-shield-alt mr-2" style="color:#1B6CA8;"></i>Security (CC)</p>
              <p class="text-sm text-gray-600">Protection against unauthorized access, both logical and physical. Required for all SOC 2 audits. Covers access management, change control, incident response, and monitoring.</p>
            </div>
            <div class="metric-card">
              <div class="pattern-badge">COMMON ADD-ON</div>
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-server mr-2" style="color:#1B6CA8;"></i>Availability (A)</p>
              <p class="text-sm text-gray-600">System availability per commitments. Covers uptime SLAs, disaster recovery, capacity planning, and incident management affecting availability.</p>
            </div>
            <div class="metric-card">
              <div class="pattern-badge">DATA PLATFORMS</div>
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-check-circle mr-2" style="color:#1B6CA8;"></i>Processing Integrity (PI)</p>
              <p class="text-sm text-gray-600">System processing is complete, valid, accurate, timely, and authorized. Critical for data pipelines, analytics platforms, and AI systems that transform or route data.</p>
            </div>
            <div class="metric-card">
              <div class="pattern-badge">DATA PLATFORMS</div>
              <p class="font-bold text-gray-800 mb-1"><i class="fas fa-lock mr-2" style="color:#1B6CA8;"></i>Confidentiality (C)</p>
              <p class="text-sm text-gray-600">Information designated as confidential is protected. Covers encryption, access controls, classification, and disposal. Especially relevant for B2B platforms handling customer data.</p>
            </div>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Three Evolving Auditor Focal Points in 2025</h3>
        <p class="leading-relaxed mb-3 text-sm" style="color:#64748b;"><em>Note: The operative TSC document remains the 2017 TSC (Revised Points of Focus — 2022). The following reflects documented shifts in auditor practice and examiner focus areas for current engagements, not a new formal AICPA release.</em></p>

          <div class="highlight-box">
            <p class="font-semibold mb-3" style="color:#02203E;"><i class="fas fa-robot mr-2"></i>Focal Point 1: AI and Machine Learning Governance</p>
            <p class="text-sm leading-relaxed">Auditors increasingly examine AI systems used in service delivery. Focal areas include: (1) training data provenance and quality controls, (2) model validation and testing before production deployment, (3) human oversight mechanisms for automated decisions affecting customers, and (4) security controls protecting AI models from tampering or data poisoning. For data-driven SaaS companies, this is the most operationally significant shift — it means your RAG pipeline, ML models, and AI-powered features are now commonly in scope for SOC 2 review.</p>
          </div>

          <div class="highlight-box">
            <p class="font-semibold mb-3" style="color:#02203E;"><i class="fas fa-cloud mr-2"></i>Focal Point 2: Cloud Configuration Management</p>
            <p class="text-sm leading-relaxed">Cloud infrastructure is now scrutinized for configuration drift, not just access controls. Auditors expect documented baselines, automated drift detection (via AWS Config, Azure Policy, or GCP Security Command Center), and evidence of remediation when drift is detected. Multi-cloud environments require explicit shared-responsibility documentation for each provider.</p>
          </div>

          <div class="highlight-box">
            <p class="font-semibold mb-3" style="color:#02203E;"><i class="fas fa-sync mr-2"></i>Focal Point 3: Continuous Monitoring Evidence</p>
            <p class="text-sm leading-relaxed">Manual quarterly evidence collection is increasingly insufficient. Auditors expect continuous automated monitoring via SIEM, CSPM, and automated control testing. Point-in-time screenshots are no longer considered adequate evidence for many control areas. Automated evidence pipelines have shifted from differentiator to expectation.</p>
          </div>
        </div>
      </section>

      <section id="ai-governance" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">AI Governance Controls: The New Compliance Frontier</h2>

        <p class="leading-relaxed mb-4">For data-driven SaaS companies using AI, the 2025 Trust Services Criteria introduce a set of governance controls that most teams have not yet systematically addressed. Understanding exactly what auditors examine — and how to design controls that satisfy these requirements — is critical for companies in or approaching SOC 2 audits.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Control Area 1: Training Data Governance</h3>
          <p class="leading-relaxed mb-3">Auditors now ask: where does your training data come from, how is its quality assured, and how do you prevent customer data from appearing in training sets without appropriate authorization?</p>

          <table>
            <thead><tr><th>Control</th><th>What Auditors Examine</th><th>Implementation Pattern</th></tr></thead>
            <tbody>
              <tr>
                <td>Data lineage documentation</td>
                <td>Can you trace every training record to its source?</td>
                <td>Metadata table with <code>source_system</code>, <code>collection_date</code>, <code>consent_basis</code> per record</td>
              </tr>
              <tr>
                <td>PII exclusion in training</td>
                <td>Evidence that PII is scrubbed before model training</td>
                <td>Automated redaction pipeline with hash-based verification; column-level PII tags in schema</td>
              </tr>
              <tr>
                <td>Data quality validation</td>
                <td>Controls ensuring training data meets quality thresholds</td>
                <td>dbt tests or Great Expectations checks run before training jobs, with pass/fail evidence captured</td>
              </tr>
              <tr>
                <td>Customer data isolation</td>
                <td>No cross-tenant training contamination</td>
                <td>Separate training datasets per tenant, or explicit consent tracking in data catalog</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Control Area 2: Model Deployment and Change Management</h3>
          <p class="leading-relaxed mb-3">AI model deployments must be treated as system changes within the SOC 2 change management framework. Auditors increasingly expect model versioning, pre-production validation, and rollback procedures to be as rigorous as code deployments.</p>

          <div class="metric-card">
            <div class="pattern-badge">REQUIRED ARTIFACTS</div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <ul class="text-sm text-gray-700 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Model performance benchmarks before/after deployment</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Approval workflow evidence (who approved promotion to production)</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Rollback procedure with documented test validation</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Model card documenting intended use, limitations, known biases</li>
              </ul>
              <ul class="text-sm text-gray-700 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Test dataset with held-out validation split documented</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Monitoring configuration (what alerts on model drift)</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Human escalation path for low-confidence outputs</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Embedding model version tracking for RAG systems</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Control Area 3: Human Oversight Mechanisms</h3>
          <p class="leading-relaxed">Automated AI decisions affecting customer outcomes — credit decisions, fraud flags, content moderation — require documented human review paths. Auditors examine whether high-impact AI decisions have an appeal or override mechanism and whether those overrides are logged. The control does not require human approval of every decision; it requires that humans can review and override decisions when appropriate, and that such activity is auditable.</p>
        </div>
      </section>

      <section id="data-access" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Data Access Controls for AI Systems</h2>

        <p class="leading-relaxed mb-4">Data-driven SaaS platforms face access control challenges that are fundamentally different from simple CRUD applications. AI pipelines, batch processing jobs, ML training infrastructure, and vector search systems all need access to sensitive data — often with broader permissions than application service accounts. Designing least-privilege access for these systems while maintaining AI pipeline functionality is one of the most technically demanding aspects of SOC 2 for AI companies.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The AI Access Control Matrix</h3>
          <table>
            <thead><tr><th>System Component</th><th>Data Access Needed</th><th>Minimum Privilege Pattern</th><th>Audit Evidence Required</th></tr></thead>
            <tbody>
              <tr>
                <td>Feature pipeline jobs</td>
                <td>Read-only to operational tables</td>
                <td>Dedicated service account with SELECT grants on specific schemas only</td>
                <td>Service account creation, grant records, quarterly review</td>
              </tr>
              <tr>
                <td>ML training jobs</td>
                <td>Read-only to feature store</td>
                <td>IAM role with row-level security filtering by authorized training datasets</td>
                <td>Job execution logs, data access logs, training run metadata</td>
              </tr>
              <tr>
                <td>Embedding pipeline</td>
                <td>Read source content, write embeddings</td>
                <td>Separate accounts for read (source) and write (vector store); no access to raw PII</td>
                <td>Pipeline execution logs, which documents were embedded and when</td>
              </tr>
              <tr>
                <td>LLM inference (RAG)</td>
                <td>Read vector index + retrieved chunks</td>
                <td>Query-time tenant_id filter enforced at database layer, not application layer</td>
                <td>Query logs showing tenant_id filter was applied; rate limiting by tenant</td>
              </tr>
              <tr>
                <td>Model evaluation jobs</td>
                <td>Read test datasets + model outputs</td>
                <td>Time-boxed credentials (expire after evaluation run); read-only</td>
                <td>Credential lifecycle records, evaluation job completion logs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Row-Level Security for Multi-Tenant AI</h3>
          <p class="leading-relaxed mb-3">For multi-tenant SaaS platforms, row-level security (RLS) at the database layer is the most reliable way to prevent cross-tenant data leakage in AI pipelines. Application-layer filtering is insufficient for SOC 2 — auditors expect database-native enforcement where possible.</p>

          <div style="background:#1a202c;color:#e2e8f0;padding:1.5rem;border-radius:0.75rem;font-family:'Courier New',monospace;font-size:0.85rem;overflow-x:auto;margin:1.5rem 0;line-height:1.6;">
<span style="color:#68d391;">-- PostgreSQL Row-Level Security for multi-tenant AI data</span>

<span style="color:#f6ad55;">ALTER TABLE</span> document_chunks <span style="color:#f6ad55;">ENABLE ROW LEVEL SECURITY</span>;

<span style="color:#68d391;">-- Enforce tenant isolation at database layer — not application layer</span>
<span style="color:#f6ad55;">CREATE POLICY</span> tenant_isolation_policy
  <span style="color:#f6ad55;">ON</span> document_chunks
  <span style="color:#f6ad55;">USING</span> (tenant_id = current_setting(<span style="color:#90cdf4;">'app.current_tenant_id'</span>)::BIGINT);

<span style="color:#68d391;">-- Set tenant context in connection pool before every query</span>
<span style="color:#68d391;">-- Application must call: SET app.current_tenant_id = '123'</span>
<span style="color:#f6ad55;">SELECT</span> * <span style="color:#f6ad55;">FROM</span> document_chunks
  <span style="color:#f6ad55;">ORDER BY</span> embedding <span style="color:#90cdf4;">&lt;=&gt;</span> <span style="color:#90cdf4;">'[0.1, 0.2, ...]'</span>::vector
  <span style="color:#f6ad55;">LIMIT</span> 10;
<span style="color:#68d391;">-- RLS automatically adds: AND tenant_id = 123</span>
<span style="color:#68d391;">-- Cannot be bypassed by application code</span></div>
        </div>
      </section>

      <section id="audit-logging" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Audit Logging Architecture for Data Platforms</h2>

        <!-- ── ILLUSTRATION 2: Audit Logging Architecture ── -->
        <div style="margin:0 0 2rem;display:flex;justify-content:center;">
        <div style="width:75%;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(2,32,62,0.13);">
          <img src="/static/soc2-audit-logging.jpg" alt="Data center server racks with blue lighting — the physical infrastructure underpinning audit logging and security compliance" style="width:100%;height:auto;display:block;"/>
          <p style="background:#f7fafc;padding:10px 16px;margin:0;font-size:0.78rem;color:#718096;text-align:center;border-top:1px solid #e2e8f0;">
            <i class="fas fa-layer-group" style="margin-right:6px;color:#1B6CA8;"></i>Three-tier audit logging: immutable infrastructure logs → application event streams → encrypted long-term storage vault.
          </p>
        </div></div>

        <p class="leading-relaxed mb-4">SOC 2 requires comprehensive audit logs covering authentication events, data access, system changes, and security incidents. For data-driven SaaS, the volume and complexity of relevant events is orders of magnitude higher than a simple web application. Designing audit logging that satisfies auditors without overwhelming your operations team requires careful architecture.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Three-Tier Audit Logging Architecture</h3>
          <div class="grid grid-cols-1 gap-4 mb-4">
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#02203E;color:white;border-radius:8px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.9rem;">T1</span>
                <div>
                  <p class="font-bold text-gray-800">Infrastructure Layer — Immutable, High-Volume</p>
                  <p class="text-sm text-gray-500">Cloud provider native logging · PostgreSQL pg_audit · S3 access logs</p>
                </div>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">Captures every database query, API call, and storage operation. Immutable because it is written by the infrastructure provider rather than the application. Retention: 90 days hot, 1 year cold in encrypted S3/GCS. Key events: all SQL statements above threshold (configurable by query cost), all authentication attempts, all schema changes, all DDL operations.</p>
            </div>
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#1B6CA8;color:white;border-radius:8px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.9rem;">T2</span>
                <div>
                  <p class="font-bold text-gray-800">Application Layer — Semantic, Business-Context-Rich</p>
                  <p class="text-sm text-gray-500">Application audit trail · User action logs · Data export records</p>
                </div>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">Records business-level events with user context: who exported which dataset, who modified which model configuration, who accessed which customer records, and why (including the reason code if captured). This layer provides the human-readable narrative that auditors and your own security team need for investigations. Schema: <code>(event_type, actor_id, actor_type, resource_type, resource_id, action, metadata_jsonb, ip_address, session_id, occurred_at)</code>.</p>
            </div>
            <div class="metric-card">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#2D8CC4;color:white;border-radius:8px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.9rem;">T3</span>
                <div>
                  <p class="font-bold text-gray-800">SIEM Layer — Correlated, Alerting, Retention-Managed</p>
                  <p class="text-sm text-gray-500">Datadog SIEM · Splunk · AWS Security Hub + CloudTrail Lake</p>
                </div>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">Aggregates and correlates events from T1 and T2 into security-relevant signals. Generates alerts for: unusual access patterns (user accessing 1000x their normal data volume), off-hours administrative access, failed authentication cascades, anomalous embedding queries (potential data exfiltration via semantic search). Retention policies enforced here. SOC 2 evidence dashboards generated automatically.</p>
            </div>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">AI-Specific Log Events</h3>
          <p class="leading-relaxed mb-3">Standard logging frameworks were not designed for AI systems. Data-driven SaaS companies must extend their logging to capture AI-specific events that auditors increasingly examine:</p>
          <table>
            <thead><tr><th>Event Type</th><th>Why It Matters for SOC 2</th><th>Key Fields to Log</th></tr></thead>
            <tbody>
              <tr>
                <td>RAG query with retrieval context</td>
                <td>Demonstrates tenant isolation in semantic search; enables anomaly detection</td>
                <td>tenant_id, query_vector_hash, retrieved_chunk_ids, latency_ms, result_count</td>
              </tr>
              <tr>
                <td>Embedding pipeline execution</td>
                <td>Proves which data was processed; enables staleness audits</td>
                <td>pipeline_id, document_count, embedding_model, start_time, end_time, error_count</td>
              </tr>
              <tr>
                <td>Model inference request</td>
                <td>Tracks customer data processed by AI; supports GDPR data mapping</td>
                <td>model_id, model_version, input_hash (not raw input), tenant_id, inference_time_ms</td>
              </tr>
              <tr>
                <td>Model promotion to production</td>
                <td>Change management evidence for AI deployments</td>
                <td>model_id, from_version, to_version, approver_id, test_results_url, deployed_at</td>
              </tr>
              <tr>
                <td>Training job execution</td>
                <td>Data lineage for regulatory audits; evidence of PII exclusion</td>
                <td>job_id, dataset_version, training_record_count, pii_check_passed, run_by, duration</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="vendor-risk" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Third-Party and Vendor Risk Management</h2>

        <p class="leading-relaxed mb-4">Data-driven SaaS companies typically have a larger and more complex vendor footprint than traditional software companies. AI model providers (OpenAI, Anthropic, Cohere), vector database services (Pinecone, Weaviate Cloud), data pipeline platforms (Fivetran, dbt Cloud), and cloud infrastructure providers all sit in the data path and must be evaluated under the SOC 2 vendor risk management framework.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Vendor Risk Tiering for AI Systems</h3>
          <table>
            <thead><tr><th>Vendor Tier</th><th>Examples</th><th>Due Diligence Required</th><th>Review Frequency</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Tier 1 — Critical Data Path</strong></td>
                <td>Cloud provider, primary database, LLM API provider, vector DB</td>
                <td>SOC 2 Type II report review, contract DPA, data residency confirmation, sub-processor disclosure</td>
                <td>Annual + on incident</td>
              </tr>
              <tr>
                <td><strong>Tier 2 — Data Processing</strong></td>
                <td>ETL tools, analytics platforms, embedding API providers, monitoring SaaS</td>
                <td>SOC 2 or ISO 27001 report, security questionnaire, data retention policy review</td>
                <td>Annual</td>
              </tr>
              <tr>
                <td><strong>Tier 3 — Support Services</strong></td>
                <td>Communication tools, project management, HR platforms</td>
                <td>Security questionnaire, privacy policy review</td>
                <td>Biennial</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">The LLM Provider Problem</h3>
          <p class="leading-relaxed mb-3">Using third-party LLM APIs (OpenAI, Anthropic, Claude) creates a unique vendor risk challenge: customer data sent to these APIs is potentially processed in ways that may not align with your SOC 2 commitments. The 2025 criteria specifically address this through AI model governance requirements. The control pattern that auditors accept:</p>

          <div class="success-box">
            <div class="label">✓ ACCEPTED CONTROL PATTERN FOR LLM API VENDORS</div>
            <ul class="text-sm space-y-2 mt-2">
              <li>1. <strong>Data classification before sending:</strong> Only send data classified as "AI-processable" to external LLM APIs. PII must be redacted or pseudonymized at the application layer before transmission.</li>
              <li>2. <strong>Enterprise API agreements:</strong> Use enterprise-tier API agreements that include zero data retention clauses (OpenAI Enterprise, Anthropic's commercial API with data processing addendum).</li>
              <li>3. <strong>Transmission logging:</strong> Log every API call that transmits customer data context, including which tenant's data was included and timestamp.</li>
              <li>4. <strong>Contract DPA:</strong> Maintain a signed Data Processing Agreement with each LLM provider that classifies them as a sub-processor under your privacy commitments.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="automation" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Automation Strategy: How to Make SOC 2 Operationally Sustainable</h2>

        <p class="leading-relaxed mb-4">The single most important investment for sustainable SOC 2 compliance is evidence automation. Teams that collect evidence manually — screenshots, exports, quarterly spreadsheet reviews — spend 40–60 hours per <em>audit cycle</em> on evidence collection alone (Screenata, 2025). Teams with mature automation can reduce that to under two hours per cycle. The difference is not marginal; it is the difference between compliance that is sustainable and compliance that burns out your engineering team.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Compliance Automation Platform Comparison</h3>
          <table>
            <thead><tr><th>Platform</th><th>Best For</th><th>Key Strength</th><th>Annual Cost (Est.)</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Vanta</strong></td>
                <td>Startups moving fast, first SOC 2</td>
                <td>1,200+ pre-built tests running hourly; fastest time to first report; strong startup ecosystem</td>
                <td>$15K–$40K/yr</td>
              </tr>
              <tr>
                <td><strong>Drata</strong></td>
                <td>Series B+ companies needing customization</td>
                <td>Deep workflow customization; strong multi-framework support (SOC 2 + ISO + HIPAA simultaneously)</td>
                <td>$20K–$60K/yr</td>
              </tr>
              <tr>
                <td><strong>Secureframe</strong></td>
                <td>Mid-market, multiple frameworks</td>
                <td>Penetration testing bundled; good value for multi-framework compliance programs</td>
                <td>$15K–$35K/yr</td>
              </tr>
              <tr>
                <td><strong>Thoropass</strong></td>
                <td>Audit-inclusive pricing preferred</td>
                <td>Auditor included in platform; eliminates separate auditor procurement</td>
                <td>$25K–$50K/yr (all-in)</td>
              </tr>
            </tbody>
          </table>

          <div class="warning-box mt-4">
            <div class="label">⚠ IMPORTANT: Platform ≠ Compliance</div>
            <p class="text-sm">Compliance automation platforms dramatically reduce overhead but do not eliminate engineering work. You still need to implement the actual security controls. Vanta can automatically verify that MFA is enabled — but you still have to enable MFA and enforce it. The platform evidence is only as good as the controls it is monitoring.</p>
          </div>
        </div>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">What to Automate vs. Keep Manual</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="success-box">
              <div class="label">✓ AUTOMATE THESE</div>
              <ul class="text-sm space-y-1 mt-2">
                <li>• MFA enforcement verification (all users, all systems)</li>
                <li>• Access review scheduling and evidence collection</li>
                <li>• Security training completion tracking</li>
                <li>• Vendor SOC 2 report expiry monitoring</li>
                <li>• Cloud configuration drift detection</li>
                <li>• Encryption-at-rest and in-transit verification</li>
                <li>• Vulnerability scan scheduling and result capture</li>
                <li>• Employee onboarding/offboarding access provisioning</li>
              </ul>
            </div>
            <div class="warning-box" style="margin:0;">
              <div class="label">⚠ KEEP THESE MANUAL (WITH DOCUMENTED PROCESS)</div>
              <ul class="text-sm space-y-1 mt-2">
                <li>• Annual risk assessment review and updates</li>
                <li>• Incident postmortem writing and review</li>
                <li>• Vendor security questionnaire interpretation</li>
                <li>• Policy exception approval and review</li>
                <li>• Penetration testing scope definition and review</li>
                <li>• AI model governance decisions</li>
                <li>• SOC 2 scope boundary decisions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Realistic Timeline and Cost for Data-Driven SaaS</h2>

        <p class="leading-relaxed mb-4">The internet is full of "get SOC 2 in 30 days" marketing claims. These are misleading for data-driven SaaS companies with complex AI pipelines. Here is the realistic picture based on actual timelines from B2B SaaS companies with data platform complexity comparable to a ThunderScan-style product.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Phase-by-Phase Timeline</h3>
          <div class="grid grid-cols-1 gap-4">
            <div class="phase-card" style="background:#f0f6fb;border:2px solid #1B6CA8;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#1B6CA8;color:white;border-radius:8px;padding:4px 12px;font-weight:700;font-size:0.85rem;">PHASE 1</span>
                <p class="font-bold text-gray-800">Gap Assessment and Scope Definition (Weeks 1–4)</p>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p class="font-semibold text-gray-700 mb-1">Activities</p>
                  <ul class="text-gray-600 space-y-1">
                    <li>• Map all data flows: ingestion, processing, storage, access</li>
                    <li>• Identify all AI systems in scope (models, pipelines, RAG)</li>
                    <li>• Conduct gap assessment against Trust Services Criteria</li>
                    <li>• Select compliance automation platform</li>
                    <li>• Define audit scope boundaries with future auditor</li>
                  </ul>
                </div>
                <div>
                  <p class="font-semibold text-gray-700 mb-1">Typical Costs</p>
                  <ul class="text-gray-600 space-y-1">
                    <li>• Compliance platform setup: $5K–$15K</li>
                    <li>• Consultant gap assessment: $8K–$20K</li>
                    <li>• Engineering time: 40–80 hours</li>
                    <li>• Total phase 1: ~$20K–$40K</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="phase-card" style="background:#f7fafc;border:2px solid #e2e8f0;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#4a5568;color:white;border-radius:8px;padding:4px 12px;font-weight:700;font-size:0.85rem;">PHASE 2</span>
                <p class="font-bold text-gray-800">Control Implementation (Months 2–4)</p>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">The heaviest engineering investment. For data-driven SaaS, this includes implementing database audit logging, configuring row-level security, building evidence-generating automation for AI pipeline logs, establishing change management process for model deployments, and remediating cloud configuration gaps. Typical investment: 200–400 engineering hours, $30K–$80K total.</p>
            </div>

            <div class="phase-card" style="background:#f7fafc;border:2px solid #e2e8f0;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#4a5568;color:white;border-radius:8px;padding:4px 12px;font-weight:700;font-size:0.85rem;">PHASE 3</span>
                <p class="font-bold text-gray-800">Evidence Accumulation Period (Months 4–10)</p>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">SOC 2 Type II requires evidence that controls operated consistently over the observation period (typically 6–12 months). This phase is primarily about operating the controls you built, collecting evidence, and resolving any gaps discovered. Monthly review cycles with the compliance platform are essential to catch issues before they become audit findings.</p>
            </div>

            <div class="phase-card" style="background:#f0fff4;border:2px solid #38a169;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <span style="background:#38a169;color:white;border-radius:8px;padding:4px 12px;font-weight:700;font-size:0.85rem;">PHASE 4</span>
                <p class="font-bold text-gray-800">Formal Audit (Months 10–12)</p>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">Auditor fieldwork (3–6 weeks), evidence review, and report issuance. Budget $15K–$50K for auditor fees depending on scope. Larger scopes (multiple Trust Services Categories, complex AI systems, many integrations) drive cost toward the upper end. After the first Type II audit, subsequent annual audits are typically less expensive because controls are mature and evidence is automated.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="common-failures" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Where Data-Driven SaaS Teams Fail</h2>

        <div class="warning-box mb-4">
          <div class="label">⚠ FAILURE MODE 1: Scoping AI Systems Too Late</div>
          <p class="text-sm">Teams often define their SOC 2 scope before their AI systems are mature, then add AI features during the observation period without updating the scope. Auditors flag this as a scope gap. Fix: define scope explicitly enough to cover "AI-powered features operating in production" even if specific implementations change. Revisit scope whenever a new AI system is launched.</p>
        </div>

        <div class="warning-box mb-4">
          <div class="label">⚠ FAILURE MODE 2: Treating Vector Databases as Out of Scope</div>
          <p class="text-sm">Teams that added Pinecone, Weaviate, or pgvector embeddings after their initial scope definition often fail to include vector databases in access control reviews, encryption checks, or vendor risk assessments. Vector stores contain customer data (the source documents being embedded) and must be treated with the same rigor as the primary relational database.</p>
        </div>

        <div class="warning-box mb-4">
          <div class="label">⚠ FAILURE MODE 3: Model Deployments Without Change Records</div>
          <p class="text-sm">Pushing a new ML model or updated embedding to production without a change record violates SOC 2 change management controls. Fix: treat every model artifact as a versioned deployable. Use your existing deployment pipeline (GitOps, Terraform) for model deployments, and ensure every production promotion generates an artifact in your change management system with approvals captured.</p>
        </div>

        <div class="warning-box mb-4">
          <div class="label">⚠ FAILURE MODE 4: LLM API Calls Without Data Classification</div>
          <p class="text-sm">Sending customer data to external LLM APIs without first classifying and potentially redacting PII creates a confidentiality control gap. Fix: implement a data classification step in your LLM integration layer. Tag each chunk of context being sent (contains PII, contains customer content, contains system-only data). Apply redaction to PII-tagged content before transmission.</p>
        </div>

        <div class="warning-box">
          <div class="label">⚠ FAILURE MODE 5: CUEC Blindness</div>
          <p class="text-sm">Complementary User Entity Controls (CUECs) are controls that your vendors place on you — they appear in your vendors' SOC 2 reports and describe what you are responsible for doing to maintain security. Most teams never read their vendors' SOC 2 reports carefully enough to identify CUECs. Fix: when collecting vendor SOC 2 reports, specifically extract and document the CUEC section for each critical vendor, then verify you are actually implementing each required control.</p>
        </div>
      </section>

      <section id="db-specific" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Database-Specific Controls That Auditors Examine</h2>

        <p class="leading-relaxed mb-4">For data-driven SaaS companies, the database layer receives heightened scrutiny because it is where the most sensitive customer data resides. Auditors have become increasingly sophisticated in evaluating database security controls, particularly in the context of AI data access patterns.</p>

        <div class="subsection">
          <h3 class="text-xl font-bold mb-3">Essential Database Security Controls</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2"><i class="fas fa-key mr-2" style="color:#1B6CA8;"></i>Encryption Controls</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Encryption at rest (AES-256 minimum, KMS-managed keys)</li>
                <li>• TLS 1.2+ for all connections (no TLS 1.0/1.1)</li>
                <li>• Column-level encryption for highest-sensitivity fields (SSN, payment data)</li>
                <li>• Vector embeddings encrypted at rest (they can reconstruct source content)</li>
              </ul>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2"><i class="fas fa-users-cog mr-2" style="color:#1B6CA8;"></i>Access Controls</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• No shared database credentials (each service account is unique)</li>
                <li>• Least-privilege: AI pipelines get SELECT only on specific schemas</li>
                <li>• Quarterly access reviews with evidence captured</li>
                <li>• MFA required for all human access to production databases</li>
              </ul>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2"><i class="fas fa-history mr-2" style="color:#1B6CA8;"></i>Audit Logging</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• pg_audit enabled with DDL and role change logging at minimum</li>
                <li>• Logs shipped to immutable external store (CloudTrail Lake, S3 with WORM)</li>
                <li>• Alerting on high-volume data exports (&gt;10K rows in single query)</li>
                <li>• Alerts on off-hours human access to production</li>
              </ul>
            </div>
            <div class="metric-card">
              <p class="font-bold text-gray-800 mb-2"><i class="fas fa-network-wired mr-2" style="color:#1B6CA8;"></i>Network Controls</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Database not publicly accessible (VPC-only, no public endpoint)</li>
                <li>• Separate security groups for application servers vs. AI pipeline instances</li>
                <li>• VPN or private link required for all developer access</li>
                <li>• IP allowlisting for all production database connections</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="conclusion" class="section">
        <h2 class="text-3xl font-bold mb-6 text-gray-900">Conclusion</h2>
        <p class="leading-relaxed mb-4">SOC 2 compliance for data-driven SaaS is more complex than it was two years ago, and will become more complex as AI governance requirements mature. The 2025 AICPA updates — requiring explicit AI governance, continuous monitoring evidence, and cloud configuration management — mean that companies which designed their compliance programs around pre-AI workflows face non-trivial remediation work.</p>

        <p class="leading-relaxed mb-4">The organizations that handle this transition well share three characteristics: they treat SOC 2 as an engineering problem, not a paperwork problem; they invest in automation infrastructure early enough to capture evidence over meaningful time periods; and they scope their AI systems explicitly from the beginning rather than treating them as out-of-scope novelties.</p>

        <div class="highlight-box">
          <p class="font-semibold mb-2" style="color:#02203E;">The bottom line for data-driven SaaS founders and CTOs:</p>
          <p>Every enterprise deal your sales team pursues requires SOC 2. Every month without it is a month of qualified deals that cannot close. The $50K–$150K total investment in a first SOC 2 Type II program — properly designed and automated — typically pays back in the first blocked deal it unblocks. The question is not whether to pursue SOC 2, but how to build it in a way that does not require continuous heroic effort to maintain.</p>
        </div>

        <!-- Sources -->
        <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
          <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
            <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
          </h4>
          <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
            <li>DSALTA. (2025). <a href="https://www.dsalta.com/resources/articles/soc-2-best-practices-2025-your-complete-guide-to-modern-compliance-excellence" class="citation" target="_blank" rel="noopener">SOC 2 Best Practices 2025: Your Complete Guide to Modern Compliance Excellence.</a></li>
            <li>Drata. (2025). <a href="https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost" class="citation" target="_blank" rel="noopener">How Much Does a SOC 2 Audit Cost?</a></li>
            <li>Vanta. (2025). <a href="https://www.vanta.com/collection/soc-2/soc-2-audit-timeline" class="citation" target="_blank" rel="noopener">SOC 2 Audit Timeline: What to Expect.</a></li>
            <li>SecureLeap. (2025). <a href="https://www.secureleap.tech/blog/soc-2-tools-vanta-drata-secureframe-guide-2025" class="citation" target="_blank" rel="noopener">SOC 2 Tools Comparison 2025: Vanta, Drata, and Secureframe.</a></li>
            <li>AICPA-CIMA. (2022). <a href="https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022" class="citation" target="_blank" rel="noopener">2017 Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy (With Revised Points of Focus — 2022).</a> American Institute of CPAs.</li>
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
            <a href="https://www.isaacshi.com/essays/the-tower-of-london-and-cybersecurity" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">The Tower of London &amp; Cybersecurity</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">How a 1,000-year-old fortress's defense architecture mirrors what modern SaaS companies must build — layered, deliberate, and never optional.</div>
            </a>
            <a href="https://www.isaacshi.com/essays/ai-white-walkers-or-hal9000" target="_blank" rel="noopener"
               style="text-decoration:none;background:#fff;border:1.5px solid #fcd34d;border-radius:10px;padding:14px 16px;display:block;transition:all 0.2s;"
               onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 4px 14px rgba(217,119,6,0.15)'"
               onmouseout="this.style.borderColor='#fcd34d';this.style.boxShadow='none'">
              <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#d97706;text-transform:uppercase;margin-bottom:6px;font-family:'Inter',sans-serif;">Essay · Isaac Shi</div>
              <div style="font-family:'Merriweather',serif;font-size:0.9rem;font-weight:700;color:#02203E;line-height:1.4;margin-bottom:6px;">AI: White Walkers or HAL 9000?</div>
              <div style="font-size:0.78rem;color:#78350f;line-height:1.5;">The broader threat landscape that makes compliance infrastructure like SOC 2 strategically essential in an AI-accelerated world.</div>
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
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with your team and help more SaaS companies navigate compliance.</div>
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
      <a href="/thesis/Database-Normalization-and-Schema-Design" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">Database Normalization &amp; Schema Design</div>
      </a>
      <a href="/thesis/Relational-vs-NoSQL-The-Architects-Dilemma" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#1B6CA8';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Data Architecture</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">Relational vs. NoSQL: The Architect&#39;s Dilemma</div>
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
  // Scrollspy: highlight TOC link matching the section currently in view
  var tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  var sectionIds = tocLinks.map(function(a) { return a.getAttribute('href').slice(1); });
  var sections = sectionIds.map(function(id) { return document.getElementById(id); }).filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  // Track which sections are currently visible
  var visibleSet = new Set();

  function setActive() {
    // Pick the topmost visible section
    var activeId = null;
    for (var i = 0; i < sections.length; i++) {
      if (visibleSet.has(sections[i].id)) { activeId = sections[i].id; break; }
    }
    tocLinks.forEach(function(a) {
      var isActive = a.getAttribute('href') === '#' + activeId;
      a.classList.toggle('toc-active', isActive);
    });
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) { visibleSet.add(entry.target.id); }
      else { visibleSet.delete(entry.target.id); }
    });
    setActive();
  }, {
    // Fire when section crosses the upper 20% of the viewport
    rootMargin: '-10% 0px -70% 0px',
    threshold: 0
  });

  sections.forEach(function(s) { observer.observe(s); });
})();
</script>
</body>
</html>`)
})
