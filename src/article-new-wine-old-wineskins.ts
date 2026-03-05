import { Hono } from 'hono'
export const articleCreativeDestructionApp = new Hono()

const PRINT_CSS = `
<style id="print-css">
@media print {
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  nav, .toc, footer, .th-footer,
  #li-hero-btn, #li-share-btn, .pdf-btn,
  .pdf-hero-btn, .no-print,
  [style*="position:sticky"], [style*="position: sticky"] { display: none !important; }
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
    font-size: 10.5pt; line-height: 1.8;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .article-branded-header { background: #02203E !important; color: #fff !important; padding: 28pt 0 22pt !important; }
  .article-branded-header * { color: #fff !important; }
  .article-branded-header .container, .article-branded-header .max-w-6xl { padding-left: 20pt !important; padding-right: 20pt !important; }
  body::after {
    content: "Thor ThunderScan Thesis  ·  thunderscan.ai";
    position: fixed; bottom: 10mm; left: 16mm; right: 16mm;
    text-align: center; font-size: 7.5pt; color: #94a3b8;
    border-top: 0.5pt solid #dde5f0; padding-top: 4pt;
    font-family: 'Inter', Arial, sans-serif;
  }
  .container, .max-w-6xl, .max-w-5xl { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }
  .art-layout { display: block !important; }
  .lg\:col-span-1 { display: none !important; }
  .art-body-col { width: 100% !important; display: block !important; }
  h1 { font-size: 20pt !important; color: #02203E !important; margin-bottom: 10pt !important; page-break-after: avoid; }
  h2 { font-size: 15pt !important; color: #02203E !important; margin: 18pt 0 8pt !important; page-break-after: avoid; border-bottom: 1pt solid #dde5f0; padding-bottom: 4pt; }
  h3 { font-size: 12pt !important; color: #1B6CA8 !important; margin: 14pt 0 6pt !important; page-break-after: avoid; }
  p  { font-size: 10pt !important; margin-bottom: 8pt !important; orphans: 3; widows: 3; }
  ul, ol { margin: 6pt 0 8pt 16pt !important; }
  li { font-size: 10pt !important; margin-bottom: 3pt !important; }
  .highlight-box, .key-point, .subsection { background: #f4f8fd !important; border-left: 3pt solid #1B6CA8 !important; padding: 8pt 10pt !important; margin: 10pt 0 !important; page-break-inside: avoid; }
  .cd-stat-grid, .cd-path-grid, .cd-action-grid { display: block !important; }
  .cd-stat-card, .cd-path-card, .cd-action-card { margin-bottom: 10pt !important; border: 0.5pt solid #dde5f0 !important; page-break-inside: avoid; }
  .print-watermark { display: block !important; position: fixed; top: 8mm; right: 16mm; font-size: 7pt; color: #94a3b8; font-family: 'Inter', Arial, sans-serif; }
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
    <span></span>
    <a href="/thesis" style="font-size:0.7rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;flex-shrink:0;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#94a3b8'">All Articles</a>
    <a href="/thesis/AI-Native-B2B-Application-Development" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#64748b;font-size:0.75rem;font-weight:600;font-family:'Inter',sans-serif;transition:color 0.15s;white-space:nowrap;overflow:hidden;max-width:42%;justify-content:flex-end;"
       onmouseover="this.style.color='#1B6CA8'" onmouseout="this.style.color='#64748b'">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">AI-Native B2B Application Development</span>
      <span style="font-size:0.8rem;">→</span>
    </a>
  </div>
</div>`

