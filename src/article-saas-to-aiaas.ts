import { Hono } from 'hono'
export const articleSaasToAiaasApp = new Hono()

const PRINT_CSS = `
<style id="print-css">
@media print {
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  nav, footer, .pdf-btn, .pdf-hero-btn, #li-hero-btn, #li-share-btn, .no-print,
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
  html, body {
    background: #fff !important; color: #1a202c !important;
    font-family: 'Merriweather', Georgia, serif;
    font-size: 10.5pt; line-height: 1.8;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .article-branded-header { background: #02203E !important; color: #fff !important; padding: 28pt 0 22pt !important; }
  .article-branded-header * { color: #fff !important; }
  .article-branded-header .container, .article-branded-header .max-w-6xl, .article-branded-header .max-w-5xl, .article-branded-header .max-w-4xl { padding-left: 20pt !important; padding-right: 20pt !important; }
  body::after {
    content: "Thor ThunderScan Thesis  ·  thunderscan.ai";
    position: fixed; bottom: 10mm; left: 16mm; right: 16mm;
    text-align: center; font-size: 7.5pt; color: #94a3b8;
    border-top: 0.5pt solid #dde5f0; padding-top: 4pt;
    font-family: 'Inter', Arial, sans-serif;
  }
  h1 { font-size: 20pt !important; color: #02203E !important; }
  h2 { font-size: 14pt !important; color: #02203E !important; page-break-after: avoid; }
  h3 { font-size: 11pt !important; color: #1B6CA8 !important; page-break-after: avoid; }
  p  { font-size: 10.5pt !important; margin-bottom: 8pt !important; orphans: 3; widows: 3; }
  .saas-table { page-break-inside: avoid; }
  .print-watermark { display: block !important; position: fixed; top: 8mm; right: 16mm; font-size: 7pt; color: #94a3b8; font-family: 'Inter', Arial, sans-serif; }
  .print-end-logo { display: flex !important; flex-direction: column; align-items: center; justify-content: center; padding: 28pt 0 20pt; margin-top: 24pt; border-top: 0.5pt solid #dde5f0; }
}
.print-watermark { display: none; }
.print-end-logo { display: none; }
</style>
<div class="print-watermark">THOR THUNDERSCAN · thunderscan.ai</div>
`