articleCreativeDestructionApp.get('/thesis/New-Wine-Old-Wineskins', (c) => {
  const host = c.req.header('host') || 'thunderscan.ai'
  const proto = host.startsWith('localhost') ? 'http' : 'https'
  const baseUrl = `${proto}://${host}`
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Wine Meets Old Wineskins: Creative Destruction, Nobel-Winning Economic Theory, and the AI Transformation of SaaS — Thor ThunderScan Thesis</title>
  <meta name="description" content="Deep Research Synthesis: How the Nobel Prize-winning Aghion-Howitt model predicts SaaS creative destruction, with real-world case studies from Intercom, Salesforce Agentforce, and Vertical SaaS evolution."/>
  <meta property="og:title" content="New Wine Meets Old Wineskins: Creative Destruction, Nobel-Winning Economic Theory, and the AI Transformation of SaaS"/>
  <meta property="og:description" content="Lessons from the 2025 Nobel Prize Winners & Real-World Case Studies. How AI is compressing innovation cycles from years to quarters, and what SaaS founders must do now."/>
  <meta property="og:type" content="article"/>
  <meta property="og:image" content="${baseUrl}/static/og-new-wine-old-wineskins.jpg"/>
  <meta property="og:image:width" content="1365"/>
  <meta property="og:image:height" content="768"/>
  <meta property="og:url" content="${baseUrl}/thesis/New-Wine-Old-Wineskins"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:image" content="${baseUrl}/static/og-new-wine-old-wineskins.jpg"/>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet"/>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; scroll-padding-top: 84px; }
    body { font-family: 'Inter', sans-serif; background: #f8f9fb; color: #1a202c; line-height: 1.8; }
    .citation { color: #1B6CA8; text-decoration: none; font-weight: 600; }
    .citation:hover { text-decoration: underline; }

    /* ── HERO ── */
    .article-branded-header {
      background: linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%);
      color: white; padding: 2.8rem 0 2.4rem; position: relative; overflow: hidden;
    }
    .article-branded-header::before {
      content: '';
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 55% 60% at 90% 10%, rgba(99,102,241,0.18) 0%, transparent 65%),
        radial-gradient(ellipse 40% 50% at 5% 90%, rgba(27,108,168,0.15) 0%, transparent 60%);
      pointer-events: none;
    }
    .hero-grid {
      display: grid; grid-template-columns: 1fr auto;
      gap: 2.4rem; align-items: center; text-align: left;
      position: relative; z-index: 1;
    }
    .hero-stat-panel {
      display: flex; flex-direction: column; gap: 0;
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 14px; overflow: hidden; min-width: 210px; flex-shrink: 0;
    }
    .hero-stat { padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .hero-stat:last-child { border-bottom: none; }
    @media (max-width: 680px) {
      .hero-grid { grid-template-columns: 1fr; gap: 1.6rem; }
      .hero-stat-panel { min-width: unset; }
    }

    /* ── TOC ── */
    .lg\\:col-span-3 p, .prose p { font-size: 1.1rem; line-height: 1.85; }
    .toc { background: #f7fafc; padding: 2rem; border-radius: 0.75rem; position: sticky; top: 5rem; border: 1px solid #e2e8f0; }
    .toc a { color: #4a5568; text-decoration: none; display: block; padding: 0.45rem 0.25rem 0.45rem 0.5rem; border-bottom: 1px solid #e2e8f0; font-size: 1.1rem; font-family: 'Inter', sans-serif; transition: color 0.18s, border-left 0.18s, padding-left 0.18s, background 0.18s; border-left: 3px solid transparent; border-radius: 0 4px 4px 0; }
    .toc a:hover { color: #1B6CA8; padding-left: 10px; background: #edf4fb; border-left-color: #1B6CA8; }
    .toc a:last-child { border-bottom: none; }
    .toc a.toc-active { color: #1B6CA8; font-weight: 700; border-left: 3px solid #1B6CA8; padding-left: 10px; background: #edf4fb; }
    .toc a.toc-sub { font-size: 1rem; color: #718096; padding-left: 1.25rem; }
    .toc a.toc-sub:hover { color: #1B6CA8; padding-left: 1.5rem; }
    .toc a.toc-sub.toc-active { color: #1B6CA8; font-weight: 600; padding-left: 1.5rem; }
    .toc-divider { border: none; border-top: 1px solid #e8f0f8; margin: 6px 0; }

    /* ── ARTICLE BODY ── */
    .art-body-col { padding: 40px 0 0 20px; max-width: 780px; }
    @media (max-width: 900px) { .art-body-col { padding: 32px 0 0 0; max-width: 100%; } }

    /* ── TYPOGRAPHY ── */
    .art-body-col h2 {
      font-family: 'Merriweather', serif; font-size: 1.55rem; font-weight: 700;
      color: #02203E; margin: 52px 0 16px;
      padding-bottom: 11px; border-bottom: 2px solid #dce8f5;
      scroll-margin-top: 88px;
    }
    .art-body-col h2:first-of-type { margin-top: 0; }
    .art-body-col h3 {
      font-family: 'Merriweather', serif; font-size: 1.15rem; font-weight: 700;
      color: #1B6CA8; margin: 40px 0 14px; scroll-margin-top: 88px;
    }
    .art-body-col h4 {
      font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: 700;
      color: #02203E; margin: 22px 0 8px; text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .art-body-col p {
      font-family: 'Merriweather', serif; font-size: 1.0rem; line-height: 2.0;
      color: #2d3748; margin-bottom: 24px;
    }
    .art-body-col p strong { color: #02203E; }
    .art-body-col p.lead {
      font-size: 1.12rem; color: #1a202c;
      border-left: 4px solid #f59e0b; padding-left: 18px; margin-bottom: 28px;
    }
    .art-body-col ul, .art-body-col ol {
      font-family: 'Merriweather', serif; font-size: 0.97rem;
      color: #2d3748; padding-left: 22px; margin-bottom: 24px; line-height: 2.0;
    }
    .art-body-col li { margin-bottom: 10px; }

    /* ── PULL QUOTE ── */
    .pull-quote {
      background: #02203E; border-radius: 14px;
      padding: 28px 32px; margin: 36px 0; text-align: center;
    }
    .pull-quote p {
      font-size: 1.18rem !important; font-style: italic;
      color: #fff !important; margin: 0 !important; line-height: 1.6 !important;
    }
    .pull-quote .pq-attr {
      display: block; margin-top: 12px;
      font-family: 'Inter', sans-serif; font-size: 0.78rem;
      color: rgba(255,255,255,0.5); font-style: normal;
      font-weight: 700; letter-spacing: 0.07em;
    }

    /* ── CALLOUT BOXES ── */
    .highlight-box {
      background: #f0f6fb; border-left: 4px solid #1B6CA8;
      border-radius: 0 10px 10px 0; padding: 20px 22px; margin: 28px 0;
    }
    .highlight-box h4 { font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 700; color: #02203E; margin-bottom: 8px; }
    .highlight-box p { font-family: 'Inter', sans-serif !important; font-size: 0.92rem !important; color: #2d3748 !important; margin-bottom: 10px !important; line-height: 1.8 !important; }
    .highlight-box ul { font-family: 'Inter', sans-serif; font-size: 0.9rem; }
    .warning-box {
      background: #fff8ed; border-left: 4px solid #f59e0b;
      border-radius: 0 10px 10px 0; padding: 20px 22px; margin: 28px 0;
    }
    .warning-box p { font-family: 'Inter', sans-serif !important; font-size: 0.92rem !important; color: #2d3748 !important; margin-bottom: 10px !important; line-height: 1.8 !important; }
    .danger-box {
      background: #fef2f2; border-left: 4px solid #ef4444;
      border-radius: 0 10px 10px 0; padding: 20px 22px; margin: 28px 0;
    }
    .danger-box p { font-family: 'Inter', sans-serif !important; font-size: 0.92rem !important; color: #2d3748 !important; margin-bottom: 10px !important; line-height: 1.8 !important; }

    /* ── NOBEL LAUREATES PANEL ── */
    .nobel-panel {
      background: linear-gradient(135deg, #02203E 0%, #0a3260 100%);
      border-radius: 16px; padding: 28px 28px 22px;
      margin: 36px 0; border: 1px solid rgba(96,165,250,0.18);
      box-shadow: 0 6px 32px rgba(2,32,62,0.18);
    }
    .nobel-panel-header {
      display: flex; align-items: center; gap: 10px;
      margin-bottom: 22px;
    }
    .nobel-medal-icon {
      width: 36px; height: 36px; border-radius: 50%;
      background: linear-gradient(135deg, #d4af37, #f5d272, #b8860b);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem; flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(212,175,55,0.4);
    }
    .nobel-panel-title {
      font-family: 'Inter', sans-serif; font-weight: 800;
      font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
      color: rgba(255,255,255,0.5); line-height: 1.3;
    }
    .nobel-panel-title strong {
      display: block; font-size: 1.05rem; letter-spacing: 0; text-transform: none;
      color: #ffffff; font-family: 'Merriweather', serif; font-weight: 700;
    }
    .nobel-laureates-grid {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    @media (max-width: 640px) { .nobel-laureates-grid { grid-template-columns: 1fr; } }
    .nobel-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px; overflow: hidden;
      display: flex; flex-direction: column;
    }
    .nobel-card-img-wrap {
      width: 100%; height: 260px; overflow: hidden; position: relative;
      background: #0a1929;
    }
    .nobel-card-img {
      width: 100%; height: 100%; object-fit: cover;
      display: block; transition: transform 0.3s ease;
    }
    .nobel-card:hover .nobel-card-img { transform: scale(1.03); }
    .nobel-card-body {
      padding: 14px 14px 16px; flex: 1;
    }
    .nobel-card-name {
      font-family: 'Merriweather', serif; font-size: 0.98rem; font-weight: 700;
      color: #ffffff; margin-bottom: 3px; line-height: 1.3;
    }
    .nobel-card-share {
      font-family: 'Inter', sans-serif; font-size: 0.72rem; font-weight: 700;
      letter-spacing: 0.06em; text-transform: uppercase;
      color: #d4af37; margin-bottom: 8px;
    }
    .nobel-card-affil {
      font-family: 'Inter', sans-serif; font-size: 0.78rem;
      color: rgba(255,255,255,0.55); line-height: 1.5; margin-bottom: 8px;
    }
    .nobel-card-motivation {
      font-family: 'Inter', sans-serif; font-size: 0.8rem;
      color: rgba(255,255,255,0.8); font-style: italic; line-height: 1.5;
      border-top: 1px solid rgba(255,255,255,0.1); padding-top: 8px;
    }
    .nobel-panel-footer {
      margin-top: 18px; padding-top: 14px;
      border-top: 1px solid rgba(255,255,255,0.15);
      font-family: 'Inter', sans-serif; font-size: 0.8rem;
      color: rgba(255,255,255,0.7); display: flex; align-items: center; gap: 6px;
      flex-wrap: wrap;
    }
    .nobel-panel-footer a {
      color: #60a5fa; text-decoration: none; font-weight: 500;
    }
    .nobel-panel-footer a:hover { color: #93c5fd; text-decoration: underline; }

    /* ── STAT CARDS ── */
    .cd-stat-grid {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 16px; margin: 28px 0;
    }
    @media (max-width: 600px) { .cd-stat-grid { grid-template-columns: 1fr 1fr; } }
    .cd-stat-card {
      background: #fff; border: 1.5px solid #e2e8f0;
      border-radius: 12px; padding: 20px 16px; text-align: center;
      box-shadow: 0 1px 6px rgba(2,32,62,0.05);
    }
    .cd-stat-val {
      font-family: 'Inter', sans-serif; font-size: 1.9rem; font-weight: 800;
      color: #1B6CA8; line-height: 1.1;
    }
    .cd-stat-label {
      font-family: 'Inter', sans-serif; font-size: 0.78rem; color: #718096;
      margin-top: 6px; line-height: 1.4;
    }

    /* ── CASE STUDY CARDS ── */
    .case-study {
      background: #fff; border: 1.5px solid #dce8f5;
      border-radius: 14px; padding: 26px 28px; margin: 32px 0;
      box-shadow: 0 2px 14px rgba(2,32,62,0.07);
      position: relative; overflow: hidden;
    }
    .case-study::before {
      content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
      background: linear-gradient(180deg, #1B6CA8, #60a5fa);
    }
    .case-study-label {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 800;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: #1B6CA8; margin-bottom: 8px;
      display: flex; align-items: center; gap: 7px;
    }
    .case-study h3 {
      font-family: 'Merriweather', serif; font-size: 1.12rem; font-weight: 700;
      color: #02203E; margin: 0 0 14px !important;
      scroll-margin-top: 88px;
    }
    .case-study p {
      font-family: 'Inter', sans-serif !important; font-size: 0.93rem !important;
      color: #2d3748 !important; margin-bottom: 14px !important; line-height: 1.8 !important;
    }
    .case-study ul { font-family: 'Inter', sans-serif; font-size: 0.91rem; }
    .cs-metrics {
      display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px;
    }
    .cs-metric {
      background: #f0f6fb; border: 1px solid #dce8f5;
      border-radius: 8px; padding: 8px 14px;
      font-family: 'Inter', sans-serif; font-size: 0.82rem;
    }
    .cs-metric strong { color: #1B6CA8; font-weight: 700; }

    /* ── MATH FORMULA BOX ── */
    .formula-box {
      background: #02203E; border-radius: 14px;
      padding: 28px 32px; margin: 28px 0;
      border: 1px solid rgba(96,165,250,0.2);
      box-shadow: 0 4px 24px rgba(0,0,0,0.25);
    }
    .formula-box .formula-title {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 800;
      letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.4);
      margin-bottom: 20px; display: flex; align-items: center; gap: 8px;
    }
    .formula-box .formula-title::after {
      content: ''; flex: 1; height: 1px; background: rgba(96,165,250,0.2);
    }
    .formula-equations {
      display: flex; flex-direction: column; gap: 0;
      background: rgba(0,0,0,0.25); border-radius: 10px;
      padding: 20px 24px; margin-bottom: 20px;
      border: 1px solid rgba(96,165,250,0.15);
    }
    .formula-row {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06);
      flex-wrap: wrap;
    }
    .formula-row:last-child { border-bottom: none; padding-bottom: 0; }
    .formula-row:first-child { padding-top: 0; }
    .formula-lhs {
      font-family: 'Georgia', serif; font-size: 1.1rem; font-style: italic;
      color: #93c5fd; font-weight: 400; min-width: 120px; white-space: nowrap;
    }
    .formula-eq {
      font-family: 'Georgia', serif; font-size: 1.1rem;
      color: rgba(255,255,255,0.4); font-weight: 400; padding: 0 4px;
    }
    .formula-rhs {
      font-family: 'Georgia', serif; font-size: 1.15rem; font-style: italic;
      color: #60a5fa; font-weight: 700;
    }
    .formula-rhs .var-greek { color: #fbbf24; }
    .formula-rhs .var-plain { color: #a5f3fc; }
    .formula-desc {
      font-family: 'Inter', sans-serif; font-size: 0.8rem;
      color: rgba(255,255,255,0.45); margin-left: auto; font-style: normal;
      white-space: nowrap;
    }
    @media (max-width: 600px) { .formula-desc { display: none; } }
    .formula-legend {
      font-family: 'Inter', sans-serif; font-size: 0.82rem;
      color: rgba(255,255,255,0.62); line-height: 1.8;
      list-style: none; padding: 0; margin: 0;
      display: grid; grid-template-columns: 1fr 1fr; gap: 2px 20px;
    }
    @media (max-width: 600px) { .formula-legend { grid-template-columns: 1fr; } }
    .formula-legend li { display: flex; gap: 8px; align-items: baseline; padding: 3px 0; }
    .formula-legend li .leg-var {
      font-family: 'Georgia', serif; font-style: italic; font-size: 0.9rem;
      color: #fbbf24; flex-shrink: 0; min-width: 20px;
    }
    .formula-legend li .leg-var.blue { color: #60a5fa; }
    .formula-legend li .leg-def { color: rgba(255,255,255,0.6); }

    /* ── THREE PATHS GRID ── */
    .cd-path-grid {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 14px; margin: 28px 0;
    }
    @media (max-width: 680px) { .cd-path-grid { grid-template-columns: 1fr; } }
    .cd-path-card {
      border-radius: 12px; padding: 22px 18px;
      border: 1.5px solid transparent;
    }
    .cd-path-card.reinvent {
      background: linear-gradient(145deg, #eef6ff, #dbeafe);
      border-color: #93c5fd;
    }
    .cd-path-card.enhance {
      background: linear-gradient(145deg, #f0fdf4, #dcfce7);
      border-color: #86efac;
    }
    .cd-path-card.exit {
      background: linear-gradient(145deg, #fff8ed, #fef3c7);
      border-color: #fcd34d;
    }
    .cd-path-icon {
      font-size: 1.5rem; margin-bottom: 10px;
    }
    .cd-path-title {
      font-family: 'Inter', sans-serif; font-weight: 800; font-size: 1rem;
      color: #02203E; margin-bottom: 8px;
    }
    .cd-path-body {
      font-family: 'Inter', sans-serif; font-size: 0.86rem;
      color: #4a5568; line-height: 1.8;
    }

    /* ── ACTION GRID ── */
    .cd-action-grid {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 14px; margin: 24px 0;
    }
    @media (max-width: 600px) { .cd-action-grid { grid-template-columns: 1fr; } }
    .cd-action-card {
      background: #fff; border: 1.5px solid #e2e8f0;
      border-radius: 10px; padding: 16px 18px;
      box-shadow: 0 1px 5px rgba(2,32,62,0.04);
    }
    .cd-action-card:hover { border-color: #1B6CA8; box-shadow: 0 4px 16px rgba(27,108,168,0.1); }
    .cd-action-num {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 800;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: #1B6CA8; margin-bottom: 6px;
    }
    .cd-action-title {
      font-family: 'Inter', sans-serif; font-weight: 700; font-size: 0.92rem;
      color: #02203E; margin-bottom: 5px;
    }
    .cd-action-body {
      font-family: 'Inter', sans-serif; font-size: 0.84rem;
      color: #718096; line-height: 1.75;
    }

    /* ── COMPARISON TABLE ── */
    .cd-table-wrap { margin: 28px 0; overflow-x: auto; border-radius: 12px; box-shadow: 0 2px 14px rgba(2,32,62,0.08); }
    .cd-table { width: 100%; border-collapse: collapse; font-family: 'Inter', sans-serif; font-size: 0.88rem; }
    .cd-table thead th { padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.82rem; }
    .cd-table thead th:first-child { background: #02203E; color: #fff; width: 28%; }
    .cd-table thead th:nth-child(2) { background: #4a5568; color: #fff; }
    .cd-table thead th:nth-child(3) { background: #1B6CA8; color: #fff; }
    .cd-table tbody tr:nth-child(even) td { background: #f7fafc; }
    .cd-table tbody tr:hover td { background: #ebf4ff; }
    .cd-table td { padding: 11px 16px; border-bottom: 1px solid #e2e8f0; vertical-align: top; color: #2d3748; }
    .cd-table td:first-child { font-weight: 700; color: #02203E; background: #f0f6fb; }
    .cd-old { color: #718096; }
    .cd-new { color: #1B6CA8; font-weight: 600; }

    /* ── CLOSING QUOTE ── */
    .closing-quote {
      background: linear-gradient(135deg, #02203E 0%, #1B6CA8 100%);
      border-radius: 16px; padding: 40px 36px; margin: 48px 0 32px; text-align: center;
    }
    .closing-quote blockquote {
      font-size: 1.15rem; font-style: italic; color: rgba(255,255,255,0.95);
      line-height: 1.65; margin: 0;
    }
    .closing-quote cite {
      display: block; margin-top: 14px;
      font-family: 'Inter', sans-serif; font-size: 0.82rem;
      font-style: normal; color: rgba(255,255,255,0.55); font-weight: 600;
      letter-spacing: 0.05em;
    }

    /* ── PARABLE BLOCK ── */
    .parable-block {
      border-left: 4px solid #b45309;
      background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
      border-radius: 0 12px 12px 0;
      padding: 22px 24px 20px;
      margin: 32px 0;
      position: relative;
    }
    .parable-block::before {
      content: '\u201C';
      position: absolute; top: -8px; left: 18px;
      font-size: 4rem; color: #d97706; opacity: 0.25;
      font-family: 'Georgia', serif; line-height: 1;
      pointer-events: none;
    }
    .parable-label {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 800;
      letter-spacing: 0.12em; text-transform: uppercase;
      color: #92400e; margin-bottom: 10px;
      display: flex; align-items: center; gap: 7px;
    }
    .parable-verse {
      font-family: 'Merriweather', serif; font-size: 1.0rem;
      font-style: italic; color: #78350f;
      line-height: 1.7; margin: 0 0 12px;
    }
    .parable-ref {
      font-family: 'Inter', sans-serif; font-size: 0.75rem;
      color: #b45309; font-weight: 600;
    }
    .parable-commentary {
      font-family: 'Inter', sans-serif; font-size: 0.92rem;
      color: #44403c; line-height: 1.8;
      margin-top: 14px; padding-top: 12px;
      border-top: 1px solid rgba(180,83,9,0.18);
    }
    /* Final parable call-to-action block */
    .parable-cta {
      background: linear-gradient(135deg, #02203E 0%, #0d3b64 60%, #78350f 100%);
      border-radius: 16px; padding: 36px 32px;
      margin: 40px 0 32px; text-align: center;
      position: relative; overflow: hidden;
    }
    .parable-cta::before {
      content: '🍷';
      position: absolute; right: 24px; top: 20px;
      font-size: 3.5rem; opacity: 0.04;
      pointer-events: none;
    }
    .parable-cta-label {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 800;
      letter-spacing: 0.14em; text-transform: uppercase;
      color: #fbbf24; margin-bottom: 14px;
    }
    .parable-cta blockquote {
      font-family: 'Merriweather', serif; font-size: 1.1rem;
      font-style: italic; color: rgba(255,255,255,0.95);
      line-height: 1.65; margin: 0 0 16px;
    }
    .parable-cta cite {
      display: block; font-family: 'Inter', sans-serif; font-size: 0.78rem;
      font-style: normal; color: rgba(255,255,255,0.75);
      font-weight: 600; letter-spacing: 0.05em;
    }
    .parable-cta p strong {
      color: #ffffff;
      font-weight: 700;
    }
    .parable-cta p em {
      color: rgba(255,255,255,0.92);
    }

    /* ── SOURCES ── */
    .sources-list { list-style: decimal; padding-left: 1.25rem; margin: 0; }
    .sources-list li {
      font-family: 'Inter', sans-serif; font-size: 0.84rem; color: #4a5568;
      line-height: 2.1; padding: 0;
    }
    .sources-list a { color: #1B6CA8; font-weight: 500; }

    /* ── FOOTNOTE REFS ── */
    sup.ref {
      font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 700;
      color: #1B6CA8; margin-left: 2px; vertical-align: super;
    }
  </style>
  ${PRINT_CSS}
</head>
<body>
${ARTICLE_NAV}

<!-- ══════════════════════════════════
     HERO HEADER
══════════════════════════════════ -->
<div class="article-branded-header">
  <div style="max-width:1200px;margin:0 auto;padding:0 32px;">
    <div class="hero-grid">

      <!-- LEFT: title + meta -->
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
          <span style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.11);border:1px solid rgba(255,255,255,0.22);border-radius:20px;padding:4px 14px;">
            <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.7rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.07em;color:rgba(255,255,255,0.9);">THOR THUNDERSCAN · THESIS</span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(239,68,68,0.18);border:1px solid rgba(239,68,68,0.35);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-fire" style="color:#fca5a5;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#fca5a5;">Creative Destruction</span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(99,102,241,0.18);border:1px solid rgba(99,102,241,0.35);border-radius:20px;padding:4px 13px;">
            <i class="fas fa-flask" style="color:#a5b4fc;font-size:0.68rem;"></i>
            <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.05em;color:#a5b4fc;">16 Sources · Nobel Prize Research</span>
          </span>
        </div>

        <h1 style="font-family:'Merriweather',serif;font-size:clamp(1.5rem,3.2vw,2.35rem);font-weight:700;margin-bottom:0.5rem;line-height:1.2;color:#fff;">New Wine Meets Old Wineskins</h1>
        <p style="font-family:'Merriweather',serif;font-size:clamp(0.95rem,1.8vw,1.15rem);font-weight:400;font-style:italic;margin-bottom:0.9rem;line-height:1.4;color:rgba(255,255,255,0.82);">Creative Destruction, Nobel-Winning Economic Theory, and the AI Transformation of SaaS</p>

        <p style="font-size:1.08rem;opacity:0.85;margin-bottom:1.1rem;line-height:1.55;max-width:580px;font-family:'Inter',sans-serif;">Lessons from the 2025 Nobel Prize Winners &amp; Real-World Case Studies — How AI is Compressing Innovation Cycles from Years to Quarters</p>

        <div style="display:flex;align-items:center;gap:6px;font-size:0.92rem;color:rgba(255,255,255,0.75);font-family:'Inter',sans-serif;">
          <i class="fas fa-user" style="font-size:0.8rem;"></i>
          <span style="font-weight:600;">Isaac Shi, Co-Founder &amp; GP of <a href="https://www.goldensection.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,0.4);">Golden Section VC</a></span>
        </div>
      </div>

      <!-- RIGHT: date + actions panel -->
      <div class="hero-stat-panel">
        <div class="hero-stat" style="text-align:center;">
          <div style="font-size:0.72rem;font-weight:600;color:rgba(255,255,255,0.5);font-family:'Inter',sans-serif;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:4px;">Published</div>
          <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Inter',sans-serif;">February 22, 2026</div>
        </div>
        <div class="hero-stat" style="display:flex;flex-direction:column;gap:8px;align-items:stretch;">
          <a id="li-hero-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(255,255,255,0.13);border:1px solid rgba(255,255,255,0.28);color:white;font-weight:600;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;transition:background 0.2s;font-family:'Inter',sans-serif;"
             onmouseover="this.style.background='rgba(255,255,255,0.22)'" onmouseout="this.style.background='rgba(255,255,255,0.13)'">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            Share on LinkedIn
          </a>
          <script>document.getElementById('li-hero-btn').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href);</script>
          <a id="x-hero-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:#000;border:1px solid rgba(255,255,255,0.28);color:white;font-weight:700;font-size:0.8rem;padding:9px 14px;border-radius:8px;text-decoration:none;font-family:'Inter',sans-serif;width:100%;"
             onmouseover="this.style.background='#333'" onmouseout="this.style.background='#000'">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            Share on X
          </a>
          <script>document.getElementById('x-hero-btn').href='https://x.com/intent/tweet?url='+encodeURIComponent(window.location.href)+'&text='+encodeURIComponent(document.title);</script>
          <button class="pdf-hero-btn" onclick="window.print()"
             style="display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.28);color:white;font-weight:600;font-size:0.8rem;padding:9px 14px;border-radius:8px;cursor:pointer;font-family:'Inter',sans-serif;width:100%;"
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

<!-- ══════════════════════════════════
     MAIN CONTENT: TOC + BODY
══════════════════════════════════ -->
<div style="background:#f8f9fb;">
<div class="container mx-auto px-4 max-w-6xl">
<div class="grid grid-cols-1 lg:grid-cols-4 gap-8">

  <!-- LEFT: sticky TOC -->
  <div class="lg:col-span-1">
    <div class="toc">
      <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;color:#02203E;"><i class="fas fa-list mr-2" style="color:#1B6CA8;"></i>Contents</h3>
      <a href="#executive-summary">Executive Summary</a>
      <hr class="toc-divider"/>
      <a href="#part1">Part I: The Mathematics</a>
      <a href="#aghion-howitt" class="toc-sub">Aghion-Howitt Model</a>
      <a href="#discount-rate" class="toc-sub">The λz Discount Rate</a>
      <hr class="toc-divider"/>
      <a href="#part2">Part II: Case Studies</a>
      <a href="#intercom" class="toc-sub">Intercom's Transformation</a>
      <a href="#salesforce" class="toc-sub">Salesforce Agentforce</a>
      <a href="#vertical-saas" class="toc-sub">Vertical SaaS Evolution</a>
      <hr class="toc-divider"/>
      <a href="#part3">Part III: Market Reaction</a>
      <a href="#saas-pocalypse" class="toc-sub">SaaS-Pocalypse Numbers</a>
      <a href="#cd-timeline" class="toc-sub">Destruction Timeline</a>
      <hr class="toc-divider"/>
      <a href="#part4">Part IV: Strategic Framework</a>
      <a href="#three-paths" class="toc-sub">Three Paths</a>
      <a href="#vertical-playbook" class="toc-sub">Vertical Playbook</a>
      <a href="#horizontal-playbook" class="toc-sub">Horizontal Playbook</a>
      <a href="#late-stage" class="toc-sub">Late-Stage Playbook</a>
      <hr class="toc-divider"/>
      <a href="#part5">Part V: VC Reality</a>
      <hr class="toc-divider"/>
      <a href="#part6">Part VI: Action Plan</a>
      <a href="#next6" class="toc-sub">Next 6 Months</a>
      <a href="#next24" class="toc-sub">6–24 Month Vision</a>
      <hr class="toc-divider"/>
      <a href="#conclusion">Final Thoughts</a>
    </div>
  </div>

  <!-- RIGHT: article body -->
  <div class="lg:col-span-3">
  <div class="art-body-col">

    <!-- ── EXECUTIVE SUMMARY ── -->
    <h2 id="executive-summary">Executive Summary</h2>

    <p class="lead">The 2025 Nobel Prize in Economic Sciences provides SaaS founders with both a warning and a roadmap. The mathematical models of Aghion and Howitt — demonstrating that innovation raises quality from <em>A</em> to <em>γA</em> (where <em>γ &gt; 1</em>) and that incumbent value is discounted by displacement risk <em>λz</em> — are now unfolding in real time through dramatic case studies.</p>

    <p class="lead"><strong>Creative destruction</strong> is no longer a theoretical abstraction; it is the defining and accelerating force of software capitalism. Ancient wisdom and Nobel Prize–winning economic theory converge on the same conclusion: <strong>when AI is the new wine, it cannot be contained within the old wineskins of legacy SaaS thinking</strong>.</p>

    <!-- ── CONCLUSION IMAGE ── -->
    <div style="margin:28px 0 32px;position:relative;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(2,32,62,0.35);">
      <img
        src="/static/wineskin-conclusion.jpg"
        alt="Old wineskin cracked open beside a glowing modern vessel — the metaphor of creative destruction in software"
        style="width:100%;display:block;border-radius:18px;"
        loading="lazy"
      />
      <!-- Top-left label -->
      <div style="
        position:absolute;top:22px;left:24px;
        background:rgba(2,32,62,0.72);
        backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
        border:1px solid rgba(255,255,255,0.18);
        border-radius:10px;
        padding:10px 18px;
        max-width:calc(100% - 48px);
      ">
        <span style="
          font-family:'Inter',sans-serif;
          font-size:0.92rem;font-weight:700;
          color:#ffffff;
          letter-spacing:0.01em;
          line-height:1.3;
        ">AI and SaaS: When New Wine Meets Old Wineskins</span>
      </div>
      <div style="
        position:absolute;bottom:0;left:0;right:0;
        background:linear-gradient(to top, rgba(2,32,62,0.88) 0%, rgba(2,32,62,0.45) 55%, transparent 100%);
        padding:32px 28px 22px;
        border-radius:0 0 18px 18px;
      ">
        <p style="
          font-family:'Merriweather',serif;
          font-size:1.05rem;font-style:italic;
          color:rgba(255,255,255,0.95);
          line-height:1.6;margin:0 0 6px;
        ">
          "Neither do people pour new wine into old wineskins. If they do, the skins will burst."
        </p>
        <span style="
          font-family:'Inter',sans-serif;font-size:0.72rem;font-weight:700;
          letter-spacing:0.1em;text-transform:uppercase;
          color:rgba(251,191,36,0.9);
        ">— Book of Matthew &nbsp;·&nbsp; New Wine Meets Old Wineskins &nbsp;·&nbsp; Thor ThunderScan Thesis 2026</span>
      </div>
    </div>

    <div class="cd-stat-grid">
      <div class="cd-stat-card">
        <div class="cd-stat-val">$300B</div>
        <div class="cd-stat-label">SaaS market cap evaporated — Feb 2026 alone</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">35x → 20x</div>
        <div class="cd-stat-label">Forward P/E collapse — back to pre-cloud levels</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">52.7%</div>
        <div class="cd-stat-label">Of all global VC deal value went to AI companies in 2025 (full year)</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">3–10x</div>
        <div class="cd-stat-label">AI-native efficiency gains (γ value) vs. 10–20% incremental SaaS gains</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">95%</div>
        <div class="cd-stat-label">Of enterprise GenAI pilots deliver zero financial return (MIT, Aug 2025)</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">72%</div>
        <div class="cd-stat-label">Of SaaS transactions in 2025 AI-referenced (12x since 2018)</div>
      </div>
    </div>


    <!-- ── PART I ── -->
    <h2 id="part1">Part I: The Mathematics of Creative Destruction in Software</h2>

    <h3 id="aghion-howitt">The Aghion-Howitt Model Applied to SaaS</h3>

    <p>The 2025 Nobel Prize winners' work provides a precise mathematical framework for understanding what is happening in software markets right now. Unlike previous economic frameworks that modeled innovation as gradual, the Aghion-Howitt model captures the <strong>step-function nature of quality displacement</strong> — exactly what we are witnessing with AI-native entrants.</p>

    <!-- ── NOBEL LAUREATES PANEL ── -->
    <div class="nobel-panel">
      <div class="nobel-panel-header">
        <div class="nobel-medal-icon">🏅</div>
        <div class="nobel-panel-title">
          Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel
          <strong>2025 Nobel Prize in Economic Sciences</strong>
        </div>
      </div>
      <div class="nobel-laureates-grid">

        <!-- Joel Mokyr -->
        <div class="nobel-card">
          <div class="nobel-card-img-wrap">
            <img class="nobel-card-img"
                 src="https://www.nobelprize.org/images/186051-portrait-medium.jpg"
                 alt="Joel Mokyr — 2025 Nobel Prize in Economic Sciences"
                 style="object-position: center 5%; transform-origin: center 18%;"
                 loading="lazy" />
          </div>
          <div class="nobel-card-body">
            <div class="nobel-card-name">Joel Mokyr</div>
            <div class="nobel-card-share">½ Prize Share</div>
            <div class="nobel-card-affil">Northwestern University, Evanston, IL, USA</div>
            <div class="nobel-card-motivation">"for having identified the prerequisites for sustained growth through technological progress"</div>
          </div>
        </div>

        <!-- Philippe Aghion -->
        <div class="nobel-card">
          <div class="nobel-card-img-wrap">
            <img class="nobel-card-img"
                 src="https://www.nobelprize.org/images/186050-portrait-medium.jpg"
                 alt="Philippe Aghion — 2025 Nobel Prize in Economic Sciences"
                 style="object-position: center 5%; transform-origin: center 18%;"
                 loading="lazy" />
          </div>
          <div class="nobel-card-body">
            <div class="nobel-card-name">Philippe Aghion</div>
            <div class="nobel-card-share">¼ Prize Share</div>
            <div class="nobel-card-affil">Collège de France · INSEAD · London School of Economics</div>
            <div class="nobel-card-motivation">"for the theory of sustained growth through creative destruction"</div>
          </div>
        </div>

        <!-- Peter Howitt -->
        <div class="nobel-card">
          <div class="nobel-card-img-wrap">
            <img class="nobel-card-img"
                 src="https://www.nobelprize.org/images/186049-portrait-medium.jpg"
                 alt="Peter Howitt — 2025 Nobel Prize in Economic Sciences"
                 style="object-position: center 5%; transform-origin: center 18%;"
                 loading="lazy" />
          </div>
          <div class="nobel-card-body">
            <div class="nobel-card-name">Peter Howitt</div>
            <div class="nobel-card-share">¼ Prize Share</div>
            <div class="nobel-card-affil">Brown University, Providence, RI, USA</div>
            <div class="nobel-card-motivation">"for the theory of sustained growth through creative destruction"</div>
          </div>
        </div>

      </div>
      <div class="nobel-panel-footer">
        <span>📎</span>
        <a href="https://www.nobelprize.org/prizes/economic-sciences/2025/summary/" target="_blank" rel="noopener">nobelprize.org/prizes/economic-sciences/2025</a>
        <span>· Awarded October 2025 · Ceremony December 10 2025, Stockholm</span>
      </div>
    </div>

    <div class="formula-box">
      <div class="formula-title">The Innovation Ladder — Aghion-Howitt Quality Model</div>
      <div class="formula-equations">
        <div class="formula-row">
          <span class="formula-lhs"><i>V</i><sub style="font-size:0.7em;color:#93c5fd;">new</sub></span>
          <span class="formula-eq">=</span>
          <span class="formula-rhs"><span class="var-greek">γ</span><i>A</i></span>
          <span class="formula-desc">AI-native entrant quality</span>
        </div>
        <div class="formula-row">
          <span class="formula-lhs"><i>V</i><sub style="font-size:0.7em;color:#93c5fd;">incumbent</sub></span>
          <span class="formula-eq">=</span>
          <span class="formula-rhs"><i>A</i> · (1 − <span class="var-greek">λ</span><span class="var-plain">z</span>)</span>
          <span class="formula-desc">Incumbent value after discount</span>
        </div>
      </div>
      <ul class="formula-legend">
        <li><span class="leg-var"><i>A</i></span><span class="leg-def">current quality baseline of the incumbent SaaS</span></li>
        <li><span class="leg-var">γ</span><span class="leg-def">quality multiplier of the AI-native entrant (γ &gt; 1; empirically 3–10×)</span></li>
        <li><span class="leg-var">λ</span><span class="leg-def">arrival rate of AI-native competitors in your market</span></li>
        <li><span class="leg-var blue"><i>z</i></span><span class="leg-def">research intensity / quality advantage the entrant brings</span></li>
        <li><span class="leg-var blue">λ<i>z</i></span><span class="leg-def">composite displacement risk priced into incumbent valuations</span></li>
      </ul>
    </div>

    <p><strong>The Innovation Ladder</strong>: When an AI-native product enters with quality <em>γA</em>, it does not merely improve on the incumbent — it makes the incumbent's entire value proposition obsolete at that rung of the ladder. In software, γ values of 3–10x are already in production: order-of-magnitude improvements in task throughput, accuracy, and cost per outcome.</p>

    <div class="highlight-box">
      <h4><i class="fas fa-lightbulb" style="color:#f59e0b;margin-right:6px;"></i> What This Means for SaaS Valuations</h4>
      <p>The collapse from 35x to 20x forward P/E ratios across the SaaS index is not sentiment-driven panic. It is the market mathematically pricing in the <em>λz</em> risk. Every SaaS company's valuation now carries an invisible discount: the probability that an AI-native entrant will climb the quality ladder faster than the incumbent can defend it.</p>
      <p>AI-native companies, free of this discount, trade at <strong>6.3–6.9x EV/Revenue</strong> vs. <strong>4.8x</strong> for the broader SaaS index — a 30–44% premium that directly reflects the market's view of who carries the λz burden.</p>
    </div>

    <h3 id="discount-rate">Knowledge Spillovers and the Asymmetric Advantage</h3>

    <p>The Aghion-Howitt model also captures <strong>knowledge spillovers</strong> — the mechanism by which prior innovations reduce the cost of future ones. In the AI era, these spillovers are catastrophically asymmetric:</p>

    <ul>
      <li><strong>AI-native entrants</strong> benefit immediately from foundation model research (GPT, Claude, Gemini), open-weight models, and rapidly commoditizing AI infrastructure — they stand on the shoulders of $100B+ in R&amp;D they did not fund.</li>
      <li><strong>Legacy SaaS incumbents</strong> must retrofit decades of technical debt: monolithic architectures, rigid data schemas, synchronous workflow logic, and seat-based pricing models that are structurally incompatible with agentic computing.</li>
    </ul>

    <p>This asymmetry creates a <strong>widening compounding gap</strong>. Each quarter an incumbent does not restructure around AI, the entrant climbs another rung of the quality ladder using cheaper, better tooling. The window for incumbents to act is not infinite — it is being actively consumed.</p>

    <div class="parable-block">
      <div class="parable-label">📖 The Parable · Book of Matthew</div>
      <p class="parable-verse">"Neither do people pour new wine into old wineskins. If they do, the skins will burst; the wine will run out and the wineskins will be ruined. No, they pour new wine into new wineskins, and both are preserved."</p>
      <span class="parable-ref">— Book of Matthew</span>
      <div class="parable-commentary">
        The ancient wisdom maps precisely onto the AI transition. <strong>The new wine is agentic AI</strong> — powerful, expansive, fermenting fast, and still evolving. <strong>The old wineskins are legacy SaaS architectures</strong>: monolithic codebases, synchronous workflow engines, per-seat pricing containers, and rigid data schemas built for a world of human-paced work. When companies try to pour AI capabilities into these old structures — bolting LLM APIs onto CRUD workflows, wrapping chatbots around ticket queues, relabeling dashboards as "AI-powered" — the wineskins burst. The technical debt cracks. The pricing model tears. The architecture leaks. The 95% enterprise GenAI pilot failure rate is not a technology problem. It is a wineskin problem.
      </div>
    </div>

    <div class="cd-table-wrap">
      <table class="cd-table">
        <thead>
          <tr>
            <th>Dimension</th>
            <th class="cd-old">Legacy SaaS Incumbent</th>
            <th class="cd-new">AI-Native Entrant</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Quality ladder position</td><td class="cd-old">Stuck at A (retrofitting)</td><td class="cd-new">Launching at γA (3–10x)</td></tr>
          <tr><td>λz discount on valuation</td><td class="cd-old">High — priced in by market</td><td class="cd-new">Near zero — seen as disruptor</td></tr>
          <tr><td>Knowledge spillover access</td><td class="cd-old">Delayed by tech debt</td><td class="cd-new">Immediate via foundation models</td></tr>
          <tr><td>Pricing model</td><td class="cd-old">Per-seat (access-based)</td><td class="cd-new">Per-outcome (work-based)</td></tr>
          <tr><td>EV/Revenue multiple</td><td class="cd-old">~4.8x</td><td class="cd-new">6.3–6.9x</td></tr>
          <tr><td>Forward P/E</td><td class="cd-old">~20x (collapsed from 35x)</td><td class="cd-new">Expanding</td></tr>
        </tbody>
      </table>
    </div>

    <!-- ── PART II ── -->
    <h2 id="part2">Part II: Critical Case Studies</h2>

    <div class="case-study" id="intercom">
      <div class="case-study-label"><i class="fas fa-chart-line"></i> Case Study 1 · Turnaround</div>
      <h3>Intercom's "Nothing to Lose" Transformation</h3>
      <p><strong>The Situation:</strong> Five straight quarters of $0 net new ARR. Approaching negative growth. By every conventional metric, a plateauing SaaS business entering terminal decline — the textbook case of an incumbent caught mid-ladder while a new quality rung was being built beneath them.</p>
      <p><strong>The Pivot:</strong> Six weeks after GPT-3.5 launched, Intercom shipped a working prototype of <em>Fin</em> — an AI-native customer support agent.</p>
      <ul>
        <li>Grew from <strong>$1M → $12M ARR</strong> in 12 months on Fin alone</li>
        <li>Now at mid-8 figures ARR with &gt;300% growth</li>
        <li>On track to cross $100M ARR</li>
        <li>Pricing evolved from "most hated in SaaS" to an industry model — per-seat abandoned for outcome-based</li>
      </ul>
      <div class="cs-metrics">
        <div class="cs-metric"><strong>6 weeks</strong> to working prototype</div>
        <div class="cs-metric"><strong>~40%</strong> workforce turned over during transformation</div>
        <div class="cs-metric"><strong>12x</strong> ARR growth in 12 months</div>
      </div>
    </div>

    <div class="highlight-box">
      <h4><i class="fas fa-key" style="color:#1B6CA8;margin-right:6px;"></i> The "Nothing to Lose" Principle</h4>
      <p>Intercom's most counterintuitive insight: <strong>companies in distress often have more freedom to transform than those with comfortable margins.</strong> Comfortable incumbents protect existing revenue streams. Distressed companies have existential permission to break things. The Aghion-Howitt model would predict this — when the incumbent's value is already deeply discounted by λz, the cost of radical transformation approaches the cost of doing nothing.</p>
    </div>

    <div class="case-study" id="salesforce">
      <div class="case-study-label"><i class="fas fa-building"></i> Case Study 2 · Enterprise Reality Check</div>
      <h3>Salesforce Agentforce: The Predictability Problem</h3>
      <p><strong>The Situation:</strong> Even the dominant CRM — with $38B+ in revenue (FY2025), world-class engineering, and deep enterprise relationships — discovered that autonomous AI agents behave inconsistently in production. The same query returns different answers across sessions, undermining the reliability guarantee that enterprise CIOs require.</p>
      <p><strong>The Solution — Agent Script:</strong> Salesforce was forced to build a rule-based scripting layer forcing companies to define step-by-step logic so AI behaves predictably. This is not a failure — it is the emergence of a new architectural pattern: <strong>AI as a system you operate, not a black box you license.</strong></p>
      <ul>
        <li><strong>~$540M Agentforce-only ARR</strong> (330% YoY); combined Agentforce + Data 360 reached $1.4B ARR by Q3 FY26 (Dec 2025)</li>
        <li><strong>18,500 total deals; 9,500 paid deals</strong>, up 50% quarter-over-quarter</li>
        <li>But: increased architectural complexity for CIOs, new category of AI ops responsibility</li>
      </ul>
      <div class="cs-metrics">
        <div class="cs-metric"><strong>18,500</strong> deals; 9,500 paid</div>
        <div class="cs-metric"><strong>50% QoQ</strong> paid deal growth</div>
      </div>
    </div>

    <div class="warning-box">
      <p><strong><i class="fas fa-exclamation-triangle" style="color:#f59e0b;margin-right:6px;"></i> Critical Insight for AIaaS Architects:</strong> Enterprises value predictability over pure autonomy. This has profound architecture implications: your AIaaS product must include deterministic guardrails, audit trails, and operator-level controls. The CIO will not deploy what they cannot explain to their board.</p>
    </div>

    <div class="case-study" id="vertical-saas">
      <div class="case-study-label"><i class="fas fa-layer-group"></i> Case Study 3 · Vertical Evolution</div>
      <h3>Vertical SaaS → Intelligent Operating Systems</h3>
      <p>The most structurally significant transition in B2B software is occurring in <strong>Vertical SaaS</strong>, where the product is evolving through four distinct stages — each corresponding to a rung on the Aghion-Howitt quality ladder:</p>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0;">
        <div style="background:#f0f6fb;border-radius:10px;padding:14px;text-align:center;border:1.5px solid #dce8f5;">
          <div style="font-size:1.4rem;margin-bottom:8px;">📋</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.78rem;font-weight:700;color:#02203E;margin-bottom:4px;">Stage 1</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.75rem;color:#4a5568;">Workflow Automation</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:#94a3b8;margin-top:4px;">Digitize manual processes</div>
        </div>
        <div style="background:#e8f4f0;border-radius:10px;padding:14px;text-align:center;border:1.5px solid #c6e4d8;">
          <div style="font-size:1.4rem;margin-bottom:8px;">🤝</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.78rem;font-weight:700;color:#02203E;margin-bottom:4px;">Stage 2</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.75rem;color:#4a5568;">AI Augmentation</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:#94a3b8;margin-top:4px;">AI assists humans</div>
        </div>
        <div style="background:#eef3ff;border-radius:10px;padding:14px;text-align:center;border:1.5px solid #c7d7f8;">
          <div style="font-size:1.4rem;margin-bottom:8px;">🤖</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.78rem;font-weight:700;color:#02203E;margin-bottom:4px;">Stage 3</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.75rem;color:#4a5568;">AI Agents</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:#94a3b8;margin-top:4px;">AI performs tasks</div>
        </div>
        <div style="background:linear-gradient(145deg,#fef3c7,#fde68a);border-radius:10px;padding:14px;text-align:center;border:1.5px solid #fcd34d;">
          <div style="font-size:1.4rem;margin-bottom:8px;">🏭</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.78rem;font-weight:700;color:#02203E;margin-bottom:4px;">Stage 4</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.75rem;color:#4a5568;">Intelligent OS</div>
          <div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:#94a3b8;margin-top:4px;">AI runs the business</div>
        </div>
      </div>

      <p><strong>Revenue model shift:</strong> From $50 per user/month to $10 per contract drafted, $5 per claim processed, or $100 per qualified lead generated. Revenue scales with customer success, not user count — a fundamentally different growth dynamic.</p>
      <p><strong>Healthcare as proof point:</strong> Deploying AI at 2.2x the rate of the broader economy. 22% of healthcare organizations have implemented domain-specific AI — a 7x increase from 2024 (Menlo Ventures, Oct 2025). Eight healthcare AI unicorns created. The target: the $740B administrative services market where software penetration is still only 3–5%.</p>
    </div>

    <!-- ── PART III ── -->
    <h2 id="part3">Part III: The Survival Data &amp; Market Reaction</h2>

    <h3 id="saas-pocalypse">The SaaS-Pocalypse by Numbers</h3>

    <p>The market data is unambiguous. This is not a cyclical correction — it is creative destruction pricing itself into public and private valuations simultaneously:</p>

    <div class="cd-stat-grid">
      <div class="cd-stat-card" style="border-color:#fca5a5;background:linear-gradient(145deg,#fff,#fff8f8);">
        <div class="cd-stat-val" style="color:#ef4444;">$300B</div>
        <div class="cd-stat-label">Market cap evaporated — February 2026</div>
      </div>
      <div class="cd-stat-card" style="border-color:#fca5a5;background:linear-gradient(145deg,#fff,#fff8f8);">
        <div class="cd-stat-val" style="color:#ef4444;">35x → 20x</div>
        <div class="cd-stat-label">Forward P/E ratio collapse — pre-cloud levels</div>
      </div>
      <div class="cd-stat-card" style="border-color:#86efac;background:linear-gradient(145deg,#fff,#f0fdf4);">
        <div class="cd-stat-val" style="color:#16a34a;">6.3–6.9x</div>
        <div class="cd-stat-label">AI-native EV/Revenue vs. 4.8x for SaaS index</div>
      </div>
      <div class="cd-stat-card" style="border-color:#86efac;background:linear-gradient(145deg,#fff,#f0fdf4);">
        <div class="cd-stat-val" style="color:#16a34a;">$258B+</div>
        <div class="cd-stat-label">VC to AI firms in 2025 — 61% of all global VC (OECD, Feb 2026)</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">72%</div>
        <div class="cd-stat-label">SaaS transactions AI-referenced in 2025 (12x since 2018)</div>
      </div>
      <div class="cd-stat-card">
        <div class="cd-stat-val">87%</div>
        <div class="cd-stat-label">Of buyers expect AI valuation premiums to persist</div>
      </div>
    </div>

    <h3 id="cd-timeline">The Creative Destruction Timeline</h3>

    <div class="danger-box">
      <p><strong><i class="fas fa-exclamation-circle" style="color:#ef4444;margin-right:6px;"></i> The GenAI Divide Is Already Here:</strong> 95% of generative AI pilots at companies are failing. Not because the technology doesn't work — but because companies are treating AI as a feature addition rather than an existential redesign. They are importing AI into legacy workflows and calling it transformation. The Aghion-Howitt model is precise about what happens next: companies that retrofit rather than rebuild do not climb the quality ladder. They fall off it.</p>
    </div>

    <p>The decisive observation from MIT's research on enterprise GenAI failure: <strong>companies avoid the necessary friction of transformation.</strong> The friction — restructuring data architecture, rebuilding pricing models, retraining GTM teams — is exactly where value is created or destroyed. Avoiding friction means ceding the quality ladder to those willing to bear it.</p>

    <div class="parable-block">
      <div class="parable-label">📖 The Parable Applied · The Bursting Wineskin</div>
      <p class="parable-verse">"If they do, the skins will burst; the wine will run out and the wineskins will be ruined."</p>
      <span class="parable-ref">— Book of Matthew</span>
      <div class="parable-commentary">
        This is precisely what the data describes. Enterprise after enterprise has tried to stretch the old wineskin — the legacy SaaS architecture, the consensus-driven roadmap process, the annual planning cycle, the per-seat revenue model — around the fermenting pressure of generative AI. The skin bursts not from lack of effort, but from structural incompatibility. New wine demands new containers. The companies succeeding in AI transformation — Intercom being the most instructive case — did not add AI to their existing wineskin. They built an entirely new one: new pricing architecture (per-resolution), new product philosophy (agent-first), new organizational design (40% workforce turnover), new go-to-market motion. The wineskin changed. The wine could then be poured.
      </div>
    </div>



    <!-- ── PART IV ── -->
    <h2 id="part4">Part IV: Strategic Framework for SaaS Founders</h2>

    <h3 id="three-paths">The Three Paths: Reinvent, Enhance, or Exit</h3>

    <p>Based on the research, every SaaS founder faces one of three strategic realities. The choice is not optional — market forces will make it for you if you don't make it deliberately.</p>

    <div class="cd-path-grid">
      <div class="cd-path-card reinvent">
        <div class="cd-path-icon">🔄</div>
        <div class="cd-path-title">Path 1: Reinvent</div>
        <div class="cd-path-body">For companies with resources and runway. Treat AI as an operating-model shift, not a feature. Requires rebuilding data architecture, core workflows, product roadmap. High execution risk — high reward. <em>Intercom model.</em></div>
      </div>
      <div class="cd-path-card enhance">
        <div class="cd-path-icon">⚡</div>
        <div class="cd-path-title">Path 2: Enhance</div>
        <div class="cd-path-body">For companies in niche markets with defensible data moats. Add AI features without full architectural rebuild. Appropriate when competitive pressure is limited and data advantage is real. Medium-term viable.</div>
      </div>
      <div class="cd-path-card exit">
        <div class="cd-path-icon">🚪</div>
        <div class="cd-path-title">Path 3: Exit</div>
        <div class="cd-path-body">For commoditized markets with limited data advantages. Recognize that the business model is not defensible in the AI era. Pursue strategic acquisition now — while valuation premiums still exist for AI-referenced deals.</div>
      </div>
    </div>

    <p>The critical diagnostic question: <strong>Do you have proprietary data that gets better as AI uses it?</strong> If yes, Reinvent or Enhance. If no — if your product is primarily workflow software without a compounding data flywheel — the λz discount will accelerate until it reaches zero.</p>

    <h3 id="vertical-playbook">The Vertical SaaS AI Playbook</h3>

    <div class="cd-action-grid">
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 01</div>
        <div class="cd-action-title">Pick an Industry You Deeply Understand</div>
        <div class="cd-action-body">The best AI-powered <strong>Vertical SaaS</strong> comes from founders who have lived the pain they're solving. Domain depth is your defensible moat — foundation models cannot replicate 10 years of healthcare billing expertise.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 02</div>
        <div class="cd-action-title">Start with the Most Broken Workflow</div>
        <div class="cd-action-body">Don't boil the ocean. Find the one process that makes people want to scream and nail that use case with AI. Intercom didn't rebuild everything — they automated the highest-volume, lowest-value support interaction first.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 03</div>
        <div class="cd-action-title">Build AI-First from Day One</div>
        <div class="cd-action-body">Don't retrofit AI onto existing software. Design your entire platform around conversational interfaces and intelligent automation. Retrofitting is how incumbents get stuck mid-ladder.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 04</div>
        <div class="cd-action-title">Focus on Outcomes, Not Features</div>
        <div class="cd-action-body">Customers don't care about your AI technology. They care about getting permits approved faster, reducing claim rejections by 30%, or closing deals more efficiently. Price and sell what they actually buy.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 05</div>
        <div class="cd-action-title">Plan the Platform Evolution</div>
        <div class="cd-action-body">Start with software, but design your architecture to support payments, marketplaces, and data products. The biggest winners will monetize across the entire stack — not just the workflow layer.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Principle 06</div>
        <div class="cd-action-title">Build the Data Flywheel</div>
        <div class="cd-action-body">Your product's proprietary dataset — anonymized outcomes, domain-specific decisions, edge cases — is the compounding asset that makes your AI better every quarter. Protect and cultivate it.</div>
      </div>
    </div>

    <h3 id="horizontal-playbook">The Horizontal SaaS AI Playbook</h3>

    <p>For horizontal SaaS companies, the transition requires a different emphasis — moving from <strong>systems of record</strong> to <strong>systems of action</strong>:</p>

    <ul>
      <li><strong>Move from Storage to Work:</strong> Your product should not merely store data — it should perform work using that data. The shift from Salesforce-as-CRM to Salesforce-as-Agentforce is the horizontal model.</li>
      <li><strong>Redesign Pricing for AI:</strong> Move from seat-based to outcome-based or usage-based pricing for AI features. Implement hybrid models: legacy subscription for the core product, consumption pricing for AI work performed.</li>
      <li><strong>Invest in Telemetry:</strong> Build robust customer-facing usage tracking and spend prediction tools. AI cost unpredictability is the #1 enterprise objection — solve this with transparency tooling.</li>
    </ul>

    <h3 id="late-stage">The Late-Stage SaaS Transformation Playbook (The Intercom Model)</h3>

    <p>For mature, plateauing SaaS businesses with the Intercom profile — slowing growth, comfortable but vulnerable margins, legacy architecture — the playbook is more aggressive:</p>

    <div class="cd-action-grid">
      <div class="cd-action-card" style="border-color:#1B6CA8;background:linear-gradient(145deg,#f0f6fb,#fff);">
        <div class="cd-action-num" style="color:#ef4444;">Critical 01</div>
        <div class="cd-action-title">Founder Mode Activation</div>
        <div class="cd-action-body">This is CEO-level commitment, not a product team initiative. The transformation cannot be delegated. If the CEO isn't driving it personally — daily, with ruthless prioritization — it will fail.</div>
      </div>
      <div class="cd-action-card" style="border-color:#1B6CA8;background:linear-gradient(145deg,#f0f6fb,#fff);">
        <div class="cd-action-num" style="color:#ef4444;">Critical 02</div>
        <div class="cd-action-title">Organizational Surgery</div>
        <div class="cd-action-body">May require significant restructuring. ~40% of Intercom's workforce turned over during the AI transformation — a mix of performance-managed exits and voluntary departures tied to the cultural reset. The brutal math: the old headcount was optimized for the old product. AIaaS runs on a different labor equation.</div>
      </div>
      <div class="cd-action-card" style="border-color:#1B6CA8;background:linear-gradient(145deg,#f0f6fb,#fff);">
        <div class="cd-action-num" style="color:#ef4444;">Critical 03</div>
        <div class="cd-action-title">Ship in Weeks, Not Quarters</div>
        <div class="cd-action-body">Intercom prototyped Fin in 6 weeks. Speed of execution matters more than perfection. In creative destruction, the company that reaches the next quality rung first captures the market — the second-best is invisible.</div>
      </div>
      <div class="cd-action-card" style="border-color:#1B6CA8;background:linear-gradient(145deg,#f0f6fb,#fff);">
        <div class="cd-action-num" style="color:#ef4444;">Critical 04</div>
        <div class="cd-action-title">Fix the Pricing in the Crisis</div>
        <div class="cd-action-body">Use the transition as permission to fix long-broken pricing. Intercom moved from "most hated pricing in SaaS" to an outcome model in the same motion as the AI launch. Crisis creates the political will for change that normal operations don't.</div>
      </div>
    </div>

    <!-- ── PART V ── -->
    <h2 id="part5">Part V: The Venture Capital Reality</h2>

    <p>The capital allocation data for 2025 is the clearest signal of where value is being created and destroyed:</p>

    <div class="cd-stat-grid">
      <div class="cd-stat-card" style="border-color:#86efac;">
        <div class="cd-stat-val" style="color:#16a34a;">$258B+</div>
        <div class="cd-stat-label">VC to AI firms in 2025 — 61% of all global VC (OECD, Feb 2026)</div>
      </div>
      <div class="cd-stat-card" style="border-color:#86efac;">
        <div class="cd-stat-val">52.7%</div>
        <div class="cd-stat-label">Of global VC deal value went to AI companies in 2025 (full year)</div>
      </div>
      <div class="cd-stat-card" style="border-color:#86efac;">
        <div class="cd-stat-val" style="color:#16a34a;">80%</div>
        <div class="cd-stat-label">Of buyers report current uplift in valuations for AI-native companies</div>
      </div>
    </div>

    <p>What institutional investors are actually underwriting — the four signals that drive AI premium valuations:</p>

    <ul>
      <li><strong>Data depth and infrastructure:</strong> Clean, connected, proprietary data that compounds with AI usage. The cleaner your data, the higher your γ multiplier.</li>
      <li><strong>System-wide intelligence:</strong> Not one-off tools or point features, but AI woven into the core workflow loop. The distinction investors make: "Is AI table stakes or is it the whole table?"</li>
      <li><strong>Speed of execution:</strong> AI adoption cycles measured in quarters, not years. Boards are watching how fast the CEO can ship AI product iterations.</li>
      <li><strong>Measurable outcomes:</strong> Improvements in GRR, NRR, profit margins, and time-to-value that can be directly attributed to AI. Story without metrics is marketing — metrics without story is a dashboard.</li>
    </ul>

    <!-- ── PART VI ── -->
    <h2 id="part6">Part VI: Actionable Recommendations for SaaS Founders</h2>

    <h3 id="next6">Next 6 Months — Build the Foundation</h3>

    <div class="cd-action-grid">
      <div class="cd-action-card">
        <div class="cd-action-num">Action 01</div>
        <div class="cd-action-title">Win the Data Layer</div>
        <div class="cd-action-body">Audit your database and data architecture now. Schema integrity, normalization, and workflow depth determine your AI ceiling. AI competes at the data layer — not the UI.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Action 02</div>
        <div class="cd-action-title">Identify Your 10× Workflow</div>
        <div class="cd-action-body">Find the one workflow where AI delivers 10× economic value — the moment that changes customer economics, not incremental feature lift. Start there.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Action 03</div>
        <div class="cd-action-title">Prove It with 3–5 Lighthouse Customers</div>
        <div class="cd-action-body">Pilot with design partners against explicit outcome metrics: time saved, revenue unlocked, errors reduced. Measurable proof before scale.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Action 04</div>
        <div class="cd-action-title">Redesign Pricing</div>
        <div class="cd-action-body">Move beyond per-seat. Layer usage- or outcome-based pricing onto your subscription base. Test willingness to pay on the lighthouse cohort before full rollout.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Action 05</div>
        <div class="cd-action-title">Build an AI Factory</div>
        <div class="cd-action-body">Stand up a dedicated AI unit separate from the legacy roadmap — different velocity, tooling, and talent. Its mandate: reach the next quality rung before a competitor does.</div>
      </div>
      <div class="cd-action-card">
        <div class="cd-action-num">Action 06</div>
        <div class="cd-action-title">Wire AI to Your Data Events</div>
        <div class="cd-action-body">Every INSERT, UPDATE, or state-change is a decision opportunity. Map your ten highest-frequency data events and attach an AI evaluation or automation to each. That's how the flywheel starts.</div>
      </div>
    </div>

    <h3 id="next24">6–24 Month Vision — Own a Rung</h3>

    <ul>
      <li><strong>Build the investor narrative now:</strong> Develop a metrics-backed story about how AI drives your next phase of value. Investors who haven't heard it will price in maximum λz uncertainty — don't let silence set your valuation.</li>
      <li><strong>Develop proprietary models:</strong> If you hold specialized domain data — healthcare records, legal contracts, financial transactions — start fine-tuning. Your data is an asset foundation models cannot replicate; proprietary weights compound that advantage.</li>
      <li><strong>Pick your layer in the stack:</strong> Position as Systems of Record (base layer), Agent OS (orchestration tier), or Outcome Interfaces (top layer). The highest-value position is Agent OS — owning the layer between raw AI capability and customer outcomes. The endgame for Vertical SaaS is not AI-enhanced software; it is becoming the intelligent infrastructure an entire industry runs on.</li>
    </ul>

    <!-- ── CONCLUSION ── -->
    <h2 id="conclusion">Final Thoughts: The Essential Fact About Software Capitalism</h2>

    <p>Four irreducible truths emerge from this synthesis. <strong>Creative destruction is the essential fact about capitalism</strong> — new technologies displace old ones, and the process is often sudden and painful in ways that comfortable incumbents systematically underestimate.</p>

    <p>The deep research reveals four irreducible truths:</p>

    <ol>
      <li><strong>The pace of creative destruction is accelerating.</strong> AI is compressing innovation cycles from years to quarters. The γ multiplier is not 1.1 or 1.5 — it is 3–10x, and it is already here in production deployments.</li>
      <li><strong>Value is shifting from access to outcomes.</strong> The AIaaS business model charges for work performed, not software accessed. Every pricing model built on seats is a ticking clock.</li>
      <li><strong>Incumbents can win if they move fast enough.</strong> The Aghion-Howitt model shows that incumbents can maintain ladder position if they innovate faster than entrants. SaaS companies have real advantages in data, distribution, and enterprise trust — but only if activated decisively and immediately.</li>
      <li><strong>The feedback loop between knowledge and practice is essential.</strong> Mokyr's insight — that sustained growth requires a self-generating process of innovation — applies directly. The companies that will lead the AIaaS era are those that make learning-from-AI-deployment a core organizational capability, not a one-time initiative.</li>
    </ol>


    <p>The case studies of Intercom, Salesforce Agentforce, and <strong>Vertical SaaS</strong> evolution demonstrate that the transition is possible — but it requires existential commitment, brutal speed, and the willingness to reinvent everything from pricing to organizational structure. This is not merely a technology upgrade. It is a refounding of the company, a re-architecting of the product, and a redesign of the business model.</p>

    <p>The companies that treat this as an incremental feature addition will be the case studies in the next Nobel Prize lecture about creative destruction. The companies that treat it as an existential transformation will write the next chapter of software capitalism.</p>

    <figure style="margin:2.5rem 0 2rem;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(2,32,62,0.10);">
      <img src="/static/wineskins-sketch.jpg" alt="Vintage engraving of wineskins, barrel, grapes and goblets — the old wineskin parable" style="width:100%;display:block;" />
    </figure>

    <div class="parable-cta">
      <p style="font-family:'Inter',sans-serif;font-size:0.97rem;color:rgba(255,255,255,0.95);line-height:1.7;text-align:left;max-width:680px;margin:0 auto;">
        The old wineskin will burst because it has reached its limit — it was neither prepared nor designed to contain the new wine.<br/><br/>
        The SaaS architecture you built between 2010 and 2022 was not a failure. It was a brilliant wineskin for its era — it held the wine of cloud computing, subscription models, and workflow automation beautifully. But AI is new wine. Agentic, autonomous, outcome-priced, and fermenting at a pace the old structures cannot hold.<br/><br/>
        <strong>The burst is not coming. For many, it has already happened</strong> — in the $300B evaporated in February 2026, in the 35x to 20x P/E collapse, in the 95% of pilots that leaked their promise into the floor.<br/><br/>
        The Nobel Prize committee recognized this timeless principle: <strong>new innovations require new forms.</strong> Schumpeter called it creative destruction. Aghion and Howitt modeled it as <em>γA</em> displacing <em>A</em>. The metaphor distills it simply: new wine, new wineskins.<br/><br/>
        <strong>Ancient wisdom has already shown the path for today's SaaS founders: never pour new wine into old wineskins. Create new wineskins for new wine, and both will endure — the wine and your technological innovation will age well.</strong>
      </p>
    </div>

    <!-- ── SOURCES ── -->
    <div style="margin-top:3rem;padding-top:2rem;border-top:2px solid #e2e8f0;">
      <h4 style="font-weight:700;color:#4a5568;margin-bottom:1rem;font-size:0.95rem;">
        <i class="fas fa-book-open mr-2" style="color:#1B6CA8;"></i>Sources &amp; Further Reading
      </h4>
    <ol class="sources-list">
      <li><a href="https://www.linkedin.com/posts/lennyrachitsky_intercom-was-on-the-brink-of-deathfive-straight-activity-7364327313339002880-TCFx" class="citation" target="_blank" rel="noopener">LinkedIn (Lenny Rachitsky, 2025)</a> — Intercom ARR growth and "nothing to lose" transformation case study reporting</li>
      <li><a href="https://www.salesforceben.com/agentforce/" class="citation" target="_blank" rel="noopener">Salesforce Ben (2025)</a> — Agentforce challenges, Agent Script architecture, enterprise deployment realities</li>
      <li><a href="https://www.mayfield.com/how-ai-is-transforming-vertical-saas/" class="citation" target="_blank" rel="noopener">Mayfield Fund — How AI is Transforming Vertical SaaS (2025)</a> — Vertical SaaS evolution to Intelligent Operating Systems framework and four-stage model</li>
      <li><a href="https://menlovc.com/perspective/2025-the-state-of-ai-in-healthcare/" class="citation" target="_blank" rel="noopener">Menlo Ventures — State of AI in Healthcare 2025</a> — Healthcare AI adoption rate (2.2x economy), domain-specific AI statistics, unicorn count</li>
      <li><a href="https://www.forbes.com/sites/josipamajic/2026/01/15/are-saas-moats-real-or-ai-mirage-the-great-enterprise-software-debate/" class="citation" target="_blank" rel="noopener">Forbes — Are SaaS Moats Real Or AI Mirage? (Jan 2026)</a> — Embedded fintech + AI convergence, vertical agent model, 2–5x revenue expansion data</li>
      <li><a href="https://www.forbes.com/sites/josipamajic/2025/12/19/why-top-healthcare-investors-think-2026-will-reshape-medicine-forever/" class="citation" target="_blank" rel="noopener">Forbes — Why Top Healthcare Investors Think 2026 Will Reshape Medicine (Dec 2025)</a> — $300B SaaS market cap destruction, February 2026 market data</li>
      <li><a href="https://tradingkey.com/" class="citation" target="_blank" rel="noopener">TradingKey (2025)</a> — Forward P/E ratio analysis, 35x to 20x collapse, pre-cloud level comparison <em>(Note: direct article URL not publicly indexed; data retrievable via platform search)</em></li>
      <li><a href="https://softwareequity.com/ai-impact-on-saas" class="citation" target="_blank" rel="noopener">Software Equity Group — The AI Reset: How SaaS Founders Can Reinvent, Defend, or Exit (2025)</a> — AI-native EV/Revenue multiples, buyer valuation premium data, 80%/87% survey results</li>
      <li><a href="https://mitsloan.mit.edu/ideas-made-to-matter/generative-ai" class="citation" target="_blank" rel="noopener">MIT Sloan Management Review — Generative AI Research (2025)</a> — 95% enterprise GenAI pilot failure rate, transformation friction analysis, GenAI divide research</li>
      <li><a href="https://softwareequity.com/ai-impact-on-saas" class="citation" target="_blank" rel="noopener">Software Equity Group — The AI Reset (2025)</a> — Three paths framework: Reinvent, Enhance, Exit strategic options</li>
      <li><a href="https://www.linkedin.com/pulse/inside-software-020826-saas-got-repriced-market-your-moat-callahan-1w2qe" class="citation" target="_blank" rel="noopener">LinkedIn — Inside Software: SaaS Got Repriced (Feb 2026)</a> — Systems of record to systems of action transition, GTM reorganization playbook</li>
      <li><a href="https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/upgrading-software-business-models-to-thrive-in-the-ai-era" class="citation" target="_blank" rel="noopener">McKinsey — Upgrading Software Business Models to Thrive in the AI Era (Sep 2025)</a> — Outcome-based pricing redesign, hybrid model implementation, consumption vs. subscription analysis</li>
      <li><a href="https://www.oecd.org/en/about/news/announcements/2026/02/ai-firms-capture-61-percent-of-global-venture-capital-in-2025.html" class="citation" target="_blank" rel="noopener">OECD — Venture Capital Investments in AI Through 2025 (Feb 2026)</a> — AI firms captured 61% of global VC ($258.7B of $427.1B total) in 2025; 52.7% by deal value count across all VC-backed companies</li>
      <li><a href="https://menlovc.com/perspective/2025-the-state-of-ai-in-healthcare/" class="citation" target="_blank" rel="noopener">Menlo Ventures — State of AI in Healthcare 2025</a> — $1.4B healthcare AI spend, 2.2x adoption rate, 22% domain-specific AI adoption (7x increase from 2024), eight healthcare AI unicorns</li>
      <li><a href="https://www.iconiqcapital.com/growth/reports/2025-state-of-software" class="citation" target="_blank" rel="noopener">ICONIQ Capital — State of Software 2025: Rethinking the Playbook (Sep 2025)</a> — AI-native scaling efficiency vs. traditional SaaS, resource utilization benchmarks</li>
      <li><a href="https://www.bain.com/insights/will-agentic-ai-disrupt-saas-technology-report-2025/" class="citation" target="_blank" rel="noopener">Bain &amp; Company — Will Agentic AI Disrupt SaaS? Technology Report 2025 (Sep 2025)</a> — Three-layer stack positioning: Systems of Record, Agent OS, Outcome Interfaces; defensive moats analysis</li>
    </ol>
    </div><!-- end sources -->

  </div><!-- end art-body-col -->
  </div><!-- end lg:col-span-3 -->

</div><!-- end grid -->
</div><!-- end container -->
</div><!-- end bg wrapper -->

<!-- SHARE BAR -->
<div class="container mx-auto px-4 max-w-6xl pb-8 no-print">
  <div style="display:grid;grid-template-columns:1fr 3fr;gap:2.5rem;">
    <div></div>
    <div>
    <div style="background:#f0f6fb;border:1.5px solid #dce8f5;border-radius:14px;padding:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
    <div>
      <div style="font-family:'Inter',sans-serif;font-size:1rem;font-weight:700;color:#02203E;margin-bottom:4px;">Found this useful?</div>
      <div style="font-family:'Inter',sans-serif;font-size:0.85rem;color:#64748b;">Share with founders and investors navigating the AI platform shift.</div>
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
      <a href="/thesis/AI-Native-B2B-Application-Development" style="text-decoration:none;display:block;background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:22px 24px;transition:all 0.22s;"
         onmouseover="this.style.borderColor='#6366f1';this.style.boxShadow='0 6px 24px rgba(27,108,168,0.13)';this.style.transform='translateY(-2px)'"
         onmouseout="this.style.borderColor='#e2e8f0';this.style.boxShadow='none';this.style.transform='translateY(0)'">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-bottom:11px;">
          <span style="font-size:0.68rem;font-weight:700;color:#6366f1;background:rgba(99,102,241,0.1);padding:2px 9px;border-radius:8px;font-family:'Inter',sans-serif;white-space:nowrap;">AI Architecture</span>
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.09em;color:#94a3b8;text-transform:uppercase;font-family:'Inter',sans-serif;">Next →</span>
        </div>
        <div style="font-family:'Merriweather',serif;font-size:0.97rem;font-weight:700;color:#02203E;line-height:1.4;text-align:right;">AI-Native B2B Application Development</div>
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

</body>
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
</html>`)
})