const BLOG_NAV = `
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

articleSaasToAiaasApp.get('/thesis/From-SaaS-to-AIaaS', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>From SaaS to AIaaS: How to Survive the SaaS-pocalypse — Thor ThunderScan Thesis</title>
  <meta name="description" content="A Strategic Guide for B2B SaaS Founders. The SaaS playbook is burning. Learn how to transition from Software as a Service to Agentic Intelligence as a Service before vertical AI startups bypass you entirely."/>
  <meta property="og:title" content="From SaaS to AIaaS: How to Survive the SaaS-pocalypse"/>
  <meta property="og:description" content="A Strategic Guide for B2B SaaS Founders by Isaac Shi, Co-Founder & GP of Golden Section VC."/>
  <meta property="og:type" content="article"/>
  <meta property="og:image" content="${baseUrl}/static/og-saas-to-aiaas.jpg"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:url" content="${baseUrl}/thesis/From-SaaS-to-AIaaS"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-saas-to-aiaas.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet"/>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Merriweather', Georgia, serif;
      background: #f8f9fb;
      color: #1a202c;
      line-height: 1.85;
    }

    /* ── HERO ── */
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

    /* ── OPENING QUOTE ── */
    .opening-quote {
      max-width: 680px; margin: 0 auto;
      padding: 48px 24px 0;
      text-align: center;
    }
    .opening-quote blockquote {
      font-size: 1.25rem; font-style: italic;
      color: #02203E; line-height: 1.6;
      position: relative;
    }
    .opening-quote blockquote::before {
      content: '\u201C';
      font-size: 5rem; color: #dce8f5; line-height: 0;
      position: absolute; top: 28px; left: -18px;
      font-family: Georgia, serif;
    }
    .opening-quote cite {
      display: block; margin-top: 14px;
      font-family: 'Inter', sans-serif; font-size: 0.88rem;
      font-style: normal; color: #718096; font-weight: 600;
    }

    /* ── TWO-COLUMN LAYOUT ── */
    .article-layout {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 2.5rem;
      padding: 0 24px;
      align-items: start;
    }
    @media (max-width: 900px) {
      .article-layout { grid-template-columns: 1fr; }
      .toc-col { display: none; }
    }

    /* ── TOC ── */
    .toc-col { padding-top: 48px; align-self: stretch; height: 100%; }
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc {
      background: #f7fafc; padding: 1.75rem;
      border-radius: 0.75rem; position: sticky;
      top: 5rem; border: 1px solid #e2e8f0;
      max-height: calc(100vh - 7rem);
      overflow-y: auto;
    }
    .toc h3 { font-size: 0.95rem; font-weight: 700; margin-bottom: 1rem; color: #02203E; font-family: 'Inter', sans-serif; }
    .toc a { color: #4a5568; text-decoration: none; display: block;
      padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0;
      font-size: 1.1rem; font-family: 'Inter', sans-serif;
      transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s;
      border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }

    /* ── ARTICLE BODY ── */
    .blog-body {
      max-width: 720px;
      padding: 52px 0 64px;
    }

    /* ── SECTION HEADINGS ── */
    .section-heading {
      font-family: 'Merriweather', serif;
      font-size: 1.6rem; font-weight: 700;
      color: #02203E; margin: 52px 0 18px;
      padding-bottom: 12px;
      border-bottom: 2px solid #dce8f5;
    }
    .section-heading:first-of-type { margin-top: 0; }

    /* ── BODY TEXT ── */
    .blog-body p {
      font-size: 1.05rem; line-height: 1.9;
      color: #2d3748; margin-bottom: 22px;
    }
    .blog-body p strong { color: #02203E; }
    .blog-body p.lead {
      font-size: 1.15rem; color: #1a202c;
      border-left: 4px solid #f59e0b;
      padding-left: 18px; margin-bottom: 28px;
    }
    .burning {
      font-size: 1.25rem; font-weight: 700;
      color: #c53030; font-style: italic;
      text-align: center; margin: 8px 0 28px;
    }

    /* ── PULL QUOTE ── */
    .pull-quote {
      background: #02203E;
      border-radius: 14px;
      padding: 28px 32px;
      margin: 36px 0;
      text-align: center;
    }
    .pull-quote p {
      font-size: 1.2rem !important; font-style: italic;
      color: #fff !important; margin: 0 !important;
      line-height: 1.6 !important;
    }
    .pull-quote .pq-label {
      display: block; margin-top: 12px;
      font-family: 'Inter', sans-serif; font-size: 0.8rem;
      color: rgba(255,255,255,0.5); font-style: normal;
      font-weight: 600; letter-spacing: 0.06em;
    }

    /* ── COMPARISON TABLE ── */
    .saas-table-wrap { margin: 32px 0; overflow-x: auto; border-radius: 12px; box-shadow: 0 2px 16px rgba(2,32,62,0.09); }
    .saas-table { width: 100%; border-collapse: collapse; font-family: 'Inter', sans-serif; font-size: 0.9rem; }
    .saas-table thead th {
      padding: 13px 16px; text-align: left; font-weight: 700;
      font-size: 0.85rem; letter-spacing: 0;
    }
    .saas-table thead th:first-child { background: #02203E; color: #fff; width: 28%; }
    .saas-table thead th:nth-child(2) { background: #4a5568; color: #fff; }
    .saas-table thead th:nth-child(3) { background: #1B6CA8; color: #fff; }
    .saas-table tbody tr:nth-child(even) td { background: #f7fafc; }
    .saas-table tbody tr:hover td { background: #ebf4ff; }
    .saas-table td { padding: 11px 16px; border-bottom: 1px solid #e2e8f0; vertical-align: top; color: #2d3748; }
    .saas-table td:first-child { font-weight: 700; color: #02203E; background: #f0f6fb; }
    .saas-old { color: #718096; }
    .saas-new { color: #1B6CA8; font-weight: 600; }

    /* ── EXAMPLE CALLOUT ── */
    .example-box {
      display: grid; grid-template-columns: 1fr 1fr; gap: 0;
      border-radius: 12px; overflow: hidden; margin: 32px 0;
      box-shadow: 0 2px 16px rgba(2,32,62,0.09);
    }
    .ex-old { background: #f7fafc; padding: 24px; border-right: 1px solid #e2e8f0; }
    .ex-new { background: #edf7ed; padding: 24px; }
    .ex-label {
      font-family: 'Inter', sans-serif; font-size: 0.72rem;
      font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      margin-bottom: 10px;
    }
    .ex-old .ex-label { color: #a0aec0; }
    .ex-new .ex-label { color: #16a34a; }
    .ex-old p, .ex-new p { font-size: 0.92rem !important; color: #2d3748 !important; margin: 0 !important; line-height: 1.65 !important; }

    /* ── THREE FORCES ── */
    .force-card {
      display: flex; gap: 20px; align-items: flex-start;
      background: white; border: 1.5px solid #dce8f5;
      border-radius: 12px; padding: 22px 24px; margin-bottom: 16px;
      box-shadow: 0 1px 6px rgba(2,32,62,0.05);
      transition: box-shadow 0.2s, border-color 0.2s;
    }
    .force-card:hover { box-shadow: 0 4px 18px rgba(27,108,168,0.12); border-color: #1B6CA8; }
    .force-num {
      flex-shrink: 0; width: 38px; height: 38px;
      background: #02203E; color: white;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-family: 'Inter', sans-serif; font-weight: 800; font-size: 1rem;
    }
    .force-title { font-family: 'Inter', sans-serif; font-weight: 700; color: #02203E; margin-bottom: 6px; font-size: 1rem; }
    .force-body { font-family: 'Merriweather', serif; font-size: 0.92rem !important; color: #4a5568 !important; line-height: 1.75 !important; margin: 0 !important; }

    /* ── STEPS ── */
    .step-block { margin-bottom: 32px; }
    .step-header {
      display: flex; align-items: center; gap: 14px; margin-bottom: 12px;
    }
    .step-badge {
      background: linear-gradient(135deg, #1B6CA8, #02203E);
      color: white; border-radius: 8px; padding: 6px 14px;
      font-family: 'Inter', sans-serif; font-size: 0.75rem;
      font-weight: 800; letter-spacing: 0.05em; white-space: nowrap;
    }
    .step-title { font-family: 'Inter', sans-serif; font-weight: 700; font-size: 1.08rem; color: #02203E; }
    .step-body { font-size: 0.97rem !important; color: #2d3748 !important; line-height: 1.85 !important; margin: 0 !important; }
    .flow-arrow {
      font-family: 'Inter', sans-serif; font-size: 0.88rem;
      color: #1B6CA8; font-weight: 700; margin: 10px 0;
      padding: 8px 14px; background: #f0f6fb; border-radius: 8px;
      display: inline-block;
    }
    code.inline {
      background: #f0f6fb; color: #1B6CA8; font-family: 'Courier New', monospace;
      font-size: 0.88em; padding: 2px 7px; border-radius: 5px;
      border: 1px solid #dce8f5;
    }

    /* ── OPPORTUNITIES ── */
    .opp-section { margin-bottom: 32px; }
    .opp-title {
      font-family: 'Inter', sans-serif; font-weight: 800;
      font-size: 1rem; color: #02203E;
      display: flex; align-items: center; gap: 10px;
      margin-bottom: 10px;
    }
    .opp-icon {
      width: 32px; height: 32px; border-radius: 8px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .pricing-list { list-style: none; margin: 10px 0 14px 0; padding: 0; }
    .pricing-list li {
      display: flex; align-items: flex-start; gap: 10px;
      font-family: 'Merriweather', serif; font-size: 0.93rem;
      color: #2d3748; padding: 7px 0; border-bottom: 1px solid #f0f6fb;
      line-height: 1.6;
    }
    .pricing-list li:last-child { border-bottom: none; }
    .pricing-list li::before { content: '→'; color: #1B6CA8; font-weight: 700; flex-shrink: 0; margin-top: 1px; }

    /* ── CLOSING QUOTE ── */
    .closing-quote {
      background: linear-gradient(135deg, #02203E 0%, #1B6CA8 100%);
      border-radius: 16px; padding: 40px 36px; margin: 48px 0 32px;
      text-align: center;
    }
    .closing-quote blockquote {
      font-size: 1.15rem; font-style: italic; color: rgba(255,255,255,0.95);
      line-height: 1.65; margin: 0;
    }
    .closing-quote cite {
      display: block; margin-top: 14px;
      font-family: 'Inter', sans-serif; font-size: 0.83rem;
      font-style: normal; color: rgba(255,255,255,0.55); font-weight: 600;
    }

    /* ── RESPONSIVE ── */
    @media (max-width: 600px) {
      .example-box { grid-template-columns: 1fr; }
      .ex-old { border-right: none; border-bottom: 1px solid #e2e8f0; }
      .blog-body { padding: 36px 20px 48px; }
      .pull-quote { padding: 22px 20px; }
    }
    html { scroll-padding-top: 80px; }
  </style>
${PRINT_CSS}
</head>
<body class="bg-gray-50">
${BLOG_NAV}

<!-- ═══════════════════════════════════════════
     HERO
═══════════════════════════════════════════ -->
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
            <i class="fas fa-robot" style="color:#f59e0b;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fbbf24;">AI Strategy</span>
          </span>
        </div>

        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.56rem,3.28vw,2.38rem);font-weight:700;margin-bottom:0.9rem;line-height:1.22;color:#fff;">From SaaS to AIaaS: How to Survive the SaaS-pocalypse and Thrive in the Age of Agentic Intelligence</h1>

        <p style="font-size:1.15rem;opacity:0.85;margin-bottom:1rem;line-height:1.5;max-width:560px;">A Strategic Guide for B2B SaaS Founders</p>

        <!-- author row -->
        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>

      <!-- RIGHT: date + actions panel -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">February 13, 2026</div>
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
<div class="no-print" style="background:#fff;border-bottom:1px solid #e8f0f8;">
  <div style="max-width:1200px;margin:0 auto;padding:0 32px;height:36px;display:flex;align-items:center;justify-content:space-between;">
    <a href="/thesis/AI-Native-B2B-Application-Development" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="font-size:0.8rem;">←</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">AI-Native B2B Application Development</span>
    </a>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/OpenClaw-Security-Risk-and-the-SaaS-Reckoning" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">OpenClaw: Security Risk and the SaaS Reckoning</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     OPENING QUOTE
═══════════════════════════════════════════ -->
<div class="opening-quote">
  <blockquote>
    "The future is already here – it's just not evenly distributed."
    <cite>— William Gibson</cite>
  </blockquote>
</div>

<!-- ═══════════════════════════════════════════
     TWO-COLUMN: TOC + ARTICLE BODY
═══════════════════════════════════════════ -->
<div class="article-layout">

  <!-- ── LEFT: TOC ── -->
  <div class="toc-col">
    <div class="toc">
      <h3><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
      <a href="#introduction">Introduction: The SaaS-pocalypse</a>
      <a href="#what-is-aiaas">What is AIaaS?</a>
      <a href="#why-act-now">Why Founders Must Act Now</a>
      <a href="#how-to-embed">How to Embed AI Agents</a>
      <a href="#opportunities">Real Opportunities</a>
      <a href="#final-thoughts">Final Thoughts</a>
    </div>
  </div>

  <!-- ── RIGHT: ARTICLE BODY ── -->
  <article class="blog-body">

  <!-- ── Introduction ── -->
  <h2 id="introduction" class="section-heading">Introduction: The Looming SaaS-pocalypse</h2>

  <p class="lead">We are standing at the precipice of the most significant shift in software since the transition from on-premise to cloud. For the last 15 years, the playbook for B2B SaaS has been relatively stable: build a tool that solves a workflow problem, charge a recurring subscription, and focus on seat expansion.</p>

  <p class="burning">That playbook is now burning.</p>

  <p>We are entering what industry analysts are quietly calling the "SaaS-pocalypse." The threat isn't just market saturation; it is a fundamental devaluation of the "seat-based" model itself. Generative AI is not a feature to add to a dashboard; it dissolves the need for human operators to click buttons in your software.</p>

  <p>In a traditional SaaS model, your revenue scales with the number of humans using your tool. But what happens when your customers use AI to reduce their headcount? If your software requires a human to operate it, and your customer replaces that human with an automated agent, your seat count goes to zero.</p>

  <div class="pull-quote">
    <p>This is the innovator's dilemma of our time. To survive, you must stop selling tools for humans and start selling outcomes delivered by agents. You must transition from SaaS (Software as a Service) to AIaaS (Agentic Intelligence as a Service).</p>
  </div>

  <!-- ── What is AIaaS ── -->
  <h2 id="what-is-aiaas" class="section-heading">What is AIaaS (Agentic Intelligence as a Service)?</h2>

  <p>To understand the transition, we must distinguish between "AI features" and "Agentic Intelligence."</p>

  <p>Most SaaS companies today are currently stuck in the "AI feature" phase. They add a "Generate Text" button to a CRM or a "Summarize" button to a project management tool. This is Copilot logic—it helps the human pilot fly the plane faster.</p>

  <p><strong>AIaaS is Autopilot logic.</strong></p>

  <p>Agentic Intelligence as a Service means your software doesn't just assist the user; it acts as the user with Agency. An "Agent" in this context is an autonomous software entity capable of perceiving its environment (your software's data), reasoning about it (using LLMs and other AI Algorithms), and taking action (executing workflows) to achieve a specific goal with minimal human intervention.</p>

  <div class="pull-quote" style="background:linear-gradient(135deg,#f59e0b,#d97706);">
    <p style="color:#02203E !important;font-weight:700;">The Core Distinction: SaaS sells a shovel. AIaaS sells the hole.</p>
    <span class="pq-label" style="color:rgba(2,32,62,0.6) !important;">In the AIaaS model, the customer pays for the work done, not the tool used to do it.</span>
  </div>

  <p>To understand this paradigm shift more concretely, consider the fundamental differences across six critical dimensions. The transition from Traditional SaaS to AIaaS (Agentic) represents not just a technological upgrade, but a complete reimagining of how software creates value. Where traditional SaaS optimizes for human engagement and "time in app," agentic systems aim to make human intervention unnecessary or supervisory in nature, a paradox that inverts conventional product metrics. The table below illustrates these contrasts:</p>

  <!-- COMPARISON TABLE -->
  <div class="saas-table-wrap">
    <table class="saas-table">
      <thead>
        <tr>
          <th>Characteristic</th>
          <th>Traditional SaaS</th>
          <th>AIaaS (Agentic)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Core Value</td>
          <td class="saas-old">Providing a toolkit for humans</td>
          <td class="saas-new">Delivering a completed outcome</td>
        </tr>
        <tr>
          <td>User Interface</td>
          <td class="saas-old">Dashboards, forms, menus, buttons</td>
          <td class="saas-new">Natural Language, Voice, Minimal UI</td>
        </tr>
        <tr>
          <td>Monetization</td>
          <td class="saas-old">Per-seat / Per-user license</td>
          <td class="saas-new">Per-outcome / Compute-usage / Value-share</td>
        </tr>
        <tr>
          <td>Engagement</td>
          <td class="saas-old">High "Time in App" is good</td>
          <td class="saas-new">"Time in App" approaches zero (set &amp; forget)</td>
        </tr>
        <tr>
          <td>Tech Stack</td>
          <td class="saas-old">CRUD Database, REST API, React/Vue frontend</td>
          <td class="saas-new">Vector DB, LLMs, Tool-Use APIs, Orchestration (LangGraph)</td>
        </tr>
        <tr>
          <td>Responsibility</td>
          <td class="saas-old">Humans are performing the duty</td>
          <td class="saas-new">Humans are performing supervisory duty</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>This comparison reveals a deeper truth: the metrics that made SaaS successful—high engagement, seat expansion, sticky interfaces—become liabilities in the agentic era. When your product's goal is to eliminate work rather than facilitate it, success means your users spend less time in your app, not more. This requires a fundamental shift in how we think about product-market fit, retention, and growth.</p>

  <p><strong>For example:</strong></p>

  <div class="example-box">
    <div class="ex-old">
      <div class="ex-label">SaaS — Old World</div>
      <p>A customer support platform where agents log in to answer tickets faster. Revenue is based on number of support agents.</p>
    </div>
    <div class="ex-new">
      <div class="ex-label">AIaaS — New World</div>
      <p>A customer support platform where an AI Agent resolves 60% of tickets autonomously, drafting responses, refunding orders via API, and closing tickets. Revenue is based on "successful resolutions."</p>
    </div>
  </div>

  <!-- ── Why Act Now ── -->
  <h2 id="why-act-now" class="section-heading">Why B2B SaaS Founders Must Act Now</h2>

  <p>The window for this transition is narrowing rapidly due to three converging forces.</p>

  <div style="margin:28px 0;">
    <div class="force-card">
      <div class="force-num">1</div>
      <div>
        <div class="force-title">The Commoditization of Interface</div>
        <p class="force-body">Standard graphical user interfaces (GUIs) are losing value. If an AI can interact with the database and API directly, the beautiful dashboard you spent three years refining becomes irrelevant. If your value proposition is "ease of use" for a human, you are competing in a dying market.</p>
      </div>
    </div>
    <div class="force-card">
      <div class="force-num">2</div>
      <div>
        <div class="force-title">The "Seat-Compression" Cycle</div>
        <p class="force-body">Your customers are under immense pressure to cut costs. They are actively looking for ways to do more with fewer employees. If your software charges by the seat, you are structurally misaligned with your customer's goal of efficiency. AIaaS aligns pricing with value (outcomes) rather than overhead (employees), making you a partner in their efficiency rather than a tax on their growth.</p>
      </div>
    </div>
    <div class="force-card">
      <div class="force-num">3</div>
      <div>
        <div class="force-title">The Vertical AI Threat</div>
        <p class="force-body">New startups are emerging that are "AI-native." They don't have your legacy code or your legacy pricing model. They are building vertical agents from day one—legal agents, medical billing agents, supply chain agents. If you do not embed agents into your existing software immediately, these upstarts will bypass you entirely.</p>
      </div>
    </div>
  </div>

  <!-- ── How to Embed ── -->
  <h2 id="how-to-embed" class="section-heading">How to Embed AI Agents in Existing Software</h2>

  <p>The good news is that incumbents have a massive advantage: <strong>Context and Trust.</strong> You have the historical data, the integrations, and the customer trust that new AI startups lack. Here is how you leverage that to embed agents.</p>

  <div class="step-block">
    <div class="step-header">
      <span class="step-badge">STEP 1</span>
      <span class="step-title">Identify "Cognitive Loops"</span>
    </div>
    <p class="step-body">Look at your user logs. Where do users spend time "thinking" inside your app? It usually follows a pattern: <span class="flow-arrow">Read Data → Make Decision → Click Button</span> For a project management tool, this loop might be: <span class="flow-arrow">Review project status → Notice deadline is at risk → Email stakeholder</span> This entire loop is a candidate for an Agent.</p>
  </div>

  <div class="step-block">
    <div class="step-header">
      <span class="step-badge">STEP 2</span>
      <span class="step-title">Build the "Context Layer"</span>
    </div>
    <p class="step-body">LLMs are generic; your data is specific. You must build a Retrieval-Augmented Generation (RAG) pipeline that feeds your specific proprietary data into the model. An agent cannot act intelligently on your platform if it doesn't "know" the history of the account. <strong>Your database is your moat.</strong></p>
  </div>

  <div class="step-block">
    <div class="step-header">
      <span class="step-badge">STEP 3</span>
      <span class="step-title">Define "Tool Use" Capabilities</span>
    </div>
    <p class="step-body">An agent is useless if it can only chat. It must be able to "do." You need to wrap your internal functions as "tools" that the AI can call. If your software allows a user to "Approve Expense," you must expose an <code class="inline">approve_expense()</code> function that the AI Agent can trigger based on its reasoning.</p>
  </div>

  <!-- ── Real Opportunities ── -->
  <h2 id="opportunities" class="section-heading">Real Opportunities in the AIaaS Transition</h2>

  <p>The transition to AIaaS opens up new revenue streams that are often more lucrative than subscriptions.</p>

  <div class="opp-section">
    <div class="opp-title">
      <div class="opp-icon"><i class="fas fa-coins" style="color:white;font-size:0.85rem;"></i></div>
      The Outcome-Based Pricing Model
    </div>
    <p style="font-size:0.97rem;color:#4a5568;margin-bottom:12px;">Instead of charging $50/month per user, you can charge per unit of work (outcome).</p>
    <ul class="pricing-list">
      <li>Recruiting Software: Charge per interview scheduled by the agent.</li>
      <li>Accounting Software: Charge per invoice successfully reconciled.</li>
      <li>Cybersecurity: Charge per threat automatically neutralized.</li>
    </ul>
    <p style="font-size:0.95rem;color:#2d3748;">This allows you to capture a portion of the labor cost savings you generate for the client, which is significantly higher than the software budget.</p>
  </div>

  <div class="opp-section">
    <div class="opp-title">
      <div class="opp-icon" style="background:linear-gradient(135deg,#1B6CA8,#02203E);"><i class="fas fa-user-shield" style="color:white;font-size:0.85rem;"></i></div>
      The "Supervisor" Seat
    </div>
    <p style="font-size:0.97rem;color:#2d3748;">While the number of "doer" seats may decrease, the value of the "supervisor" seat increases. The human role shifts from operator to manager of agents. Your software becomes the "Command Center" where one human manages ten AI agents. You can charge a premium for this high-leverage interface.</p>
  </div>

  <!-- ── Final Thoughts ── -->
  <h2 id="final-thoughts" class="section-heading">Final Thoughts</h2>

  <p>The SaaS-pocalypse is not a prediction of doom, but an evolution accelerating into revolution. The software industry is shedding its skin. The age of selling tools and expecting humans to supply all the thinking is fading. We are entering an era where software is no longer a basket of information — it is the action itself.</p>

  <p>As a B2B founder, you have a choice. You can cling to the seat-based model and watch as your customers churn to automated competitors. Or, you can embrace AIaaS, turning your software into a workforce of intelligent agents that deliver undeniable, high-margin value.</p>

  <p><strong>The technology is ready. The market is waiting. The only question remaining is whether you are willing to disrupt yourself before someone else does.</strong></p>

  <!-- CLOSING QUOTE -->
  <div class="closing-quote">
    <blockquote>
      "We can only see a short distance ahead, but we can see plenty there that needs to be done."
      <cite>— Alan Turing</cite>
    </blockquote>
  </div>

</article>

</div><!-- /article-layout -->

<!-- Sources -->
<div style="max-width:1200px;margin:0 auto;padding:0 24px 2rem;">
  <div style="max-width:720px;margin-left:calc(240px + 2.5rem);">
    <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
      <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
    </h4>
    <ol style="font-size:0.84rem;color:#4a5568;line-height:2.1;padding-left:1.25rem;">
      <li>McKinsey &amp; Company (2025). <a href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/seizing-the-agentic-ai-advantage" class="citation" target="_blank" rel="noopener">Seizing the Agentic AI Advantage.</a> <em>QuantumBlack Insights</em></li>
      <li>Bessemer Venture Partners (2025). <a href="https://www.bvp.com/atlas/the-cloud-100-benchmarks-report" class="citation" target="_blank" rel="noopener">The Cloud 100 Benchmarks Report 2025.</a> <em>BVP Atlas</em>; see also <a href="https://www.bvp.com/atlas/the-state-of-ai-2025" class="citation" target="_blank" rel="noopener">State of AI 2025</a>. <em>(Note: BVP has consolidated cloud and AI reporting; the Cloud 100 Benchmarks Report 2025 is the primary cloud-era reference.)</em></li>
      <li>Andreessen Horowitz (2025). <a href="https://a16z.com/ai-canon/" class="citation" target="_blank" rel="noopener">The AI Canon: Foundational Readings on AI and Software.</a></li>
      <li>Gartner (2025). <a href="https://www.gartner.com/en/newsroom/press-releases/2025-10-06-gartner-identifies-the-top-10-strategic-technology-trends-for-2026" class="citation" target="_blank" rel="noopener">Top 10 Strategic Technology Trends for 2026 (incl. AI-Augmented Development).</a> <em>Gartner Newsroom, Oct 6 2025</em></li>
      <li>ICONIQ Capital (2025). <a href="https://www.iconiqcapital.com/growth/reports/2025-state-of-software" class="citation" target="_blank" rel="noopener">State of Software 2025: Rethinking the Playbook — AI-Native Scaling Efficiency Benchmarks.</a></li>
      <li>Sequoia Capital (2025). <a href="https://sequoiacap.com/article/ai-50-2025/" class="citation" target="_blank" rel="noopener">AI 50: AI Agents Move Beyond Chat — Enterprise Workflows and the Rise of Reasoning Models.</a></li>
      <li>Kleppmann, M. (2017). <a href="https://dataintensive.net/" class="citation" target="_blank" rel="noopener"><em>Designing Data-Intensive Applications.</em></a> O'Reilly Media.</li>
    </ol>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     SHARE BAR
═══════════════════════════════════════════ -->

<!-- SHARE BAR -->
<div class="container mx-auto px-4 max-w-6xl pb-8 no-print">
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:2.5rem;">
    <div></div>
    <div>
    <div style="background:#f0f6fb;border:1.5px solid #dce8f5;border-radius:14px;padding:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
    <div>
      <div style="font-family:'Inter',sans-serif;font-size:1rem;font-weight:700;color:#02203E;margin-bottom:4px;">Found this useful?</div>
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with SaaS founders and investors thinking about the AI transition.</div>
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
      <a href="/thesis/AI-Native-B2B-Application-Development" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#d97706';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">← Previous</span>
          <span style="font-size:0.68rem;font-weight:700;color:#d97706;background:rgba(245,158,11,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Architecture</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:left;">AI-Native B2B Application Development</div>
      </a>
      <a href="/thesis/OpenClaw-Security-Risk-and-the-SaaS-Reckoning" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#dc2626';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#dc2626;background:rgba(220,38,38,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">Security</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">OpenClaw: Security Risk and the SaaS Reckoning</div>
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
