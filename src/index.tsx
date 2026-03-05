import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { articleApp } from './article-ai-native'
import { articleDbSchemaApp } from './article-db-schema'
import { articleSoc2App } from './article-soc2'
import { articleVectorDbApp } from './article-vector-db'
import { articleNormalizationApp } from './article-normalization'
import { articleCrudToCognitionApp } from './article-crud-to-cognition'
import { articleThorApp } from './article-thor'
import { articleSaasToAiaasApp } from './article-saas-to-aiaas'
import { articleOpenClawApp } from './article-openclaw'
import { articleRdbmsVsNosqlApp } from './article-rdbms-vs-nosql'
import { articleKpaMaturityApp } from './article-kpa-maturity'
import { articleAntipatternsApp } from './article-antipatterns'
import { articleCreativeDestructionApp } from './article-new-wine-old-wineskins'

const app = new Hono()
app.route('/', articleApp)
app.route('/', articleDbSchemaApp)
app.route('/', articleSoc2App)
app.route('/', articleVectorDbApp)
app.route('/', articleNormalizationApp)
app.route('/', articleCrudToCognitionApp)
app.route('/', articleThorApp)
app.route('/', articleSaasToAiaasApp)
app.route('/', articleOpenClawApp)
app.route('/', articleRdbmsVsNosqlApp)
app.route('/', articleKpaMaturityApp)
app.route('/', articleAntipatternsApp)
app.route('/', articleCreativeDestructionApp)

// Serve static files (cached aggressively — content-hashed)
app.use('/static/*', serveStatic({ root: './' }))

// Redirect favicon.ico to SVG favicon
app.get('/favicon.ico', (c) => c.redirect('/static/favicon.svg', 301))


// ============================================================
// HOME PAGE  (/)
// ============================================================
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thor ThunderScan — AI-Powered Database Diagnosis</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <style>
    /* ============================================================
       ESAPIENS-STYLE DESIGN SYSTEM
       Colors extracted from esapiens.ai source:
       - Background:    #FFFFFF (pure white)
       - Deep navy:     #02041D (primary text)
       - Mid gray:      #4D526C (secondary text)
       - Light blue:    #E0E8F5 (dividers / light bg)
       - Brand purple:  #1B6CA8 → #2D8CC4
       - Light purple:  #6AAFD6
       - Purple tint:   rgba(27,108,168,0.1)
       - Gold accent:   #E7BD73
       - Font:          Inter, Segoe UI
    ============================================================ */

    :root {
      --es-white:       #FFFFFF;
      --es-bg-soft:     #F0F6FB;
      --es-navy:        #02203E;
      --es-gray:        #4D526C;
      --es-light-blue:  #E0E8F5;
      --es-purple:      #1B6CA8;
      --es-purple-2:    #2D8CC4;
      --es-purple-light:#6AAFD6;
      --es-purple-tint: rgba(27,108,168,0.10);
      --es-purple-tint2:rgba(27,108,168,0.15);
      --es-gold:        #E7BD73;
      --es-border:      #E5E7EB;
      --es-border-soft: #E0E8F5;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
      background: var(--es-white);
      color: var(--es-navy);
      overflow-x: hidden;
      margin: 0;
      padding-top: 88px;
    }

    /* ---- TYPOGRAPHY ---- */
    .es-display {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.02em;
      color: var(--es-navy);
    }
    .es-h2 {
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.015em;
      color: var(--es-navy);
    }
    .es-h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--es-navy);
    }
    .es-body {
      font-size: 1rem;
      color: var(--es-gray);
      line-height: 1.7;
    }
    .es-small {
      font-size: 0.875rem;
      color: var(--es-gray);
      line-height: 1.6;
    }

    /* ---- PURPLE GRADIENT TEXT (eSapiens signature) ---- */
    .es-gradient-text {
      background: linear-gradient(135deg, #1B6CA8 0%, #6AAFD6 60%, #2D8CC4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Offset anchor scroll for fixed nav (88px + 8px buffer) */
    section[id], div[id] { scroll-margin-top: 96px; }

    /* ---- NAV ---- */
    .es-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--es-border-soft);
    }
    .es-nav-inner {
      max-width: 1140px; margin: 0 auto;
      padding: 0 32px;
      height: 88px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .es-logo {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none;
    }
    .es-logo-mark {
      width: 38px; height: 38px; border-radius: 10px;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .es-logo-text {
      font-size: 1.05rem; font-weight: 700;
      color: var(--es-navy);
    }
    .es-logo-text span { color: var(--es-purple); }
    .es-nav-links {
      display: flex; align-items: center; gap: 32px;
    }
    .es-nav-link {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      text-decoration: none;
      transition: color 0.2s;
      letter-spacing: -0.01em;
    }
    .es-nav-link:hover { color: var(--es-purple); }
    .es-nav-link.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }
    .es-nav-dropdown-toggle.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }

    /* ---- DROPDOWN NAV ---- */
    .es-nav-dropdown {
      position: relative;
      display: flex; align-items: center;
    }
    .es-nav-dropdown-toggle {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      cursor: pointer; padding: 4px 0;
      display: flex; align-items: center; gap: 5px;
      letter-spacing: -0.01em;
      transition: color 0.2s;
      font-family: inherit;
      text-decoration: none;
    }
    .es-nav-dropdown-toggle:hover,
    .es-nav-dropdown-toggle.open { color: var(--es-purple); }
    .es-nav-dropdown-toggle .chevron {
      font-size: 0.65rem; transition: transform 0.2s;
      color: var(--es-gray);
    }
    .es-nav-dropdown-toggle.open .chevron { transform: rotate(180deg); color: var(--es-purple); }
    .es-dropdown-menu {
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      position: fixed;
      background: #fff;
      border: 1px solid var(--es-border-soft);
      border-radius: 14px;
      padding: 8px;
      min-width: 210px;
      box-shadow: 0 16px 48px rgba(2,32,62,0.13);
      z-index: 9999;
      transition: opacity 0.15s, visibility 0.15s;
    }
    .es-dropdown-menu.open {
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
    }
    .es-dropdown-item {
      display: flex !important; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 9px;
      font-size: 0.92rem; font-weight: 600;
      color: var(--es-navy) !important; text-decoration: none !important;
      transition: background 0.15s, color 0.15s;
      white-space: nowrap;
    }
    .es-dropdown-item:hover { background: var(--es-purple-tint) !important; color: var(--es-purple) !important; }
    .es-dropdown-item i { font-size: 0.85rem; color: var(--es-purple); width: 16px; text-align: center; flex-shrink: 0; }
    .es-nav-cta-group {
      display: flex; align-items: center; gap: 12px;
    }

    /* ---- BUTTONS ---- */
    .es-btn-ghost {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      padding: 10px 20px; border-radius: 10px;
      cursor: pointer; transition: background 0.2s;
    }
    .es-btn-ghost:hover { background: var(--es-purple-tint); color: var(--es-purple); }

    .es-btn-primary {
      position: relative; overflow: hidden;
      font-size: 0.9rem; font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, #4a8c6a, #6aab84);
      border: none; border-radius: 10px;
      padding: 11px 24px; cursor: pointer;
      transition: opacity 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 20px rgba(74,140,106,0.28);
    }
    .es-btn-primary:hover {
      opacity: 0.92;
      box-shadow: 0 6px 28px rgba(74,140,106,0.38);
    }
    .es-btn-primary::after {
      content: '';
      position: absolute; inset: 0; border-radius: inherit;
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%);
      opacity: 0; transition: opacity 0.2s; pointer-events: none;
    }
    .es-btn-primary:hover::after { opacity: 1; }

    /* Hero CTA — green */
    .es-hero-cta {
      background: linear-gradient(135deg, #4a8c6a, #6aab84) !important;
      box-shadow: 0 4px 24px rgba(74,140,106,0.28) !important;
    }
    .es-hero-cta:hover {
      box-shadow: 0 6px 32px rgba(74,140,106,0.38) !important;
    }
    .es-hero-cta::after {
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%) !important;
    }

    .es-btn-outline {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-purple);
      background: none;
      border: 1.5px solid var(--es-purple);
      border-radius: 10px;
      padding: 10px 24px; cursor: pointer;
      transition: all 0.2s;
    }
    .es-btn-outline:hover {
      background: var(--es-purple-tint);
      box-shadow: 0 2px 14px rgba(27,108,168,0.2);
    }

    .es-btn-large {
      font-size: 1rem; font-weight: 700;
      padding: 14px 32px; border-radius: 12px;
    }

    /* ---- SECTION LABEL / PILL ---- */
    .es-pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-purple-tint);
      color: var(--es-purple);
      font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.04em; text-transform: uppercase;
      padding: 5px 14px; border-radius: 20px;
      border: 1px solid var(--es-purple-tint2);
      margin-bottom: 16px;
    }

    /* ---- CARDS ---- */
    .es-card {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 16px;
      padding: 28px;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .es-card:hover {
      border-color: rgba(27,108,168,0.3);
      box-shadow: 0 8px 40px rgba(27,108,168,0.08);
    }

    .es-card-soft {
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 16px;
      padding: 28px;
    }

    /* ---- FEATURE ICON BOX ---- */
    .es-icon-box {
      width: 52px; height: 52px; border-radius: 14px;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.15);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-bottom: 18px;
    }
    .es-icon-box i { color: var(--es-purple); font-size: 1.3rem; }

    /* ---- DIVIDER ---- */
    .es-divider {
      height: 1px; width: 100%;
      background: var(--es-border-soft);
    }

    /* ---- SECTIONS ---- */
    .es-section { padding: 96px 0; }
    .es-section-sm { padding: 64px 0; }
    .es-container { max-width: 1140px; margin: 0 auto; padding: 0 32px; }

    /* ---- HERO SPECIFIC ---- */
    .es-hero {
      min-height: 100vh; padding-top: 0;
      display: flex; align-items: center;
      position: relative; overflow: hidden;
    }
    .es-hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background: linear-gradient(150deg, #f5f3ff 0%, #ede9fe 20%, #f0f4ff 50%, #e8f0fc 75%, #eef2ff 100%);
    }
    /* radial mesh overlay */
    .es-hero-bg::before {
      content: '';
      position: absolute; inset: 0; z-index: 0;
      background:
        radial-gradient(ellipse 65% 55% at 88% 15%, rgba(99,102,241,0.10) 0%, transparent 65%),
        radial-gradient(ellipse 50% 45% at 5%  85%, rgba(139,92,246,0.08) 0%, transparent 60%),
        radial-gradient(ellipse 40% 40% at 50% 48%, rgba(79,70,229,0.04) 0%, transparent 55%);
    }
    /* dot-grid overlay */
    .es-hero-bg::after {
      content: '';
      position: absolute; inset: 0; z-index: 0;
      background-image: radial-gradient(circle, #b8b0d8 1px, transparent 1px);
      background-size: 28px 28px;
      opacity: 0.2;
    }

    /* ---- TERMINAL ---- */
    .es-terminal {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.2);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 24px 80px rgba(2,32,62,0.12);
    }
    .es-terminal-bar {
      background: #0c0e20;
      padding: 12px 18px;
      display: flex; align-items: center; gap: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .es-terminal-dot { width: 12px; height: 12px; border-radius: 50%; }
    .es-code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; line-height: 1.8; }
    .es-kw  { color: #6AAFD6; }
    .es-fn  { color: #7dcfff; }
    .es-str { color: #9ece6a; }
    .es-cmt { color: #565f89; font-style: italic; }
    .es-tbl { color: #f7768e; }
    .es-num { color: #ff9e64; }

    /* ---- SCORE GAUGE ---- */
    .es-gauge-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
    .es-gauge-text { position: absolute; text-align: center; }

    /* ---- ANALYSIS TABS ---- */
    .es-tabs { display: flex; gap: 4px; background: var(--es-bg-soft); padding: 4px; border-radius: 12px; border: 1px solid var(--es-border-soft); }
    .es-tab-btn {
      flex: 1; padding: 10px 16px; border-radius: 9px;
      font-size: 0.85rem; font-weight: 600;
      color: var(--es-gray);
      background: none; border: none; cursor: pointer;
      transition: all 0.2s; white-space: nowrap;
    }
    .es-tab-btn.active {
      background: var(--es-white);
      color: var(--es-purple);
      box-shadow: 0 2px 8px rgba(27,108,168,0.12);
    }

    /* ---- STEP BADGE ---- */
    .es-step-num {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      color: #fff; font-weight: 700; font-size: 1rem;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(27,108,168,0.3);
    }

    /* ---- PROCESS CONNECTOR ---- */
    .es-connector {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.3), rgba(106,175,214,0.3));
      margin: 0 8px; align-self: center; margin-top: -28px;
    }

    /* ---- TRUST BADGE ---- */
    .es-trust-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 50px; padding: 8px 18px;
      font-size: 0.82rem; font-weight: 600; color: var(--es-gray);
      box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .es-trust-badge .dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }

    /* ---- TIMELINE ---- */
    .es-timeline-line {
      position: absolute; left: 19px; top: 44px;
      width: 2px; bottom: 0;
      background: linear-gradient(to bottom, var(--es-purple), transparent);
    }

    /* ---- SECURITY FLOW ---- */
    .es-flow-node {
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .es-flow-icon {
      width: 60px; height: 60px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 2px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
    }
    .es-flow-icon i { color: var(--es-purple); font-size: 1.4rem; }
    .es-flow-arrow {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    }
    .es-flow-line {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.2), rgba(27,108,168,0.5), rgba(27,108,168,0.2));
      width: 100%;
    }

    /* ---- STAT CARD ---- */
    .es-stat {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 14px; padding: 24px;
      transition: all 0.2s;
    }
    .es-stat:hover {
      border-color: rgba(27,108,168,0.25);
      box-shadow: 0 4px 20px rgba(27,108,168,0.07);
    }

    /* ---- PROGRESS BAR ---- */
    .es-bar { height: 6px; background: var(--es-light-blue); border-radius: 10px; overflow: hidden; }
    .es-bar-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #1B6CA8, #6AAFD6); }

    /* ---- MOBILE NAV ---- */
    #es-mobile-menu { display: none; }
    #es-mobile-menu.open { display: block; }

    /* ---- ANIMATIONS ---- */
    @keyframes es-fade-up {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .es-fade-up { animation: es-fade-up 0.6s ease forwards; }

    /* eSapiens-inspired: scroll-reveal (hidden until IntersectionObserver fires) */
    .es-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s cubic-bezier(.2,.8,.2,1), transform 0.6s cubic-bezier(.2,.8,.2,1);
    }
    .es-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .es-reveal-delay-1 { transition-delay: 0.1s; }
    .es-reveal-delay-2 { transition-delay: 0.2s; }
    .es-reveal-delay-3 { transition-delay: 0.3s; }

    /* eSapiens feature-card hover: lift + border glow */
    .es-feature-card {
      transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
    }
    .es-feature-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 32px rgba(27,108,168,0.14);
      border-color: rgba(27,108,168,0.45);
    }
    .es-feature-card img {
      transition: transform .32s ease, filter .32s ease;
    }
    .es-feature-card:hover img {
      transform: scale(1.025);
      filter: brightness(1.04);
    }

    /* eSapiens hero-cta: radial-glow on hover */
    .es-hero-cta {
      position: relative;
      overflow: hidden;
      transition: transform .28s ease, box-shadow .28s ease, filter .28s ease;
    }
    .es-hero-cta::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(circle, rgba(27,108,168,0.18) 0%, transparent 70%);
      transform: scale(0); opacity: 0;
      transition: transform .4s ease, opacity .4s ease;
      border-radius: inherit;
    }
    .es-hero-cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 12px 32px rgba(27,108,168,0.28); filter: brightness(1.05); }
    .es-hero-cta:hover::before { transform: scale(1.2); opacity: 1; }
    .es-hero-cta:active { transform: translateY(0) scale(1); }

    /* eSapiens glint-sweep shimmer on images */
    @keyframes es-glint { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .es-img-glint { position: relative; overflow: hidden; }
    .es-img-glint::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
      transform: translateX(-100%);
      animation: es-glint 3.5s ease-in-out infinite;
    }

    /* eSapiens hero-bounce-in entrance */
    @keyframes es-bounce-in {
      0%  { transform: translateY(20px) scale(0.8); opacity: 0; }
      100%{ transform: translateY(0)    scale(1);   opacity: 1; }
    }
    .es-bounce-in { animation: es-bounce-in .6s cubic-bezier(.68,-.55,.265,1.55) forwards; }

    @keyframes es-pulse-soft {
      0%,100% { box-shadow: 0 4px 20px rgba(27,108,168,0.3); }
      50%      { box-shadow: 0 4px 32px rgba(27,108,168,0.55); }
    }
    .es-pulse { animation: es-pulse-soft 2.5s infinite; }

    @keyframes es-float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    .es-float { animation: es-float 3s ease-in-out infinite; }

    /* ---- SCROLLBAR ---- */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f0f0f8; }
    ::-webkit-scrollbar-thumb { background: rgba(27,108,168,0.3); border-radius: 4px; }

    /* ---- CODE BLOCK ---- */
    .es-code-block {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.15);
      border-radius: 12px; padding: 20px 22px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem; line-height: 1.8;
      overflow-x: auto; color: #c9d1d9;
    }

    /* ---- CHECK LIST ---- */
    .es-check-item {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.9rem; color: var(--es-gray); margin-bottom: 10px;
    }
    .es-check-item .check-icon {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-top: 2px;
    }
    .es-check-item .check-icon i { color: var(--es-purple); font-size: 0.6rem; }

    /* ---- DB BADGE ---- */
    .es-db-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 8px; padding: 7px 14px;
      font-size: 0.82rem; font-weight: 600;
      color: var(--es-gray);
    }

    /* ---- SECTION ALT BG ---- */
    .es-bg-soft { background: var(--es-bg-soft); }
    .es-bg-navy { background: var(--es-navy); }

    /* Responsive */
    @media (max-width: 768px) {
      .es-container { padding: 0 20px; }
      .es-section { padding: 64px 0; }
      .es-nav-links, .es-nav-cta-group { display: none; }
      #es-hamburger { display: block; }
    }
    @media (min-width: 769px) {
      #es-hamburger { display: none; }
    }

    /* ============================================================
       GLOBAL MOBILE RESPONSIVENESS — all pages
       ============================================================ */
    body { overflow-x: hidden; }
    .es-section, section { max-width: 100vw; overflow-x: hidden; }
    .es-hero { overflow-x: hidden; }

    /* Separator bars with 64px desktop padding */
    .es-sep-bar-inner { flex-wrap: wrap !important; gap: 10px !important; }
    @media (max-width: 768px) {
      .es-sep-bar-inner { padding: 0 20px !important; }
    }
    @media (max-width: 540px) {
      .es-sep-bar-inner { flex-direction: column !important; align-items: flex-start !important; }
    }

    /* HOW/WHAT label segue blocks */
    @media (max-width: 640px) {
      .es-section-label-block {
        flex-direction: column !important; align-items: flex-start !important;
        gap: 12px !important; margin-bottom: 32px !important;
      }
      .es-section-label-block .es-label-pill-col {
        flex-direction: row !important; align-items: center !important;
        gap: 12px !important; margin-right: 0 !important;
      }
      .es-section-label-block .es-label-pill-col > div:last-child { display: none !important; }
      .es-section-label-block > div:last-child { padding-left: 0 !important; border-left: none !important; }
      /* collapse heading-indent spacer on mobile */
      .es-what-heading-spacer { display: none !important; }
      .es-what-heading-content { padding-left: 0 !important; border-left: none !important; }
    }

    /* HOW → WHAT transition bridge */
    .es-how-what-bridge-inner { flex-wrap: wrap !important; }
    @media (max-width: 768px) { .es-how-what-bridge-inner { padding: 0 20px !important; } }
    @media (max-width: 540px) {
      .es-how-what-bridge-inner { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; }
      .es-bridge-divider { display: none !important; }
    }

    /* Home hero findings strip */
    @media (max-width: 640px) { .es-findings-row { grid-template-columns: 1fr !important; } }
    @media (min-width: 641px) and (max-width: 900px) { .es-findings-row { grid-template-columns: 1fr 1fr !important; } }

    /* Hero text scaling */
    @media (max-width: 768px) { .es-hero { min-height: auto !important; } }
    @media (max-width: 480px) {
      .es-display { font-size: 1.9rem !important; line-height: 1.1 !important; }
      .es-h2 { font-size: 1.5rem !important; }
      .es-h3 { font-size: 1.1rem !important; }
      .es-body { font-size: 1rem !important; }
      .es-db-badge { font-size: 0.75rem !important; padding: 5px 10px !important; }
    }

    /* ROI formula grid */
    @media (max-width: 900px) {
      .roi-formula-grid { grid-template-columns: 1fr 1fr !important; }
      .roi-formula-grid > div[style*="font-size:1.5rem"] { display: none !important; }
    }
    @media (max-width: 540px) { .roi-formula-grid { grid-template-columns: 1fr !important; } }

    /* Hero dimension pillars (home page) */
    @media (max-width: 720px) { .es-hero-pillars { grid-template-columns: repeat(2,1fr) !important; } }
    @media (max-width: 480px) { .es-hero-pillars { grid-template-columns: 1fr !important; } }

    /* ---- HOW / WHAT full-height vertical-line sections ---- */
    /* On mobile: stack pill above content, hide the growing vertical line */
    @media (max-width: 640px) {
      .es-scan-section-row {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 0 !important;
      }
      .es-label-pill-col {
        flex-direction: row !important;
        align-items: center !important;
        margin-right: 0 !important;
        margin-bottom: 20px !important;
        gap: 12px !important;
        width: 100% !important;
      }
      /* hide the growing vertical line on mobile */
      .es-label-pill-col > div:last-child { display: none !important; }
    }

    /* ---- FOOTER ---- */
    .es-footer-inner {
      display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between;
      gap: 20px; margin-bottom: 28px;
    }
    .es-footer-links {
      display: flex; gap: 24px; flex-wrap: wrap;
    }
    @media (max-width: 768px) {
      .es-footer-inner {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 16px !important;
      }
      .es-footer-links {
        gap: 12px 20px !important;
      }
    }
    @media (max-width: 480px) {
      .es-footer-links {
        flex-direction: column !important;
        gap: 10px !important;
      }
    }

    /* ---- MOBILE READING COMFORT ---- */
    @media (max-width: 640px) {
      .es-container { padding-left: 20px !important; padding-right: 20px !important; }
      .es-section { padding-top: 48px !important; padding-bottom: 40px !important; }
      .es-body { font-size: 0.95rem !important; line-height: 1.75 !important; }
      .es-small { font-size: 0.82rem !important; line-height: 1.65 !important; }
      .es-card { padding: 20px 16px !important; }
    }
    @media (max-width: 400px) {
      .es-h2 { font-size: 1.35rem !important; }
      .es-h3 { font-size: 1rem !important; }
      .es-body { font-size: 0.9rem !important; }
    }

  </style>
</head>
<body style="overflow-x:hidden">

  <!-- ============================================================ NAV -->
  <nav class="es-nav">
    <div class="es-nav-inner">
      <!-- Logo -->
      <a href="/" class="es-logo">
        <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:58px;width:auto;object-fit:contain;"
          onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
      </a>

      <!-- Links -->
      <div class="es-nav-links">
        <a href="/problem" class="es-nav-link" id="nav-link-problem">Database Problem</a>
        <!-- Solutions dropdown -->
        <div class="es-nav-dropdown" id="nav-solutions">
          <a href="/solutions" class="es-nav-dropdown-toggle" id="solutions-toggle" data-nav="solutions" onclick="toggleSolutions(event)">
            Solutions <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="solutions-menu">
            <a href="/solutions#how-it-works" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-cogs"></i>How It Works</a>
            <a href="/solutions#features" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-project-diagram"></i>Database Scan</a>
            <a href="/solutions#security" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-shield-alt"></i>Security</a>
            <a href="/solutions#roi" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-chart-line"></i>ROI</a>
            <a href="/solutions#roadmap-report" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-map"></i>Implementation</a>
          </div>
        </div>
        <!-- Data & AI dropdown -->
        <div class="es-nav-dropdown" id="nav-dataai">
          <a href="/data-ai" class="es-nav-dropdown-toggle" id="dataai-toggle" data-nav="dataai" onclick="toggleDataAI(event)">
            Data &amp; AI <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="dataai-menu">
            <a href="/data-ai#ai-readiness" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-brain"></i>AI Readiness</a>
            <a href="/data-ai#schema-ai" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
          </div>
        </div>
        <!-- Thesis link -->
        <a href="/thesis-ai-wineskins" class="es-nav-link" id="nav-link-thesis">Thesis</a>
      </div>

      <!-- CTA -->
      <div class="es-nav-cta-group">
        <a href="/app/login" class="es-btn-ghost" style="text-decoration:none;">Sign In</a>
        <a href="/app/login" class="es-btn-primary" style="text-decoration:none;">Scan Now</a>
      </div>

      <!-- Mobile hamburger -->
      <button id="es-hamburger" onclick="toggleMobileMenu()" style="background:none;border:none;cursor:pointer;padding:8px;">
        <i class="fas fa-bars" style="color:var(--es-navy);font-size:1.25rem;"></i>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <div id="es-mobile-menu" style="background:#fff;border-top:1px solid var(--es-border-soft);padding:16px 20px;">
      <div style="display:flex;flex-direction:column;gap:4px;">
        <a href="/problem" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Database Problem</a>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Solutions</div>
          <a href="/solutions#how-it-works" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-cogs"></i>How It Works</a>
          <a href="/solutions#features" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-project-diagram"></i>Database Scan</a>
          <a href="/solutions#security" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-shield-alt"></i>Security</a>
          <a href="/solutions#roi" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-chart-line"></i>ROI</a>
          <a href="/solutions#roadmap-report" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-map"></i>Implementation</a>
        </div>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Data &amp; AI</div>
          <a href="/data-ai#ai-readiness" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-brain"></i>AI Readiness</a>
          <a href="/data-ai#schema-ai" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
        </div>
        <a href="/thesis-ai-wineskins" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Thesis</a>
        <a href="/app/login" class="es-btn-primary es-btn-large" style="width:100%;margin-top:12px;display:block;text-align:center;text-decoration:none;" onclick="toggleMobileMenu()">Scan Now</a>
      </div>
    </div>
  </nav>

  <!-- ============================================================ HERO -->
  <section class="es-hero" style="min-height:100vh;display:flex;align-items:center;border-bottom:1px solid rgba(139,92,246,0.15);">
    <div class="es-hero-bg">
      <!-- top shimmer line -->
      <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,rgba(99,102,241,0.3) 25%,rgba(139,92,246,0.4) 55%,rgba(99,102,241,0.2) 78%,transparent 100%);z-index:3;pointer-events:none;"></div>
    </div>

    <div class="es-container" style="position:relative;z-index:1;padding-top:60px;padding-bottom:80px;width:100%;">

      <!-- ── TOP: Pill + Headline + Sub ── -->
      <div class="es-fade-up" style="text-align:center;max-width:820px;margin:0 auto 56px;">
        <h1 class="es-display" style="margin-bottom:22px;line-height:1.08;">
          <span class="es-gradient-text">Thor ThunderScan</span><i class="fas fa-bolt" style="font-size:0.75em;margin-left:6px;color:#f59e0b;filter:drop-shadow(0 0 6px rgba(245,158,11,0.7));vertical-align:middle;position:relative;top:-4px;"></i><br/>
          <span style="display:inline-block;margin-top:10px;margin-bottom:18px;font-size:clamp(1.5rem,2.8vw,2.4rem);color:#02203E;font-weight:800;">AI Powered Full Database Diagnosis</span>
        </h1>

        <!-- paragraph 1 -->
        <p class="es-body" style="font-size:1.08rem;max-width:620px;margin:0 auto 14px;line-height:1.8;">
          Thor ThunderScan performs a <strong style="color:var(--es-navy);">deep evaluation of your database schema</strong> —
          so you know your data health:
          <span style="white-space:nowrap;"><i class="fas fa-layer-group" style="color:#6366f1;font-size:0.78rem;margin-right:3px;"></i>Schema Quality</span>,
          <span style="white-space:nowrap;"><i class="fas fa-sitemap" style="color:#6366f1;font-size:0.78rem;margin-right:3px;"></i>Normalization Level</span>,
          <span style="white-space:nowrap;"><i class="fas fa-unlink" style="color:#f97316;font-size:0.78rem;margin-right:3px;"></i>Integrity Issues</span>,
          <span style="white-space:nowrap;"><i class="fas fa-shield-alt" style="color:#e11d48;font-size:0.78rem;margin-right:3px;"></i>Security Gaps</span>, and
          <span style="white-space:nowrap;"><i class="fas fa-robot" style="color:#0ea5e9;font-size:0.78rem;margin-right:3px;"></i>AI Readiness</span>.
        </p>

        <!-- thin divider with icon -->
        <div style="display:flex;align-items:center;gap:10px;max-width:420px;margin:0 auto 14px;">
          <div style="flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(99,102,241,0.25));"></div>
          <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.75rem;filter:drop-shadow(0 0 4px rgba(245,158,11,0.5));"></i>
          <div style="flex:1;height:1px;background:linear-gradient(90deg,rgba(99,102,241,0.25),transparent);"></div>
        </div>

        <!-- paragraph 2 -->
        <p class="es-body" style="font-size:1.08rem;max-width:620px;margin:0 auto 36px;line-height:1.8;">
          It then translates those findings into <strong style="color:var(--es-navy);">clear risk signals</strong> and
          <strong style="color:var(--es-navy);">actionable remediation steps</strong>,
          strengthening your data foundation to support scalable applications,
          ensure compliance, and
          <strong style="background:linear-gradient(135deg,#6366f1,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">power your SaaS for success in the Age of AI.</strong>
        </p>

        <!-- Primary CTA -->
        <a href="/app/login" class="es-btn-primary es-btn-large es-pulse es-hero-cta" style="font-size:1.05rem;padding:16px 40px;border-radius:14px;margin-bottom:28px;display:inline-flex;align-items:center;text-decoration:none;">
          <i class="fas fa-lock" style="margin-right:9px;font-size:0.95rem;"></i>Scan My Database
        </a>

        <!-- Trust row -->
        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
          <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> <span style="color:#16a34a !important;font-weight:700;">Read-Only</span> Access</div>
          <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> <span style="color:#16a34a !important;font-weight:700;">SOC2</span> Compliant</div>
          <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> <span style="color:#16a34a !important;font-weight:700;">Zero</span> Data Retention</div>
          <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> End-to-End <span style="color:#16a34a !important;font-weight:700;">Encrypted</span></div>
        </div>
      </div>

      <!-- ── SCAN VISUALISER — SVG illustration ── -->
      <div class="es-fade-up" style="animation-delay:0.18s;max-width:860px;margin:0 auto 56px;">
        <div style="background:#ffffff;border:1px solid #dce8f5;border-radius:24px;overflow:hidden;
                    box-shadow:0 8px 48px rgba(27,108,168,0.10),0 2px 8px rgba(27,108,168,0.06);
                    padding:40px 32px 36px;position:relative;">

          <!-- top label row -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 6px rgba(34,197,94,0.5);" id="scan-dot"></div>
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;font-weight:600;color:#1B6CA8;letter-spacing:0.07em;" id="scan-label">SCANNING · SaaS Production DB</span>
            </div>
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#94a3b8;letter-spacing:0.04em;">142 tables · 1,847 columns · 38 FK constraints</span>
          </div>

          <!-- ─── ERD DIAGRAM ─── -->
          <div style="position:relative;width:100%;overflow:hidden;border-radius:16px;
                      background:linear-gradient(160deg,#f6f9fd 0%,#edf4fb 100%);
                      border:1px solid #dde8f5;min-height:340px;">
            <svg id="erd-svg" viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg"
                 style="width:100%;height:auto;display:block;" preserveAspectRatio="xMidYMid meet">
              <defs>

                <!-- table header gradient -->
                <linearGradient id="hdrNormal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%"   stop-color="#1B6CA8"/>
                  <stop offset="100%" stop-color="#2D8CC4"/>
                </linearGradient>
                <!-- warning table header (orders — FK missing) -->
                <linearGradient id="hdrWarn" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%"   stop-color="#c2570a"/>
                  <stop offset="100%" stop-color="#f97316"/>
                </linearGradient>
                <!-- magnifier lens glow -->
                <filter id="magGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <!-- subtle drop shadow for table cards -->
                <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="130%">
                  <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#1B6CA8" flood-opacity="0.10"/>
                </filter>

              </defs>

              <!-- ═══════════════════════════════════════════════
                   ERD RELATIONSHIP LINES  (drawn first, behind cards)
                   Layout:
                     users      (30, 30)  w=148 h=118
                     orders     (30,200)  w=148 h=108  ← FK warn
                     order_items(336,108) w=148 h=128
                     products   (618,30)  w=158 h=128
                     payments   (618,210) w=158 h=98
              ═══════════════════════════════════════════════ -->

              <!-- ── users (1) ──< orders (many): vertical line left side ── -->
              <!-- users bottom-left exit → orders top-left entry -->
              <line x1="104" y1="148" x2="104" y2="200" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <!-- crow's foot at orders end (many) -->
              <line x1="97"  y1="200" x2="104" y2="190" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <line x1="111" y1="200" x2="104" y2="190" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <line x1="97"  y1="196" x2="111" y2="196" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <!-- one-mark at users end -->
              <line x1="97"  y1="152" x2="111" y2="152" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>

              <!-- ── orders (1) ──< order_items (many): horizontal ── -->
              <!-- orders right edge → order_items left edge, routed via mid-Y=254 then up -->
              <line x1="178" y1="254" x2="270" y2="254" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <line x1="270" y1="254" x2="270" y2="172" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <line x1="270" y1="172" x2="336" y2="172" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <!-- crow's foot at order_items (many) -->
              <line x1="336" y1="165" x2="326" y2="172" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <line x1="336" y1="179" x2="326" y2="172" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <line x1="331" y1="165" x2="331" y2="179" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <!-- one-mark at orders right -->
              <line x1="178" y1="247" x2="178" y2="261" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.6"/>
              <!-- FK-missing warning label -->
              <rect x="196" y="238" width="68" height="14" rx="3" fill="#fff3e8"/>
              <text x="230" y="249" text-anchor="middle" font-size="7.5" font-weight="700"
                    fill="#c2570a" font-family="sans-serif">⚠ FK missing</text>

              <!-- ── products (1) ──< order_items (many): horizontal ── -->
              <!-- products left edge → order_items right edge -->
              <line x1="618" y1="172" x2="544" y2="172" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <line x1="544" y1="172" x2="484" y2="172" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <!-- crow's foot at order_items right (many) -->
              <line x1="484" y1="165" x2="494" y2="172" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <line x1="484" y1="179" x2="494" y2="172" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <line x1="489" y1="165" x2="489" y2="179" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>
              <!-- one-mark at products left -->
              <line x1="618" y1="165" x2="618" y2="179" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.55"/>

              <!-- ── orders (1) ──< payments (many): right-routed ── -->
              <line x1="178" y1="295" x2="540" y2="295" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <line x1="540" y1="295" x2="540" y2="259" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <line x1="540" y1="259" x2="618" y2="259" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <!-- crow's foot at payments (many) -->
              <line x1="618" y1="252" x2="608" y2="259" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <line x1="618" y1="266" x2="608" y2="259" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <line x1="613" y1="252" x2="613" y2="266" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>
              <!-- one-mark at orders -->
              <line x1="178" y1="288" x2="178" y2="302" stroke="#1B6CA8" stroke-width="1.5" stroke-opacity="0.5"/>

              <!-- ═══════════════════════════════════════════════
                   TABLE CARDS
              ═══════════════════════════════════════════════ -->

              <!-- ── TABLE: users (30,30) 148×118 ── -->
              <g filter="url(#cardShadow)">
                <rect x="30" y="30" width="148" height="118" rx="7" fill="#ffffff" stroke="#c8ddef" stroke-width="1.2"/>
              </g>
              <!-- header -->
              <rect x="30" y="30" width="148" height="26" rx="7" fill="url(#hdrNormal)"/>
              <rect x="30" y="44" width="148" height="12" fill="url(#hdrNormal)"/>
              <text x="104" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">users</text>
              <!-- divider -->
              <line x1="30" y1="56" x2="178" y2="56" stroke="#dde8f5" stroke-width="1"/>
              <!-- rows -->
              <text x="42" y="69"  font-size="8.5" fill="#f59e0b" font-family="'JetBrains Mono',monospace" font-weight="700">PK</text>
              <text x="58" y="69"  font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">user_id</text>
              <text x="148" y="69" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="30" y1="74" x2="178" y2="74" stroke="#f0f5fb" stroke-width="1"/>
              <text x="42" y="85"  font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">email</text>
              <text x="148" y="85" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">TEXT</text>

              <line x1="30" y1="90" x2="178" y2="90" stroke="#f0f5fb" stroke-width="1"/>
              <text x="42" y="101" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">name</text>
              <text x="148" y="101" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">TEXT</text>

              <line x1="30" y1="106" x2="178" y2="106" stroke="#f0f5fb" stroke-width="1"/>
              <text x="42" y="117" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">created_at</text>
              <text x="148" y="117" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">TS</text>

              <line x1="30" y1="122" x2="178" y2="122" stroke="#f0f5fb" stroke-width="1"/>
              <text x="42" y="133" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">status</text>
              <text x="148" y="133" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">ENUM</text>

              <!-- ── TABLE: orders (30,200) 148×108 ── WARN header ── -->
              <g filter="url(#cardShadow)">
                <rect x="30" y="200" width="148" height="108" rx="7" fill="#fffaf7" stroke="#f5c6a0" stroke-width="1.5"/>
              </g>
              <rect x="30" y="200" width="148" height="26" rx="7" fill="url(#hdrWarn)"/>
              <rect x="30" y="214" width="148" height="12" fill="url(#hdrWarn)"/>
              <text x="104" y="217" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">orders</text>
              <line x1="30" y1="226" x2="178" y2="226" stroke="#f5c6a0" stroke-width="1"/>

              <text x="42" y="239" font-size="8.5" fill="#f59e0b" font-family="'JetBrains Mono',monospace" font-weight="700">PK</text>
              <text x="58" y="239" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">order_id</text>
              <text x="148" y="239" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="30" y1="244" x2="178" y2="244" stroke="#fdf0e8" stroke-width="1"/>
              <!-- FK missing — highlighted red -->
              <text x="42" y="256" font-size="8.5" fill="#ef4444" font-family="'JetBrains Mono',monospace" font-weight="700">FK?</text>
              <text x="62" y="256" font-size="8.5" fill="#ef4444" font-family="'JetBrains Mono',monospace">customer_id</text>
              <text x="148" y="256" text-anchor="end" font-size="7.5" fill="#ef4444" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="30" y1="261" x2="178" y2="261" stroke="#fdf0e8" stroke-width="1"/>
              <text x="42" y="272" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">total</text>
              <text x="148" y="272" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">DECIMAL</text>

              <line x1="30" y1="277" x2="178" y2="277" stroke="#fdf0e8" stroke-width="1"/>
              <text x="42" y="288" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">status</text>
              <text x="148" y="288" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">ENUM</text>

              <!-- ── TABLE: order_items (336,108) 148×128 ── -->
              <g filter="url(#cardShadow)">
                <rect x="336" y="108" width="148" height="128" rx="7" fill="#ffffff" stroke="#c8ddef" stroke-width="1.2"/>
              </g>
              <rect x="336" y="108" width="148" height="26" rx="7" fill="url(#hdrNormal)"/>
              <rect x="336" y="122" width="148" height="12" fill="url(#hdrNormal)"/>
              <text x="410" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">order_items</text>
              <line x1="336" y1="134" x2="484" y2="134" stroke="#dde8f5" stroke-width="1"/>

              <text x="348" y="147" font-size="8.5" fill="#f59e0b" font-family="'JetBrains Mono',monospace" font-weight="700">PK</text>
              <text x="364" y="147" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">item_id</text>
              <text x="474" y="147" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="336" y1="152" x2="484" y2="152" stroke="#f0f5fb" stroke-width="1"/>
              <text x="348" y="163" font-size="8.5" fill="#1B6CA8" font-family="'JetBrains Mono',monospace" font-weight="600">FK</text>
              <text x="364" y="163" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">order_id</text>
              <text x="474" y="163" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="336" y1="168" x2="484" y2="168" stroke="#f0f5fb" stroke-width="1"/>
              <text x="348" y="179" font-size="8.5" fill="#1B6CA8" font-family="'JetBrains Mono',monospace" font-weight="600">FK</text>
              <text x="364" y="179" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">product_id</text>
              <text x="474" y="179" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="336" y1="184" x2="484" y2="184" stroke="#f0f5fb" stroke-width="1"/>
              <text x="348" y="195" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">qty</text>
              <text x="474" y="195" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="336" y1="200" x2="484" y2="200" stroke="#f0f5fb" stroke-width="1"/>
              <text x="348" y="211" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">unit_price</text>
              <text x="474" y="211" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">DECIMAL</text>

              <line x1="336" y1="216" x2="484" y2="216" stroke="#f0f5fb" stroke-width="1"/>
              <text x="348" y="227" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">discount</text>
              <text x="474" y="227" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">DECIMAL</text>

              <!-- ── TABLE: products (618,30) 158×128 ── -->
              <g filter="url(#cardShadow)">
                <rect x="618" y="30" width="168" height="128" rx="7" fill="#ffffff" stroke="#c8ddef" stroke-width="1.2"/>
              </g>
              <rect x="618" y="30" width="168" height="26" rx="7" fill="url(#hdrNormal)"/>
              <rect x="618" y="44" width="168" height="12" fill="url(#hdrNormal)"/>
              <text x="702" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">products</text>
              <line x1="618" y1="56" x2="786" y2="56" stroke="#dde8f5" stroke-width="1"/>

              <text x="630" y="69"  font-size="8.5" fill="#f59e0b" font-family="'JetBrains Mono',monospace" font-weight="700">PK</text>
              <text x="646" y="69"  font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">product_id</text>
              <text x="776" y="69"  text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="618" y1="74" x2="786" y2="74" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="85"  font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">name</text>
              <text x="776" y="85"  text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">TEXT</text>

              <line x1="618" y1="90" x2="786" y2="90" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="101" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">sku</text>
              <text x="776" y="101" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">VARCHAR</text>

              <line x1="618" y1="106" x2="786" y2="106" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="117" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">price</text>
              <text x="776" y="117" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">DECIMAL</text>

              <line x1="618" y1="122" x2="786" y2="122" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="133" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">stock_qty</text>
              <text x="776" y="133" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <!-- ── TABLE: payments (618,210) 168×98 ── -->
              <g filter="url(#cardShadow)">
                <rect x="618" y="210" width="168" height="98" rx="7" fill="#ffffff" stroke="#c8ddef" stroke-width="1.2"/>
              </g>
              <rect x="618" y="210" width="168" height="26" rx="7" fill="url(#hdrNormal)"/>
              <rect x="618" y="224" width="168" height="12" fill="url(#hdrNormal)"/>
              <text x="702" y="227" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">payments</text>
              <line x1="618" y1="236" x2="786" y2="236" stroke="#dde8f5" stroke-width="1"/>

              <text x="630" y="249" font-size="8.5" fill="#f59e0b" font-family="'JetBrains Mono',monospace" font-weight="700">PK</text>
              <text x="646" y="249" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">payment_id</text>
              <text x="776" y="249" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="618" y1="254" x2="786" y2="254" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="265" font-size="8.5" fill="#1B6CA8" font-family="'JetBrains Mono',monospace" font-weight="600">FK</text>
              <text x="646" y="265" font-size="8.5" fill="#02203E" font-family="'JetBrains Mono',monospace">order_id</text>
              <text x="776" y="265" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">INT</text>

              <line x1="618" y1="270" x2="786" y2="270" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="281" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">amount</text>
              <text x="776" y="281" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">DECIMAL</text>

              <line x1="618" y1="286" x2="786" y2="286" stroke="#f0f5fb" stroke-width="1"/>
              <text x="630" y="297" font-size="8.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">method</text>
              <text x="776" y="297" text-anchor="end" font-size="7.5" fill="#94a3b8" font-family="'JetBrains Mono',monospace">VARCHAR</text>

              <!-- ═══════════════════════════════════════════════
                   MAGNIFIER GLASS — drifts between tables via JS
                   Visits: users → order_items → products → orders (warn) → payments → loop
              ═══════════════════════════════════════════════ -->
              <g id="erd-mag" filter="url(#magGlow)" opacity="0.92">
                <!-- lens -->
                <circle id="mag-lens" cx="104" cy="89" r="36" fill="rgba(219,237,252,0.45)"
                        stroke="#1B6CA8" stroke-width="2.2"/>
                <!-- lens glare -->
                <circle cx="0" cy="0" r="10" fill="rgba(255,255,255,0.35)" id="mag-glare"/>
                <!-- crosshair -->
                <line id="mag-ch-h" x1="0" y1="0" x2="0" y2="0" stroke="#1B6CA8" stroke-width="1" stroke-opacity="0.5"/>
                <line id="mag-ch-v" x1="0" y1="0" x2="0" y2="0" stroke="#1B6CA8" stroke-width="1" stroke-opacity="0.5"/>
                <!-- handle -->
                <line id="mag-handle" x1="0" y1="0" x2="0" y2="0"
                      stroke="#1B6CA8" stroke-width="3" stroke-linecap="round" stroke-opacity="0.8"/>
              </g>

            </svg>
          </div>
          <style>
            @keyframes scanBar { 0%{width:32%} 100%{width:46%} }
          </style>
          <script>
          (function(){
            // Magnifier visits: [cx, cy] centre of each table card to inspect
            var stops = [
              {x:104, y:89,  label:'users'},
              {x:410, y:172, label:'order_items'},
              {x:702, y:94,  label:'products'},
              {x:104, y:254, label:'orders'},
              {x:702, y:259, label:'payments'},
            ];
            var cur = 0, next = 1;
            var cx = stops[0].x, cy = stops[0].y;
            var tx = cx, ty = cy;
            var progress = 0;
            var DWELL = 90;   // frames to linger on each table
            var TRAVEL = 60;  // frames to travel between tables
            var phase = 'dwell', frameCount = 0;

            // ── Stop flag: animation halts after 30 seconds ──
            var stopped = false;
            setTimeout(function(){
              stopped = true;
              // Freeze progress bar — read its current rendered width then lock it
              var bar = document.getElementById('scan-bar');
              if(bar){
                var computed = window.getComputedStyle(bar);
                var w = computed.width;
                bar.style.animation = 'none';
                bar.style.transition = 'width 1.2s ease, background 0.8s ease';
                bar.style.width = '100%';
                bar.style.background = 'linear-gradient(90deg,#16a34a,#4ade80)';
              }
              // Grey out the live indicator dot
              var dot = document.getElementById('scan-dot');
              if(dot){
                dot.style.background = '#94a3b8';
                dot.style.boxShadow = 'none';
              }
              // Update the label to "Scan complete"
              var lbl = document.getElementById('scan-label');
              if(lbl) lbl.textContent = 'SCAN COMPLETE · SaaS Production DB';
              // Update progress text
              var pct = document.getElementById('scan-pct');
              if(pct){ pct.textContent = '100% complete'; pct.style.color = '#16a34a'; }
            }, 30000);

            function easeInOut(t){ return t<0.5 ? 2*t*t : -1+(4-2*t)*t; }

            function updateMag(x, y){
              var R = 36;
              var svg = document.getElementById('erd-svg');
              if(!svg) return;
              var lens  = document.getElementById('mag-lens');
              var glare = document.getElementById('mag-glare');
              var chh   = document.getElementById('mag-ch-h');
              var chv   = document.getElementById('mag-ch-v');
              var hand  = document.getElementById('mag-handle');
              if(!lens) return;
              lens.setAttribute('cx', x);
              lens.setAttribute('cy', y);
              glare.setAttribute('cx', x - R*0.3);
              glare.setAttribute('cy', y - R*0.3);
              chh.setAttribute('x1', x - R + 4); chh.setAttribute('y1', y);
              chh.setAttribute('x2', x + R - 4); chh.setAttribute('y2', y);
              chv.setAttribute('x1', x); chv.setAttribute('y1', y - R + 4);
              chv.setAttribute('x2', x); chv.setAttribute('y2', y + R - 4);
              var hx1 = x + R*0.68, hy1 = y + R*0.68;
              var hx2 = x + R*1.28, hy2 = y + R*1.28;
              hand.setAttribute('x1', hx1); hand.setAttribute('y1', hy1);
              hand.setAttribute('x2', hx2); hand.setAttribute('y2', hy2);
            }

            function tick(){
              // Stop the RAF loop after 30 s
              if(stopped) return;
              if(phase === 'dwell'){
                frameCount++;
                if(frameCount >= DWELL){
                  phase = 'travel'; frameCount = 0; progress = 0;
                  next = (cur + 1) % stops.length;
                }
              } else {
                progress += 1/TRAVEL;
                if(progress >= 1){
                  progress = 1; cur = next;
                  cx = stops[cur].x; cy = stops[cur].y;
                  phase = 'dwell'; frameCount = 0;
                } else {
                  var e = easeInOut(progress);
                  cx = stops[cur].x + (stops[next].x - stops[cur].x)*e;
                  cy = stops[cur].y + (stops[next].y - stops[cur].y)*e;
                }
              }
              updateMag(cx, cy);
              requestAnimationFrame(tick);
            }
            updateMag(cx, cy);
            requestAnimationFrame(tick);
          })();
          </script>

          <!-- ── findings strip below diagram ── -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:20px;" class="es-findings-row">
            <div style="background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.16);border-radius:10px;padding:12px 14px;display:flex;align-items:flex-start;gap:10px;">
              <i class="fas fa-exclamation-circle" style="color:#ef4444;font-size:0.85rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.72rem;font-weight:700;color:#c0392b;margin-bottom:2px;letter-spacing:0.03em;">CRITICAL · Schema</div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#374151;">Missing FK on <span style="color:#c0392b;font-weight:700;">orders.customer_id</span></div>
                <div style="font-size:0.66rem;color:#94a3b8;margin-top:3px;">Fix script ready · ~2 min</div>
              </div>
            </div>
            <div style="background:rgba(249,115,22,0.05);border:1px solid rgba(249,115,22,0.16);border-radius:10px;padding:12px 14px;display:flex;align-items:flex-start;gap:10px;">
              <i class="fas fa-exclamation-triangle" style="color:#f97316;font-size:0.85rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.72rem;font-weight:700;color:#c2570a;margin-bottom:2px;letter-spacing:0.03em;">WARNING · 2NF</div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#374151;">Redundant column in <span style="color:#c2570a;font-weight:700;">users</span></div>
                <div style="font-size:0.66rem;color:#94a3b8;margin-top:3px;">Normalisation refactor suggested</div>
              </div>
            </div>
            <div style="background:rgba(27,108,168,0.05);border:1px solid rgba(27,108,168,0.16);border-radius:10px;padding:12px 14px;display:flex;align-items:flex-start;gap:10px;">
              <i class="fas fa-search" style="color:#1B6CA8;font-size:0.85rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.72rem;font-weight:700;color:#1B6CA8;margin-bottom:2px;letter-spacing:0.03em;">INFO · Indexes</div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#374151;">12 missing FK indexes</div>
                <div style="font-size:0.66rem;color:#94a3b8;margin-top:3px;">AUTO-CREATE scripts queued</div>
              </div>
            </div>
          </div>

          <!-- progress bar -->
          <div style="margin-top:18px;">
            <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#94a3b8;margin-bottom:6px;">
              <span>Overall health scan</span><span style="color:#1B6CA8;font-weight:600;" id="scan-pct">38% complete</span>
            </div>
            <div style="height:5px;background:#e8f0f8;border-radius:10px;overflow:hidden;">
              <div id="scan-bar" style="width:38%;height:100%;background:linear-gradient(90deg,#1B6CA8,#6AAFD6);border-radius:10px;
                          animation:scanBar 3s ease-in-out infinite alternate;"></div>
            </div>
          </div>

        </div>
      </div><!-- /scan visualiser -->

      <!-- DB badges — below scan box -->
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:0 auto 40px;">
        <div class="es-db-badge"><i class="fas fa-database" style="color:var(--es-purple);"></i> SQL Server</div>
        <div class="es-db-badge"><i class="fas fa-database" style="color:var(--es-purple);"></i> MySQL</div>
        <div class="es-db-badge"><i class="fas fa-database" style="color:var(--es-purple);"></i> PostgreSQL</div>
      </div>

      <!-- ── SCAN DIMENSION PILLARS ── -->
      <div class="es-fade-up" style="animation-delay:0.3s;">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;max-width:900px;margin:0 auto;" class="es-hero-pillars">

          <div class="es-feature-card es-reveal" style="background:#fff;border:1px solid var(--es-border);border-radius:14px;padding:18px 16px;text-align:center;box-shadow:0 2px 12px rgba(2,32,62,0.05);">
            <div style="width:38px;height:38px;border-radius:10px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;">
              <i class="fas fa-sitemap" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">Schema &amp; Architecture</div>
            <div style="font-size:0.72rem;color:var(--es-gray);line-height:1.5;">FK constraints · normalization · index gaps</div>
          </div>

          <div class="es-feature-card es-reveal" style="background:#fff;border:1px solid var(--es-border);border-radius:14px;padding:18px 16px;text-align:center;box-shadow:0 2px 12px rgba(2,32,62,0.05);">
            <div style="width:38px;height:38px;border-radius:10px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;">
              <i class="fas fa-shield-alt" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">Security &amp; Compliance</div>
            <div style="font-size:0.72rem;color:var(--es-gray);line-height:1.5;">PII/PHI · SOC2 · encryption · audit trails</div>
          </div>

          <div class="es-feature-card es-reveal" style="background:#fff;border:1px solid var(--es-border);border-radius:14px;padding:18px 16px;text-align:center;box-shadow:0 2px 12px rgba(2,32,62,0.05);">
            <div style="width:38px;height:38px;border-radius:10px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;">
              <i class="fas fa-brain" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">AI Readiness</div>
            <div style="font-size:0.72rem;color:var(--es-gray);line-height:1.5;">Quality · completeness · vector-readiness</div>
          </div>

          <div class="es-feature-card es-reveal" style="background:#fff;border:1px solid var(--es-border);border-radius:14px;padding:18px 16px;text-align:center;box-shadow:0 2px 12px rgba(2,32,62,0.05);">
            <div style="width:38px;height:38px;border-radius:10px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;">
              <i class="fas fa-file-code" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">Auto-Fix Scripts</div>
            <div style="font-size:0.72rem;color:var(--es-gray);line-height:1.5;">SQL remediation · 90% faster resolution</div>
          </div>

        </div>
      </div><!-- /pillars -->

    </div><!-- /container -->
  </section>

  <style>
    @media (max-width: 720px) {
      .es-hero-pillars   { grid-template-columns: repeat(2,1fr) !important; }
      .es-findings-row   { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 480px) {
      .es-hero-pillars   { grid-template-columns: 1fr !important; }
    }
  </style>

  <!-- ============================================================ FOOTER -->

  <!-- eSapiens / Golden Section lineage band -->
  <div style="background:#f4f7fb;padding:28px 24px;border-top:1px solid #dde8f4;">
    <div style="max-width:820px;margin:0 auto;
                background:#ffffff;border:1px solid #dde8f4;
                border-radius:16px;padding:28px 36px;position:relative;overflow:hidden;
                box-shadow:0 2px 12px rgba(2,32,62,0.06);">
      <!-- left accent bar -->
      <div style="position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#f59e0b,#fbbf24);border-radius:16px 0 0 16px;"></div>
      <div style="position:relative;z-index:1;">
        <!-- icon + heading row -->
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
          <div style="width:38px;height:38px;border-radius:10px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2d7a4f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <!-- left tree -->
              <polygon points="4,16 7,8 10,16" fill="rgba(45,122,79,0.15)" stroke="#2d7a4f" stroke-width="1.4"/>
              <line x1="7" y1="16" x2="7" y2="19"/>
              <!-- center tree (tallest) -->
              <polygon points="8,17 12,5 16,17" fill="rgba(45,122,79,0.22)" stroke="#2d7a4f" stroke-width="1.5"/>
              <line x1="12" y1="17" x2="12" y2="20"/>
              <!-- right tree -->
              <polygon points="14,16 17,8 20,16" fill="rgba(45,122,79,0.15)" stroke="#2d7a4f" stroke-width="1.4"/>
              <line x1="17" y1="16" x2="17" y2="19"/>
              <!-- ground line -->
              <line x1="3" y1="20" x2="21" y2="20" stroke="#2d7a4f" stroke-width="1.3"/>
            </svg>
          </div>
          <h2 style="font-family:'Inter',sans-serif;font-size:1.55rem;font-weight:700;color:#02203E;line-height:1.2;margin:0;letter-spacing:-0.01em;">The Ecosystem</h2>
        </div>
        <!-- body text -->
        <p style="font-size:0.92rem;color:#2d4a62;line-height:1.75;margin:0 0 12px;display:flex;align-items:flex-start;gap:10px;">
          <i class="fas fa-database" style="color:#1B6CA8;font-size:0.82rem;margin-top:4px;flex-shrink:0;"></i>
          <span><strong style="color:#02203E;">ThunderScan</strong> is an AI Agent specialized in database evaluation and a sister AI Agent to the renowned <a href="https://arxiv.org/html/2507.09592v3" target="_blank" rel="noopener" style="color:#02203E;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(2,32,62,0.3);">THOR</a>. ThunderScan is designed for software architects, CTOs, and technology founders who need deep visibility into database design, integrity, and AI readiness.</span>
        </p>
        <p style="font-size:0.92rem;color:#2d4a62;line-height:1.75;margin:0 0 12px;display:flex;align-items:flex-start;gap:10px;">
          <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.82rem;margin-top:4px;flex-shrink:0;"></i>
          <span><strong style="color:#02203E;">THOR</strong> is an AI Agent specialized in understanding structured data (databases), enabling users to converse directly with their data. THOR primarily serves business users who have questions their existing reports or dashboards cannot answer.</span>
        </p>
        <p style="font-size:0.92rem;color:#2d4a62;line-height:1.75;margin:0 0 12px;display:flex;align-items:flex-start;gap:10px;">
          <i class="fas fa-robot" style="color:#1B6CA8;font-size:0.82rem;margin-top:4px;flex-shrink:0;"></i>
          <span>THOR and ThunderScan are AI Agents <em style="color:#64748b;font-style:normal;">(Sapiens)</em> built on the
          <a href="https://esapiens.ai" target="_blank" rel="noopener"
             style="color:#1B6CA8;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(27,108,168,0.3);">eSapiens.AI</a> platform.</span>
        </p>
        <p style="font-size:0.92rem;color:#64748b;line-height:1.75;margin:0;display:flex;align-items:flex-start;gap:10px;">
          <i class="fas fa-building" style="color:#64748b;font-size:0.82rem;margin-top:4px;flex-shrink:0;"></i>
          <span><a href="https://esapiens.ai" target="_blank" rel="noopener"
             style="color:#1B6CA8;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(27,108,168,0.3);">eSapiens.AI</a> is a vertical AI Agents platform affiliated with
          <a href="https://goldensection.com" target="_blank" rel="noopener"
             style="color:#1B6CA8;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(27,108,168,0.3);">Golden Section</a>, a B2B SaaS venture capital firm based in Houston, Texas. eSapiens is designed for organizations that require enterprise-grade, vertical AI Agent solutions.</span>
        </p>
      </div>
    </div>
  </div>

  <footer style="border-top:1px solid var(--es-border-soft);padding:40px 0;background:var(--es-white);">
    <div class="es-container">
      <div class="es-footer-inner">
        <div class="es-logo">
          <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:28px;width:auto;object-fit:contain;"
            onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
        </div>

        <div class="es-footer-links">
          <a href="/problem" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Problem</a>
          <a href="/problem#anti-patterns" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Scan</a>
          <a href="/solutions#how-it-works" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">How It Works</a>
          <a href="/solutions#security" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Security</a>
          <a href="/solutions#roi" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">ROI</a>
          <a href="/data-ai#ai-readiness" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">AI Readiness</a>
          <a href="/solutions#roadmap-report" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Implementation</a>
        </div>

        <span style="font-size:0.8rem;color:var(--es-gray);">© 2026 Thor ThunderScan</span>
      </div>

      <div class="es-divider" style="margin-bottom:20px;"></div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;">
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> SQL Server</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> MySQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> PostgreSQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-shield-alt" style="color:#16a34a;opacity:0.6;"></i> SOC2 Compliant</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-lock" style="color:var(--es-purple);opacity:0.5;"></i> TLS 1.3 Encrypted</span>
      </div>

    </div>
  </footer>

  <!-- Responsive grid fixes -->
  <style>
    @media (max-width: 900px) {
      .es-hero-grid, .es-2col-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .es-3col-grid { grid-template-columns: 1fr !important; }
      .es-4col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-steps-row { flex-direction: column !important; align-items: center !important; }
      .es-steps-row > div[style*="width:32px"] { display: none !important; }
      .roi-formula-grid { grid-template-columns: 1fr 1fr !important; }
    }
    @media (max-width: 540px) {
      .es-4col-grid { grid-template-columns: 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr !important; }
      .roi-formula-grid { grid-template-columns: 1fr !important; }
    }
  </style>

  <script>
    // Solutions dropdown — click label → go to #features; click chevron → open dropdown
    function toggleSolutions(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('solutions-toggle');
        const menu   = document.getElementById('solutions-menu');
        const isOpen = menu.classList.contains('open');
        closeDataAI();
        if (isOpen) {
          closeSolutions();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeSolutions() {
      document.getElementById('solutions-menu').classList.remove('open');
      document.getElementById('solutions-toggle').classList.remove('open');
    }
    // Data & AI dropdown — click label → go to #ai-readiness; click chevron → open dropdown
    function toggleDataAI(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('dataai-toggle');
        const menu   = document.getElementById('dataai-menu');
        const isOpen = menu.classList.contains('open');
        closeSolutions();
        if (isOpen) {
          closeDataAI();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeDataAI() {
      document.getElementById('dataai-menu').classList.remove('open');
      document.getElementById('dataai-toggle').classList.remove('open');
    }
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
      if (!document.getElementById('nav-solutions').contains(e.target)) closeSolutions();
      if (!document.getElementById('nav-dataai').contains(e.target))    closeDataAI();
    });

    // Tab switching
    function showTab(tab) {
      ['design','compliance','aiready'].forEach(t => {
        const panel = document.getElementById('panel-' + t);
        const btn   = document.getElementById('tab-' + t);
        if (t === tab) {
          panel.classList.remove('hidden');
          btn.classList.add('active');
        } else {
          panel.classList.add('hidden');
          btn.classList.remove('active');
        }
      });
    }

    // Scroll helper
    function scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // Mobile nav
    function toggleMobileMenu() {
      const m = document.getElementById('es-mobile-menu');
      m.classList.toggle('open');
    }

    // Form submission
    function handleForm(e) {
      e.preventDefault();
      document.getElementById('es-form').style.display = 'none';
      document.getElementById('es-success').classList.remove('hidden');
    }

    // Scroll-based card reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.es-card, .es-card-soft, .es-stat').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      io.observe(el);
    });

    // eSapiens-style scroll-reveal for .es-reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.es-reveal').forEach((el, i) => {
      // stagger siblings inside same parent
      const siblings = Array.from(el.parentElement.querySelectorAll('.es-reveal'));
      if (siblings.length > 1) {
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = (idx * 0.1) + 's';
      }
      revealObserver.observe(el);
    });

    // Nav scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.es-nav');
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 4px 24px rgba(2,32,62,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });

    // ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────────
    // Map: section id → which nav element to activate
    // 'solutions' means the Solutions dropdown toggle button
    const sectionNavMap = [
      { id: 'crisis',        nav: 'problem'   },
      { id: 'anti-patterns', nav: 'problem'   },
      { id: 'features',      nav: 'solutions' },
      { id: 'security',      nav: 'solutions' },
      { id: 'roi',           nav: 'solutions' },
      { id: 'ai-readiness',  nav: 'dataai'    },
      { id: 'schema-ai',     nav: 'dataai'    },
      { id: 'how-it-works',  nav: 'solutions' },
      { id: 'roadmap-report', nav: 'solutions' },
      { id: 'contact',       nav: ''          },
    ];

    function setActiveNav(navKey) {
      // Clear all active states
      document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.remove('active');
      document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.remove('active');
      document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.remove('active');
      // Set the active one
      if (navKey === 'problem')   document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.add('active');
      if (navKey === 'solutions') document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.add('active');
      if (navKey === 'dataai')    document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.add('active');
    }

    // Use IntersectionObserver to track which section is in view
    // rootMargin: top=-40% means a section activates when it reaches 40% from top
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const match = sectionNavMap.find(m => m.id === entry.target.id);
          if (match) setActiveNav(match.nav);
        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    // Observe all mapped sections
    sectionNavMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    // Also clear active state when at the very top (hero)
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setActiveNav('');
    }, { threshold: 0.3 });
    const heroEl = document.querySelector('.es-hero');
    if (heroEl) heroObserver.observe(heroEl);
  </script>
</body>
</body>
</html>`)
})

// ============================================================
// DATABASE PROBLEM PAGE  (/problem)
// ============================================================
app.get('/problem', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Database Problem — ThunderScan</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <style>
    /* ============================================================
       ESAPIENS-STYLE DESIGN SYSTEM
       Colors extracted from esapiens.ai source:
       - Background:    #FFFFFF (pure white)
       - Deep navy:     #02041D (primary text)
       - Mid gray:      #4D526C (secondary text)
       - Light blue:    #E0E8F5 (dividers / light bg)
       - Brand purple:  #1B6CA8 → #2D8CC4
       - Light purple:  #6AAFD6
       - Purple tint:   rgba(27,108,168,0.1)
       - Gold accent:   #E7BD73
       - Font:          Inter, Segoe UI
    ============================================================ */

    :root {
      --es-white:       #FFFFFF;
      --es-bg-soft:     #F0F6FB;
      --es-navy:        #02203E;
      --es-gray:        #4D526C;
      --es-light-blue:  #E0E8F5;
      --es-purple:      #1B6CA8;
      --es-purple-2:    #2D8CC4;
      --es-purple-light:#6AAFD6;
      --es-purple-tint: rgba(27,108,168,0.10);
      --es-purple-tint2:rgba(27,108,168,0.15);
      --es-gold:        #E7BD73;
      --es-border:      #E5E7EB;
      --es-border-soft: #E0E8F5;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
      background: var(--es-white);
      color: var(--es-navy);
      overflow-x: hidden;
      margin: 0;
      padding-top: 88px;
    }

    /* ---- TYPOGRAPHY ---- */
    .es-display {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.02em;
      color: var(--es-navy);
    }
    .es-h2 {
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.015em;
      color: var(--es-navy);
    }
    .es-h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--es-navy);
    }
    .es-body {
      font-size: 1rem;
      color: var(--es-gray);
      line-height: 1.7;
    }
    .es-small {
      font-size: 0.875rem;
      color: var(--es-gray);
      line-height: 1.6;
    }

    /* ---- PURPLE GRADIENT TEXT (eSapiens signature) ---- */
    .es-gradient-text {
      background: linear-gradient(135deg, #1B6CA8 0%, #6AAFD6 60%, #2D8CC4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Offset anchor scroll for fixed nav (88px + 8px buffer) */
    section[id], div[id] { scroll-margin-top: 96px; }

    /* ---- NAV ---- */
    .es-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--es-border-soft);
    }
    .es-nav-inner {
      max-width: 1140px; margin: 0 auto;
      padding: 0 32px;
      height: 88px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .es-logo {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none;
    }
    .es-logo-mark {
      width: 38px; height: 38px; border-radius: 10px;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .es-logo-text {
      font-size: 1.05rem; font-weight: 700;
      color: var(--es-navy);
    }
    .es-logo-text span { color: var(--es-purple); }
    .es-nav-links {
      display: flex; align-items: center; gap: 32px;
    }
    .es-nav-link {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      text-decoration: none;
      transition: color 0.2s;
      letter-spacing: -0.01em;
    }
    .es-nav-link:hover { color: var(--es-purple); }
    .es-nav-link.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }
    .es-nav-dropdown-toggle.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }

    /* ---- DROPDOWN NAV ---- */
    .es-nav-dropdown {
      position: relative;
      display: flex; align-items: center;
    }
    .es-nav-dropdown-toggle {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      cursor: pointer; padding: 4px 0;
      display: flex; align-items: center; gap: 5px;
      letter-spacing: -0.01em;
      transition: color 0.2s;
      font-family: inherit;
      text-decoration: none;
    }
    .es-nav-dropdown-toggle:hover,
    .es-nav-dropdown-toggle.open { color: var(--es-purple); }
    .es-nav-dropdown-toggle .chevron {
      font-size: 0.65rem; transition: transform 0.2s;
      color: var(--es-gray);
    }
    .es-nav-dropdown-toggle.open .chevron { transform: rotate(180deg); color: var(--es-purple); }
    .es-dropdown-menu {
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      position: fixed;
      background: #fff;
      border: 1px solid var(--es-border-soft);
      border-radius: 14px;
      padding: 8px;
      min-width: 210px;
      box-shadow: 0 16px 48px rgba(2,32,62,0.13);
      z-index: 9999;
      transition: opacity 0.15s, visibility 0.15s;
    }
    .es-dropdown-menu.open {
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
    }
    .es-dropdown-item {
      display: flex !important; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 9px;
      font-size: 0.92rem; font-weight: 600;
      color: var(--es-navy) !important; text-decoration: none !important;
      transition: background 0.15s, color 0.15s;
      white-space: nowrap;
    }
    .es-dropdown-item:hover { background: var(--es-purple-tint) !important; color: var(--es-purple) !important; }
    .es-dropdown-item i { font-size: 0.85rem; color: var(--es-purple); width: 16px; text-align: center; flex-shrink: 0; }
    .es-nav-cta-group {
      display: flex; align-items: center; gap: 12px;
    }

    /* ---- BUTTONS ---- */
    .es-btn-ghost {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      padding: 10px 20px; border-radius: 10px;
      cursor: pointer; transition: background 0.2s;
    }
    .es-btn-ghost:hover { background: var(--es-purple-tint); color: var(--es-purple); }

    .es-btn-primary {
      position: relative; overflow: hidden;
      font-size: 0.9rem; font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, #4a8c6a, #6aab84);
      border: none; border-radius: 10px;
      padding: 11px 24px; cursor: pointer;
      transition: opacity 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 20px rgba(74,140,106,0.28);
    }
    .es-btn-primary:hover {
      opacity: 0.92;
      box-shadow: 0 6px 28px rgba(74,140,106,0.38);
    }
    .es-btn-primary::after {
      content: '';
      position: absolute; inset: 0; border-radius: inherit;
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%);
      opacity: 0; transition: opacity 0.2s; pointer-events: none;
    }
    .es-btn-primary:hover::after { opacity: 1; }

    /* Hero CTA — green */
    .es-hero-cta {
      background: linear-gradient(135deg, #4a8c6a, #6aab84) !important;
      box-shadow: 0 4px 24px rgba(74,140,106,0.28) !important;
    }
    .es-hero-cta:hover {
      box-shadow: 0 6px 32px rgba(74,140,106,0.38) !important;
    }
    .es-hero-cta::after {
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%) !important;
    }

    .es-btn-outline {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-purple);
      background: none;
      border: 1.5px solid var(--es-purple);
      border-radius: 10px;
      padding: 10px 24px; cursor: pointer;
      transition: all 0.2s;
    }
    .es-btn-outline:hover {
      background: var(--es-purple-tint);
      box-shadow: 0 2px 14px rgba(27,108,168,0.2);
    }

    .es-btn-large {
      font-size: 1rem; font-weight: 700;
      padding: 14px 32px; border-radius: 12px;
    }

    /* ---- SECTION LABEL / PILL ---- */
    .es-pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-purple-tint);
      color: var(--es-purple);
      font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.04em; text-transform: uppercase;
      padding: 5px 14px; border-radius: 20px;
      border: 1px solid var(--es-purple-tint2);
      margin-bottom: 16px;
    }

    /* ---- CARDS ---- */
    .es-card {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 16px;
      padding: 28px;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .es-card:hover {
      border-color: rgba(27,108,168,0.3);
      box-shadow: 0 8px 40px rgba(27,108,168,0.08);
    }

    .es-card-soft {
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 16px;
      padding: 28px;
    }

    /* ---- FEATURE ICON BOX ---- */
    .es-icon-box {
      width: 52px; height: 52px; border-radius: 14px;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.15);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-bottom: 18px;
    }
    .es-icon-box i { color: var(--es-purple); font-size: 1.3rem; }

    /* ---- DIVIDER ---- */
    .es-divider {
      height: 1px; width: 100%;
      background: var(--es-border-soft);
    }

    /* ---- SECTIONS ---- */
    .es-section { padding: 96px 0; }
    .es-section-sm { padding: 64px 0; }
    .es-container { max-width: 1140px; margin: 0 auto; padding: 0 32px; }

    /* ---- HERO SPECIFIC ---- */
    .es-hero {
      min-height: 100vh; padding-top: 0;
      display: flex; align-items: center;
      position: relative; overflow: hidden;
    }
    .es-hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background:
        radial-gradient(ellipse 60% 50% at 80% 20%, rgba(27,108,168,0.06) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 10% 80%, rgba(27,108,168,0.04) 0%, transparent 60%),
        #fff;
    }

    /* ---- TERMINAL ---- */
    .es-terminal {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.2);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 24px 80px rgba(2,32,62,0.12);
    }
    .es-terminal-bar {
      background: #0c0e20;
      padding: 12px 18px;
      display: flex; align-items: center; gap: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .es-terminal-dot { width: 12px; height: 12px; border-radius: 50%; }
    .es-code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; line-height: 1.8; }
    .es-kw  { color: #6AAFD6; }
    .es-fn  { color: #7dcfff; }
    .es-str { color: #9ece6a; }
    .es-cmt { color: #565f89; font-style: italic; }
    .es-tbl { color: #f7768e; }
    .es-num { color: #ff9e64; }

    /* ---- SCORE GAUGE ---- */
    .es-gauge-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
    .es-gauge-text { position: absolute; text-align: center; }

    /* ---- ANALYSIS TABS ---- */
    .es-tabs { display: flex; gap: 4px; background: var(--es-bg-soft); padding: 4px; border-radius: 12px; border: 1px solid var(--es-border-soft); }
    .es-tab-btn {
      flex: 1; padding: 10px 16px; border-radius: 9px;
      font-size: 0.85rem; font-weight: 600;
      color: var(--es-gray);
      background: none; border: none; cursor: pointer;
      transition: all 0.2s; white-space: nowrap;
    }
    .es-tab-btn.active {
      background: var(--es-white);
      color: var(--es-purple);
      box-shadow: 0 2px 8px rgba(27,108,168,0.12);
    }

    /* ---- STEP BADGE ---- */
    .es-step-num {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      color: #fff; font-weight: 700; font-size: 1rem;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(27,108,168,0.3);
    }

    /* ---- PROCESS CONNECTOR ---- */
    .es-connector {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.3), rgba(106,175,214,0.3));
      margin: 0 8px; align-self: center; margin-top: -28px;
    }

    /* ---- TRUST BADGE ---- */
    .es-trust-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 50px; padding: 8px 18px;
      font-size: 0.82rem; font-weight: 600; color: var(--es-gray);
      box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .es-trust-badge .dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }

    /* ---- TIMELINE ---- */
    .es-timeline-line {
      position: absolute; left: 19px; top: 44px;
      width: 2px; bottom: 0;
      background: linear-gradient(to bottom, var(--es-purple), transparent);
    }

    /* ---- SECURITY FLOW ---- */
    .es-flow-node {
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .es-flow-icon {
      width: 60px; height: 60px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 2px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
    }
    .es-flow-icon i { color: var(--es-purple); font-size: 1.4rem; }
    .es-flow-arrow {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    }
    .es-flow-line {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.2), rgba(27,108,168,0.5), rgba(27,108,168,0.2));
      width: 100%;
    }

    /* ---- STAT CARD ---- */
    .es-stat {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 14px; padding: 24px;
      transition: all 0.2s;
    }
    .es-stat:hover {
      border-color: rgba(27,108,168,0.25);
      box-shadow: 0 4px 20px rgba(27,108,168,0.07);
    }

    /* ---- PROGRESS BAR ---- */
    .es-bar { height: 6px; background: var(--es-light-blue); border-radius: 10px; overflow: hidden; }
    .es-bar-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #1B6CA8, #6AAFD6); }

    /* ---- MOBILE NAV ---- */
    #es-mobile-menu { display: none; }
    #es-mobile-menu.open { display: block; }

    /* ---- ANIMATIONS ---- */
    @keyframes es-fade-up {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .es-fade-up { animation: es-fade-up 0.6s ease forwards; }

    /* eSapiens-inspired: scroll-reveal (hidden until IntersectionObserver fires) */
    .es-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s cubic-bezier(.2,.8,.2,1), transform 0.6s cubic-bezier(.2,.8,.2,1);
    }
    .es-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .es-reveal-delay-1 { transition-delay: 0.1s; }
    .es-reveal-delay-2 { transition-delay: 0.2s; }
    .es-reveal-delay-3 { transition-delay: 0.3s; }

    /* eSapiens feature-card hover: lift + border glow */
    .es-feature-card {
      transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
    }
    .es-feature-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 32px rgba(27,108,168,0.14);
      border-color: rgba(27,108,168,0.45);
    }
    .es-feature-card img {
      transition: transform .32s ease, filter .32s ease;
    }
    .es-feature-card:hover img {
      transform: scale(1.025);
      filter: brightness(1.04);
    }

    /* eSapiens hero-cta: radial-glow on hover */
    .es-hero-cta {
      position: relative;
      overflow: hidden;
      transition: transform .28s ease, box-shadow .28s ease, filter .28s ease;
    }
    .es-hero-cta::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(circle, rgba(27,108,168,0.18) 0%, transparent 70%);
      transform: scale(0); opacity: 0;
      transition: transform .4s ease, opacity .4s ease;
      border-radius: inherit;
    }
    .es-hero-cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 12px 32px rgba(27,108,168,0.28); filter: brightness(1.05); }
    .es-hero-cta:hover::before { transform: scale(1.2); opacity: 1; }
    .es-hero-cta:active { transform: translateY(0) scale(1); }

    /* eSapiens glint-sweep shimmer on images */
    @keyframes es-glint { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .es-img-glint { position: relative; overflow: hidden; }
    .es-img-glint::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
      transform: translateX(-100%);
      animation: es-glint 3.5s ease-in-out infinite;
    }

    /* eSapiens hero-bounce-in entrance */
    @keyframes es-bounce-in {
      0%  { transform: translateY(20px) scale(0.8); opacity: 0; }
      100%{ transform: translateY(0)    scale(1);   opacity: 1; }
    }
    .es-bounce-in { animation: es-bounce-in .6s cubic-bezier(.68,-.55,.265,1.55) forwards; }

    @keyframes es-pulse-soft {
      0%,100% { box-shadow: 0 4px 20px rgba(27,108,168,0.3); }
      50%      { box-shadow: 0 4px 32px rgba(27,108,168,0.55); }
    }
    .es-pulse { animation: es-pulse-soft 2.5s infinite; }

    @keyframes es-float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    .es-float { animation: es-float 3s ease-in-out infinite; }

    /* ---- SCROLLBAR ---- */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f0f0f8; }
    ::-webkit-scrollbar-thumb { background: rgba(27,108,168,0.3); border-radius: 4px; }

    /* ---- CODE BLOCK ---- */
    .es-code-block {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.15);
      border-radius: 12px; padding: 20px 22px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem; line-height: 1.8;
      overflow-x: auto; color: #c9d1d9;
    }

    /* ---- CHECK LIST ---- */
    .es-check-item {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.9rem; color: var(--es-gray); margin-bottom: 10px;
    }
    .es-check-item .check-icon {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-top: 2px;
    }
    .es-check-item .check-icon i { color: var(--es-purple); font-size: 0.6rem; }

    /* ---- DB BADGE ---- */
    .es-db-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 8px; padding: 7px 14px;
      font-size: 0.82rem; font-weight: 600;
      color: var(--es-gray);
    }

    /* ---- SECTION ALT BG ---- */
    .es-bg-soft { background: var(--es-bg-soft); }
    .es-bg-navy { background: var(--es-navy); }

    /* Responsive */
    @media (max-width: 768px) {
      .es-container { padding: 0 20px; }
      .es-section { padding: 64px 0; }
      .es-nav-links, .es-nav-cta-group { display: none; }
      #es-hamburger { display: block; }
    }

    /* ---- FOOTER ---- */
    .es-footer-inner {
      display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between;
      gap: 20px; margin-bottom: 28px;
    }
    .es-footer-links {
      display: flex; gap: 24px; flex-wrap: wrap;
    }
    @media (max-width: 768px) {
      .es-footer-inner {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 16px !important;
      }
      .es-footer-links {
        gap: 12px 20px !important;
      }
    }
    @media (max-width: 480px) {
      .es-footer-links {
        flex-direction: column !important;
        gap: 10px !important;
      }
    }
    @media (min-width: 769px) {
      #es-hamburger { display: none; }
    }
  
    @media (max-width: 768px) {
      .es-hero-inner { padding: 48px 20px 40px; }
      .es-hero h1 { font-size: clamp(1.9rem, 7vw, 2.5rem) !important; }
      .es-hero-eyebrow { font-size: 0.72rem !important; }
      .es-terminal { font-size: 0.78rem; max-width: 100%; }
      .es-tabs { overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; }
      .es-tab { white-space: nowrap; font-size: 0.78rem; padding: 8px 14px; }
      .es-tab-panel { padding: 24px 16px; }
      .es-steps-list { padding-left: 0; }
      .es-flow { overflow-x: auto; padding-bottom: 12px; }
      .es-section-title { font-size: clamp(1.4rem, 5vw, 1.8rem) !important; }
      .es-card { padding: 20px 16px; }
      .es-icon-box { width: 42px; height: 42px; }
    }
    @media (max-width: 480px) {
      .es-hero h1 { font-size: 1.7rem !important; }
      .es-hero-sub { font-size: 0.95rem !important; }
      .es-cta-group { flex-direction: column; align-items: stretch; gap: 10px; }
      .es-cta-primary, .es-cta-secondary { text-align: center; justify-content: center; }
    }
  </style>
</head>
<body>

  <!-- ============================================================ NAV -->
  <nav class="es-nav">
    <div class="es-nav-inner">
      <!-- Logo -->
      <a href="/" class="es-logo">
        <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:58px;width:auto;object-fit:contain;"
          onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
      </a>

      <!-- Links -->
      <div class="es-nav-links">
        <a href="/problem" class="es-nav-link" id="nav-link-problem">Database Problem</a>
        <!-- Solutions dropdown -->
        <div class="es-nav-dropdown" id="nav-solutions">
          <a href="/solutions" class="es-nav-dropdown-toggle" id="solutions-toggle" data-nav="solutions" onclick="toggleSolutions(event)">
            Solutions <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="solutions-menu">
            <a href="/solutions#how-it-works" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-cogs"></i>How It Works</a>
            <a href="/solutions#features" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-project-diagram"></i>Database Scan</a>
            <a href="/solutions#security" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-shield-alt"></i>Security</a>
            <a href="/solutions#roi" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-chart-line"></i>ROI</a>
            <a href="/solutions#roadmap-report" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-map"></i>Implementation</a>
          </div>
        </div>
        <!-- Data & AI dropdown -->
        <div class="es-nav-dropdown" id="nav-dataai">
          <a href="/data-ai" class="es-nav-dropdown-toggle" id="dataai-toggle" data-nav="dataai" onclick="toggleDataAI(event)">
            Data &amp; AI <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="dataai-menu">
            <a href="/data-ai#ai-readiness" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-brain"></i>AI Readiness</a>
            <a href="/data-ai#schema-ai" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
          </div>
        </div>
        <!-- Thesis link -->
        <a href="/thesis-ai-wineskins" class="es-nav-link" id="nav-link-thesis">Thesis</a>
      </div>

      <!-- CTA -->
      <div class="es-nav-cta-group">
        <a href="/app/login" class="es-btn-ghost" style="text-decoration:none;">Sign In</a>
        <a href="/app/login" class="es-btn-primary" style="text-decoration:none;">Scan Now</a>
      </div>

      <!-- Mobile hamburger -->
      <button id="es-hamburger" onclick="toggleMobileMenu()" style="background:none;border:none;cursor:pointer;padding:8px;">
        <i class="fas fa-bars" style="color:var(--es-navy);font-size:1.25rem;"></i>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <div id="es-mobile-menu" style="background:#fff;border-top:1px solid var(--es-border-soft);padding:16px 20px;">
      <div style="display:flex;flex-direction:column;gap:4px;">
        <a href="/problem" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Database Problem</a>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Solutions</div>
          <a href="/solutions#how-it-works" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-cogs"></i>How It Works</a>
          <a href="/solutions#features" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-project-diagram"></i>Database Scan</a>
          <a href="/solutions#security" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-shield-alt"></i>Security</a>
          <a href="/solutions#roi" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-chart-line"></i>ROI</a>
          <a href="/solutions#roadmap-report" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-map"></i>Implementation</a>
        </div>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Data &amp; AI</div>
          <a href="/data-ai#ai-readiness" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-brain"></i>AI Readiness</a>
          <a href="/data-ai#schema-ai" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
        </div>
        <a href="/thesis-ai-wineskins" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Thesis</a>
        <a href="/app/login" class="es-btn-primary es-btn-large" style="width:100%;margin-top:12px;display:block;text-align:center;text-decoration:none;" onclick="toggleMobileMenu()">Scan Now</a>
      </div>
    </div>
  </nav>

  <!-- ============================================================ PROBLEM HERO -->
  <section style="position:relative;overflow:hidden;background:#fdf8f7;border-bottom:1px solid #dde8f4;padding:0;">

    <!-- dot-grid background -->
    <div style="position:absolute;inset:0;pointer-events:none;z-index:0;background-image:radial-gradient(circle,#c8d8ea 1px,transparent 1px);background-size:28px 28px;opacity:0.45;"></div>
    <!-- left colour accent strip — red for danger/problem tone -->
    <div style="position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#ef4444 0%,#f87171 50%,#fca5a5 100%);z-index:2;"></div>
    <!-- top-right warm blush blob -->
    <div style="position:absolute;top:-80px;right:-80px;width:480px;height:480px;background:radial-gradient(circle,rgba(239,68,68,0.10) 0%,rgba(251,146,60,0.05) 45%,transparent 70%);pointer-events:none;z-index:0;border-radius:50%;"></div>
    <!-- bottom-left cool slate wash -->
    <div style="position:absolute;bottom:-60px;left:20px;width:340px;height:340px;background:radial-gradient(circle,rgba(27,108,168,0.07) 0%,transparent 65%);pointer-events:none;z-index:0;border-radius:50%;"></div>
    <!-- mid-right subtle warm streak -->
    <div style="position:absolute;top:30%;right:8%;width:180px;height:180px;background:radial-gradient(circle,rgba(239,68,68,0.06) 0%,transparent 70%);pointer-events:none;z-index:0;"></div>

    <div style="max-width:1140px;margin:0 auto;padding:52px 52px 40px 64px;position:relative;z-index:1;display:grid;grid-template-columns:1fr 340px;gap:48px;align-items:center;" class="prob-hero-inner">

      <!-- LEFT: text -->
      <div>
        <!-- eyebrow -->
        <div style="display:inline-flex;align-items:center;gap:7px;background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.2);border-radius:6px;padding:4px 12px;margin-bottom:22px;">
          <span style="width:6px;height:6px;background:#ef4444;border-radius:50%;display:inline-block;"></span>
          <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ef4444;">The Database Problem</span>
        </div>

        <!-- headline -->
        <h1 style="font-size:clamp(1.85rem,3.2vw,2.8rem);font-weight:800;line-height:1.12;letter-spacing:-0.025em;color:#02203E;margin:0 0 16px;">
          Your database is failing.<br>
          <em style="font-style:normal;background:linear-gradient(135deg,#ef4444 0%,#1B6CA8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">You just don't know it yet.</em>
        </h1>

        <!-- sub -->
        <p style="font-size:1.15rem;color:#344a5e;line-height:1.85;max-width:560px;margin:0 0 20px;">
          Engineering teams discover database problems at the
          <strong style="color:#ef4444;font-weight:700;">worst possible moment</strong>
          — during a <strong style="color:#02203E;">security audit</strong>, a <strong style="color:#02203E;">failed AI pilot</strong>, or a <strong style="color:#02203E;">$500K scale refactor</strong>.
          By then, fixing costs
          <mark style="background:linear-gradient(120deg,rgba(239,68,68,0.12) 0%,rgba(239,68,68,0.06) 100%);border-radius:3px;padding:1px 4px;color:#02203E;font-weight:700;">5–10× what prevention would have cost.</mark>
        </p>

        <!-- key insight tag -->
        <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.18);border-radius:8px;padding:8px 14px;">
          <i class="fas fa-exclamation-circle" style="color:#ef4444;font-size:0.85rem;"></i>
          <span style="font-size:0.82rem;font-weight:600;color:#02203E;">ThunderScan catches these problems <em style="font-style:normal;color:#ef4444;">before</em> they become a crisis</span>
        </div>

      </div>

      <!-- RIGHT: discovery moment + cost panel -->
      <div style="background:#f8fbff;border:1px solid #dde8f4;border-radius:14px;padding:24px 22px;">
        <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:#7a90a8;margin-bottom:16px;">When Teams Discover the Problem</div>

        <!-- moment 1 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(239,68,68,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-search" style="color:#ef4444;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Security Audit</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">PII exposure, SOC2 gaps found — remediation takes 3–6 months</div>
          </div>
        </div>

        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,rgba(239,68,68,0.4),rgba(27,108,168,0.4));margin-bottom:14px;"></div>

        <!-- moment 2 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(27,108,168,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-robot" style="color:#1B6CA8;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Failed AI Pilot</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">Dirty, inconsistent data breaks training — 2–3 yr AI roadmap delay</div>
          </div>
        </div>

        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,rgba(27,108,168,0.4),rgba(239,68,68,0.6));margin-bottom:14px;"></div>

        <a href="/app/login"
           style="display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#1B6CA8,#2D8CC4);color:#fff;font-size:0.88rem;font-weight:700;padding:11px 20px;border-radius:9px;text-decoration:none;">
          <i class="fas fa-search" style="font-size:0.8rem;"></i>
          Diagnose My Database Now
        </a>
      </div>

    </div>
    <style>
      @media(max-width:700px){
        .prob-hero-inner { grid-template-columns:1fr !important; padding:44px 24px 36px 32px !important; gap:28px !important; }
      }
    </style>
  </section>
\n  <!-- hero → content separator -->
  <div style="background:linear-gradient(90deg,#f0f6fb 0%,#e8f2f8 50%,#f0f6fb 100%);border-bottom:1px solid #dde8f4;padding:14px 0;">
    <div style="max-width:1140px;margin:0 auto;padding:0 64px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;" class="es-sep-bar-inner">
      <div style="display:flex;align-items:center;gap:28px;flex-wrap:wrap;">
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-database" style="color:#1B6CA8;"></i> SQL Server · MySQL · PostgreSQL · Oracle</span>
        <span style="width:1px;height:16px;background:#dde8f4;display:inline-block;"></span>
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-lock" style="color:#16a34a;"></i> Read-only · Zero data retained</span>
      </div>
      <a href="/app/login" style="font-size:0.8rem;font-weight:700;color:#1B6CA8;text-decoration:none;display:flex;align-items:center;gap:5px;">Diagnose My Database <i class="fas fa-arrow-right" style="font-size:0.7rem;"></i></a>
    </div>
  </div>

  <!-- ============================================================ MEET THOR / CORE CAPABILITIES -->
  <section id="anti-patterns" class="es-section" style="padding-top:40px;">
    <div class="es-container">
      <div style="text-align:center;max-width:640px;margin:0 auto 56px;">
        <div class="es-pill"><i class="fas fa-bug"></i> Schema Anti-Patterns</div>
        <h2 class="es-h2" style="margin-bottom:16px;">6 Database Critical Failure</h2>
        <p class="es-body">These six architectural anti-patterns are the most common — and most damaging — patterns in production databases. Industry data shows <strong style="color:var(--es-navy);">51% of teams now use AI for schema design</strong>, yet rapid AI-driven schema changes are outpacing review and testing — making these patterns <em>more</em> common, not less.</p>
        <!-- Mini stat bar -->
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:22px;">
          <div style="background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.15);border-radius:20px;padding:5px 14px;font-size:0.78rem;font-weight:600;color:#ef4444;"><i class="fas fa-times-circle" style="margin-right:5px;"></i>No FK constraints → orphaned data</div>
          <div style="background:rgba(249,115,22,0.07);border:1px solid rgba(249,115,22,0.15);border-radius:20px;padding:5px 14px;font-size:0.78rem;font-weight:600;color:#f97316;"><i class="fas fa-exclamation-triangle" style="margin-right:5px;"></i>2,000–3,000 DB schemas drifting silently</div>
          <div style="background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.2);border-radius:20px;padding:5px 14px;font-size:0.78rem;font-weight:600;color:var(--es-purple);"><i class="fas fa-user-shield" style="margin-right:5px;"></i>PII in 47% of data engineering pipelines</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;" class="es-3col-grid">

        <div class="es-card" style="padding:28px;border-top:3px solid #ef4444;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-table" style="color:#ef4444;font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:#ef4444;font-weight:700;margin-bottom:2px;">Anti-Pattern #1</div>
              <h3 class="es-h3" style="font-size:0.95rem;">God-Table</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">One massive table holds everything — orders, users, metadata, logs. JOIN chains become nightmares; queries degrade exponentially.</p>
          <div style="background:rgba(239,68,68,0.04);border:1px solid rgba(239,68,68,0.1);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:#ef4444;"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Proper normalization into domain-specific entities</span>
          </div>
        </div>

        <div class="es-card" style="padding:28px;border-top:3px solid #f97316;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(249,115,22,0.08);border:1px solid rgba(249,115,22,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-puzzle-piece" style="color:#f97316;font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:#f97316;font-weight:700;margin-bottom:2px;">Anti-Pattern #2</div>
              <h3 class="es-h3" style="font-size:0.95rem;">EAV Creep</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">Entity-Attribute-Value patterns masquerading as flexibility. Destroys type safety, indexing, and query performance at scale.</p>
          <div style="background:rgba(249,115,22,0.04);border:1px solid rgba(249,115,22,0.1);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:#f97316;"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Migrate to strongly-typed JSONB columns with schema validation</span>
          </div>
        </div>

        <div class="es-card" style="padding:28px;border-top:3px solid var(--es-purple);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-users" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);font-weight:700;margin-bottom:2px;">Anti-Pattern #3</div>
              <h3 class="es-h3" style="font-size:0.95rem;">Tenant Leak</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">Missing Row-Level Security in multi-tenant schemas. One missing WHERE clause exposes customer A's data to customer B — a catastrophic breach.</p>
          <div style="background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.12);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:var(--es-purple);"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Enforce RLS policies at database level, not application layer</span>
          </div>
        </div>

        <div class="es-card" style="padding:28px;border-top:3px solid #ec4899;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(236,72,153,0.08);border:1px solid rgba(236,72,153,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-id-card" style="color:#ec4899;font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:#ec4899;font-weight:700;margin-bottom:2px;">Anti-Pattern #4</div>
              <h3 class="es-h3" style="font-size:0.95rem;">PII Sprawl</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">Personally Identifiable Information scattered across tables with no classification, <span style="color:#16a34a;font-weight:600;">encryption</span>, or access controls. GDPR and HIPAA liability in every row.</p>
          <div style="background:rgba(236,72,153,0.04);border:1px solid rgba(236,72,153,0.1);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:#ec4899;"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Column-level encryption + data classification matrix</span>
          </div>
        </div>

        <div class="es-card" style="padding:28px;border-top:3px solid #64748b;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(100,116,139,0.08);border:1px solid rgba(100,116,139,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-ghost" style="color:#64748b;font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:#64748b;font-weight:700;margin-bottom:2px;">Anti-Pattern #5</div>
              <h3 class="es-h3" style="font-size:0.95rem;">Zombie Data</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">Soft-deleted records never purged, orphaned FK rows, and stale data pollute every query. AI models trained on zombie data produce unreliable predictions.</p>
          <div style="background:rgba(100,116,139,0.06);border:1px solid rgba(100,116,139,0.12);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:#64748b;"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Scheduled purge jobs + proper soft-delete replication patterns</span>
          </div>
        </div>

        <div class="es-card" style="padding:28px;border-top:3px solid var(--es-gold);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(231,189,115,0.1);border:1px solid rgba(231,189,115,0.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-hashtag" style="color:var(--es-gold);font-size:1rem;"></i>
            </div>
            <div>
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-gold);font-weight:700;margin-bottom:2px;">Anti-Pattern #6</div>
              <h3 class="es-h3" style="font-size:0.95rem;">Hash-Fail</h3>
            </div>
          </div>
          <p class="es-small" style="margin-bottom:12px;">Passwords and sensitive tokens stored with weak MD5 or SHA-1 hashing — or worse, in plaintext. A single breach exposes your entire user base.</p>
          <div style="background:rgba(231,189,115,0.06);border:1px solid rgba(231,189,115,0.15);border-radius:8px;padding:10px 14px;">
            <span style="font-size:0.75rem;font-weight:600;color:var(--es-gold);"><i class="fas fa-wrench" style="margin-right:5px;"></i>Fix: </span><span style="font-size:0.75rem;color:var(--es-gray);">Migrate all password hashing to Argon2id or bcrypt</span>
          </div>
        </div>

      </div>
    </div>
  </section>

  <section id="crisis" class="es-section" style="background:var(--es-bg-soft);">
    <div class="es-container">
      <div style="text-align:center;max-width:720px;margin:0 auto 56px;">
        <div class="es-pill" style="background:rgba(239,68,68,0.08);color:#ef4444;border-color:rgba(239,68,68,0.15);"><i class="fas fa-exclamation-triangle"></i> The Hidden Crisis</div>
        <h2 class="es-h2" style="margin-bottom:16px;">The Compound Cost of <span class="es-gradient-text">Poor Database Architecture</span></h2>
        <p class="es-body">Bad schema foundations don't just slow you down — they multiply across every layer of your business. Industry research confirms: <strong style="color:var(--es-navy);">52% of teams already experience data quality problems</strong> linked directly to schema and transformation issues, and <strong style="color:var(--es-navy);">only 23% have any formal governance</strong> to catch them. These are the hidden costs most teams only discover after it's too late.</p>

        <!-- Report stat callout -->
        <div style="display:flex;align-items:center;gap:14px;background:#fff;border:1px solid rgba(239,68,68,0.2);border-left:4px solid #ef4444;border-radius:12px;padding:16px 20px;margin-top:24px;text-align:left;">
          <i class="fas fa-chart-bar" style="color:#ef4444;font-size:1.3rem;flex-shrink:0;"></i>
          <div>
            <div style="font-size:0.92rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Gartner predicts 60% of AI projects lacking AI-ready data will be abandoned by end of 2026</div>
            <div style="font-size:0.78rem;color:var(--es-gray);">The single biggest predictor of AI project failure is database quality — not model selection, not compute budget.</div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-bottom:40px;" class="es-4col-grid">
        <div class="es-card" style="border-top:3px solid #ef4444;padding:24px 20px;">
          <div style="width:42px;height:42px;border-radius:11px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <i class="fas fa-tachometer-alt" style="color:#ef4444;font-size:1.05rem;"></i>
          </div>
          <div style="font-size:1.4rem;font-weight:800;color:#ef4444;margin-bottom:4px;">20–40%</div>
          <h4 style="font-size:0.88rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Engineering Velocity Drop</h4>
          <p style="font-size:0.78rem;color:var(--es-gray);">Developers spend debugging and schema workarounds instead of shipping features. Refactoring costs balloon to 5–10× original build cost.</p>
        </div>
        <div class="es-card" style="border-top:3px solid #f97316;padding:24px 20px;">
          <div style="width:42px;height:42px;border-radius:11px;background:rgba(249,115,22,0.08);border:1px solid rgba(249,115,22,0.15);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <i class="fas fa-database" style="color:#f97316;font-size:1.05rem;"></i>
          </div>
          <div style="font-size:1.4rem;font-weight:800;color:#f97316;margin-bottom:4px;">1–2%</div>
          <h4 style="font-size:0.88rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Data Inconsistency → ARR Risk</h4>
          <p style="font-size:0.78rem;color:var(--es-gray);">Even small data integrity gaps directly harm revenue. Inconsistent records erode customer trust and trigger contract penalties.</p>
        </div>
        <div class="es-card" style="border-top:3px solid var(--es-purple);padding:24px 20px;">
          <div style="width:42px;height:42px;border-radius:11px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <i class="fas fa-brain" style="color:var(--es-purple);font-size:1.05rem;"></i>
          </div>
          <div style="font-size:1.4rem;font-weight:800;color:var(--es-purple);margin-bottom:4px;">2–3 yrs</div>
          <h4 style="font-size:0.88rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">AI Roadmap Delay</h4>
          <p style="font-size:0.78rem;color:var(--es-gray);">Poor schema and data quality adds years to your AI/ML initiatives. You can't train reliable models on dirty, inconsistent data.</p>
        </div>
        <div class="es-card" style="border-top:3px solid var(--es-gold);padding:24px 20px;">
          <div style="width:42px;height:42px;border-radius:11px;background:rgba(231,189,115,0.1);border:1px solid rgba(231,189,115,0.2);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <i class="fas fa-server" style="color:var(--es-gold);font-size:1.05rem;"></i>
          </div>
          <div style="font-size:1.4rem;font-weight:800;color:var(--es-gold);margin-bottom:4px;">30–200%</div>
          <h4 style="font-size:0.88rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Infrastructure Cost Overrun</h4>
          <p style="font-size:0.78rem;color:var(--es-gray);">Missing indexes, no partitioning, and poor schema design force massive over-provisioning of compute just to stay afloat.</p>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;" class="es-4col-grid">
        <div class="es-card" style="padding:20px;background:rgba(239,68,68,0.02);border-color:rgba(239,68,68,0.12);">
          <i class="fas fa-gavel" style="color:#ef4444;font-size:1.1rem;margin-bottom:10px;display:block;"></i>
          <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Compliance Exposure</h4>
          <p style="font-size:0.77rem;color:var(--es-gray);">3–6 months to remediate SOC2/GDPR gaps discovered during audits. Average breach cost: $4.5M.</p>
        </div>
        <div class="es-card" style="padding:20px;background:rgba(249,115,22,0.02);border-color:rgba(249,115,22,0.12);">
          <i class="fas fa-chart-line" style="color:#f97316;font-size:1.1rem;margin-bottom:10px;display:block;"></i>
          <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Valuation Discount</h4>
          <p style="font-size:0.77rem;color:var(--es-gray);">Technical debt from schema issues can discount your company valuation by 1–2× EBITDA during due diligence.</p>
        </div>
        <div class="es-card" style="padding:20px;background:rgba(27,108,168,0.02);border-color:rgba(27,108,168,0.1);">
          <i class="fas fa-dollar-sign" style="color:var(--es-purple);font-size:1.1rem;margin-bottom:10px;display:block;"></i>
          <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Scale Refactor Cost</h4>
          <p style="font-size:0.77rem;color:var(--es-gray);">When you must replatform at scale, costs run $500K–$3M and take 12–18 months — often risking the company itself.</p>
        </div>
        <div class="es-card" style="padding:20px;background:rgba(231,189,115,0.03);border-color:rgba(231,189,115,0.15);">
          <i class="fas fa-code-branch" style="color:var(--es-gold);font-size:1.1rem;margin-bottom:10px;display:block;"></i>
          <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Business Logic Misplacement</h4>
          <p style="font-size:0.77rem;color:var(--es-gray);">Logic buried in triggers and stored procs creates invisible dependencies that break at the worst possible moment.</p>
        </div>
      </div>

      <div style="text-align:center;margin-top:28px;">
        <div style="display:inline-flex;align-items:center;gap:12px;background:linear-gradient(135deg,rgba(27,108,168,0.08),rgba(106,175,214,0.06));border:1px solid rgba(27,108,168,0.2);border-radius:16px;padding:16px 28px;">
          <i class="fas fa-shield-alt" style="color:var(--es-purple);font-size:1.2rem;"></i>
          <span style="font-size:0.95rem;font-weight:600;color:var(--es-navy);">ThunderScan detects all 8 compound cost drivers before they compound further</span>
          <a href="/app/login" class="es-btn-primary" style="padding:9px 20px;font-size:0.85rem;text-decoration:none;">Scan Now →</a>
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================ FOOTER -->
  <footer style="border-top:1px solid var(--es-border-soft);padding:40px 0;background:var(--es-white);">
    <div class="es-container">
      <div class="es-footer-inner">
        <div class="es-logo">
          <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:28px;width:auto;object-fit:contain;"
            onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
        </div>

        <div class="es-footer-links">
          <a href="/problem" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Problem</a>
          <a href="/problem#anti-patterns" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Scan</a>
          <a href="/solutions#how-it-works" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">How It Works</a>
          <a href="/solutions#security" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Security</a>
          <a href="/solutions#roi" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">ROI</a>
          <a href="/data-ai#ai-readiness" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">AI Readiness</a>
          <a href="/solutions#roadmap-report" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Implementation</a>
        </div>

        <span style="font-size:0.8rem;color:var(--es-gray);">© 2026 Thor ThunderScan</span>
      </div>

      <div class="es-divider" style="margin-bottom:20px;"></div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;">
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> SQL Server</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> MySQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> PostgreSQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-shield-alt" style="color:#16a34a;opacity:0.6;"></i> SOC2 Compliant</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-lock" style="color:var(--es-purple);opacity:0.5;"></i> TLS 1.3 Encrypted</span>
      </div>
    </div>
  </footer>

  <!-- Responsive grid fixes -->
  <style>
    @media (max-width: 900px) {
      .es-hero-grid, .es-2col-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .es-3col-grid { grid-template-columns: 1fr !important; }
      .es-4col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-steps-row { flex-direction: column !important; align-items: center !important; }
      .es-steps-row > div[style*="width:32px"] { display: none !important; }
      .roi-formula-grid { grid-template-columns: 1fr 1fr !important; }
    }
    @media (max-width: 540px) {
      .es-4col-grid { grid-template-columns: 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr !important; }
      .roi-formula-grid { grid-template-columns: 1fr !important; }
    }
  </style>

  <script>
    // Solutions dropdown — click label → go to #features; click chevron → open dropdown
    function toggleSolutions(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('solutions-toggle');
        const menu   = document.getElementById('solutions-menu');
        const isOpen = menu.classList.contains('open');
        closeDataAI();
        if (isOpen) {
          closeSolutions();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeSolutions() {
      document.getElementById('solutions-menu').classList.remove('open');
      document.getElementById('solutions-toggle').classList.remove('open');
    }
    // Data & AI dropdown — click label → go to #ai-readiness; click chevron → open dropdown
    function toggleDataAI(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('dataai-toggle');
        const menu   = document.getElementById('dataai-menu');
        const isOpen = menu.classList.contains('open');
        closeSolutions();
        if (isOpen) {
          closeDataAI();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeDataAI() {
      document.getElementById('dataai-menu').classList.remove('open');
      document.getElementById('dataai-toggle').classList.remove('open');
    }
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
      if (!document.getElementById('nav-solutions').contains(e.target)) closeSolutions();
      if (!document.getElementById('nav-dataai').contains(e.target))    closeDataAI();
    });

    // Tab switching
    function showTab(tab) {
      ['design','compliance','aiready'].forEach(t => {
        const panel = document.getElementById('panel-' + t);
        const btn   = document.getElementById('tab-' + t);
        if (t === tab) {
          panel.classList.remove('hidden');
          btn.classList.add('active');
        } else {
          panel.classList.add('hidden');
          btn.classList.remove('active');
        }
      });
    }

    // Scroll helper
    function scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // Mobile nav
    function toggleMobileMenu() {
      const m = document.getElementById('es-mobile-menu');
      m.classList.toggle('open');
    }

    // Form submission
    function handleForm(e) {
      e.preventDefault();
      document.getElementById('es-form').style.display = 'none';
      document.getElementById('es-success').classList.remove('hidden');
    }

    // Scroll-based card reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.es-card, .es-card-soft, .es-stat').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      io.observe(el);
    });

    // eSapiens-style scroll-reveal for .es-reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.es-reveal').forEach((el, i) => {
      // stagger siblings inside same parent
      const siblings = Array.from(el.parentElement.querySelectorAll('.es-reveal'));
      if (siblings.length > 1) {
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = (idx * 0.1) + 's';
      }
      revealObserver.observe(el);
    });

    // Nav scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.es-nav');
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 4px 24px rgba(2,32,62,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });

    // ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────────
    // Map: section id → which nav element to activate
    // 'solutions' means the Solutions dropdown toggle button
    const sectionNavMap = [
      { id: 'crisis',        nav: 'problem'   },
      { id: 'anti-patterns', nav: 'problem'   },
      { id: 'features',      nav: 'solutions' },
      { id: 'security',      nav: 'solutions' },
      { id: 'roi',           nav: 'solutions' },
      { id: 'ai-readiness',  nav: 'dataai'    },
      { id: 'schema-ai',     nav: 'dataai'    },
      { id: 'how-it-works',  nav: 'solutions' },
      { id: 'roadmap-report', nav: 'solutions' },
      { id: 'contact',       nav: ''          },
    ];

    function setActiveNav(navKey) {
      // Clear all active states
      document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.remove('active');
      document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.remove('active');
      document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.remove('active');
      // Set the active one
      if (navKey === 'problem')   document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.add('active');
      if (navKey === 'solutions') document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.add('active');
      if (navKey === 'dataai')    document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.add('active');
    }

    // Use IntersectionObserver to track which section is in view
    // rootMargin: top=-40% means a section activates when it reaches 40% from top
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const match = sectionNavMap.find(m => m.id === entry.target.id);
          if (match) setActiveNav(match.nav);
        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    // Observe all mapped sections
    sectionNavMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    // Also clear active state when at the very top (hero)
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setActiveNav('');
    }, { threshold: 0.3 });
    const heroEl = document.querySelector('.es-hero');
    if (heroEl) heroObserver.observe(heroEl);
  </script>
</body>
</html>`)
})

// ============================================================
// SOLUTIONS PAGE  (/solutions)
// ============================================================
app.get('/solutions', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Solutions — Database Scan by ThunderScan</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <style>
    /* ============================================================
       ESAPIENS-STYLE DESIGN SYSTEM
       Colors extracted from esapiens.ai source:
       - Background:    #FFFFFF (pure white)
       - Deep navy:     #02041D (primary text)
       - Mid gray:      #4D526C (secondary text)
       - Light blue:    #E0E8F5 (dividers / light bg)
       - Brand purple:  #1B6CA8 → #2D8CC4
       - Light purple:  #6AAFD6
       - Purple tint:   rgba(27,108,168,0.1)
       - Gold accent:   #E7BD73
       - Font:          Inter, Segoe UI
    ============================================================ */

    :root {
      --es-white:       #FFFFFF;
      --es-bg-soft:     #F0F6FB;
      --es-navy:        #02203E;
      --es-gray:        #4D526C;
      --es-light-blue:  #E0E8F5;
      --es-purple:      #1B6CA8;
      --es-purple-2:    #2D8CC4;
      --es-purple-light:#6AAFD6;
      --es-purple-tint: rgba(27,108,168,0.10);
      --es-purple-tint2:rgba(27,108,168,0.15);
      --es-gold:        #E7BD73;
      --es-border:      #E5E7EB;
      --es-border-soft: #E0E8F5;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
      background: var(--es-white);
      color: var(--es-navy);
      overflow-x: hidden;
      margin: 0;
      padding-top: 88px;
    }

    /* ---- TYPOGRAPHY ---- */
    .es-display {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.02em;
      color: var(--es-navy);
    }
    .es-h2 {
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.015em;
      color: var(--es-navy);
    }
    .es-h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--es-navy);
    }
    .es-body {
      font-size: 1rem;
      color: var(--es-gray);
      line-height: 1.7;
    }
    .es-small {
      font-size: 0.875rem;
      color: var(--es-gray);
      line-height: 1.6;
    }

    /* ---- PURPLE GRADIENT TEXT (eSapiens signature) ---- */
    .es-gradient-text {
      background: linear-gradient(135deg, #1B6CA8 0%, #6AAFD6 60%, #2D8CC4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Offset anchor scroll for fixed nav (88px + 8px buffer) */
    section[id], div[id] { scroll-margin-top: 96px; }

    /* ---- NAV ---- */
    .es-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--es-border-soft);
    }
    .es-nav-inner {
      max-width: 1140px; margin: 0 auto;
      padding: 0 32px;
      height: 88px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .es-logo {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none;
    }
    .es-logo-mark {
      width: 38px; height: 38px; border-radius: 10px;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .es-logo-text {
      font-size: 1.05rem; font-weight: 700;
      color: var(--es-navy);
    }
    .es-logo-text span { color: var(--es-purple); }
    .es-nav-links {
      display: flex; align-items: center; gap: 32px;
    }
    .es-nav-link {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      text-decoration: none;
      transition: color 0.2s;
      letter-spacing: -0.01em;
    }
    .es-nav-link:hover { color: var(--es-purple); }
    .es-nav-link.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }
    .es-nav-dropdown-toggle.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }

    /* ---- DROPDOWN NAV ---- */
    .es-nav-dropdown {
      position: relative;
      display: flex; align-items: center;
    }
    .es-nav-dropdown-toggle {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      cursor: pointer; padding: 4px 0;
      display: flex; align-items: center; gap: 5px;
      letter-spacing: -0.01em;
      transition: color 0.2s;
      font-family: inherit;
      text-decoration: none;
    }
    .es-nav-dropdown-toggle:hover,
    .es-nav-dropdown-toggle.open { color: var(--es-purple); }
    .es-nav-dropdown-toggle .chevron {
      font-size: 0.65rem; transition: transform 0.2s;
      color: var(--es-gray);
    }
    .es-nav-dropdown-toggle.open .chevron { transform: rotate(180deg); color: var(--es-purple); }
    .es-dropdown-menu {
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      position: fixed;
      background: #fff;
      border: 1px solid var(--es-border-soft);
      border-radius: 14px;
      padding: 8px;
      min-width: 210px;
      box-shadow: 0 16px 48px rgba(2,32,62,0.13);
      z-index: 9999;
      transition: opacity 0.15s, visibility 0.15s;
    }
    .es-dropdown-menu.open {
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
    }
    .es-dropdown-item {
      display: flex !important; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 9px;
      font-size: 0.92rem; font-weight: 600;
      color: var(--es-navy) !important; text-decoration: none !important;
      transition: background 0.15s, color 0.15s;
      white-space: nowrap;
    }
    .es-dropdown-item:hover { background: var(--es-purple-tint) !important; color: var(--es-purple) !important; }
    .es-dropdown-item i { font-size: 0.85rem; color: var(--es-purple); width: 16px; text-align: center; flex-shrink: 0; }
    .es-nav-cta-group {
      display: flex; align-items: center; gap: 12px;
    }

    /* ---- BUTTONS ---- */
    .es-btn-ghost {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      padding: 10px 20px; border-radius: 10px;
      cursor: pointer; transition: background 0.2s;
    }
    .es-btn-ghost:hover { background: var(--es-purple-tint); color: var(--es-purple); }

    .es-btn-primary {
      position: relative; overflow: hidden;
      font-size: 0.9rem; font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, #4a8c6a, #6aab84);
      border: none; border-radius: 10px;
      padding: 11px 24px; cursor: pointer;
      transition: opacity 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 20px rgba(74,140,106,0.28);
    }
    .es-btn-primary:hover {
      opacity: 0.92;
      box-shadow: 0 6px 28px rgba(74,140,106,0.38);
    }
    .es-btn-primary::after {
      content: '';
      position: absolute; inset: 0; border-radius: inherit;
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%);
      opacity: 0; transition: opacity 0.2s; pointer-events: none;
    }
    .es-btn-primary:hover::after { opacity: 1; }

    /* Hero CTA — green */
    .es-hero-cta {
      background: linear-gradient(135deg, #4a8c6a, #6aab84) !important;
      box-shadow: 0 4px 24px rgba(74,140,106,0.28) !important;
    }
    .es-hero-cta:hover {
      box-shadow: 0 6px 32px rgba(74,140,106,0.38) !important;
    }
    .es-hero-cta::after {
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%) !important;
    }

    .es-btn-outline {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-purple);
      background: none;
      border: 1.5px solid var(--es-purple);
      border-radius: 10px;
      padding: 10px 24px; cursor: pointer;
      transition: all 0.2s;
    }
    .es-btn-outline:hover {
      background: var(--es-purple-tint);
      box-shadow: 0 2px 14px rgba(27,108,168,0.2);
    }

    .es-btn-large {
      font-size: 1rem; font-weight: 700;
      padding: 14px 32px; border-radius: 12px;
    }

    /* ---- SECTION LABEL / PILL ---- */
    .es-pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-purple-tint);
      color: var(--es-purple);
      font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.04em; text-transform: uppercase;
      padding: 5px 14px; border-radius: 20px;
      border: 1px solid var(--es-purple-tint2);
      margin-bottom: 16px;
    }

    /* ---- CARDS ---- */
    .es-card {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 16px;
      padding: 28px;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .es-card:hover {
      border-color: rgba(27,108,168,0.3);
      box-shadow: 0 8px 40px rgba(27,108,168,0.08);
    }

    .es-card-soft {
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 16px;
      padding: 28px;
    }

    /* ---- FEATURE ICON BOX ---- */
    .es-icon-box {
      width: 52px; height: 52px; border-radius: 14px;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.15);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-bottom: 18px;
    }
    .es-icon-box i { color: var(--es-purple); font-size: 1.3rem; }

    /* ---- DIVIDER ---- */
    .es-divider {
      height: 1px; width: 100%;
      background: var(--es-border-soft);
    }

    /* ---- SECTIONS ---- */
    .es-section { padding: 96px 0; }
    .es-section-sm { padding: 64px 0; }
    .es-container { max-width: 1140px; margin: 0 auto; padding: 0 32px; }

    /* ---- HERO SPECIFIC ---- */
    .es-hero {
      min-height: 100vh; padding-top: 0;
      display: flex; align-items: center;
      position: relative; overflow: hidden;
    }
    .es-hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background:
        radial-gradient(ellipse 60% 50% at 80% 20%, rgba(27,108,168,0.06) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 10% 80%, rgba(27,108,168,0.04) 0%, transparent 60%),
        #fff;
    }

    /* ---- TERMINAL ---- */
    .es-terminal {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.2);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 24px 80px rgba(2,32,62,0.12);
    }
    .es-terminal-bar {
      background: #0c0e20;
      padding: 12px 18px;
      display: flex; align-items: center; gap: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .es-terminal-dot { width: 12px; height: 12px; border-radius: 50%; }
    .es-code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; line-height: 1.8; }
    .es-kw  { color: #6AAFD6; }
    .es-fn  { color: #7dcfff; }
    .es-str { color: #9ece6a; }
    .es-cmt { color: #565f89; font-style: italic; }
    .es-tbl { color: #f7768e; }
    .es-num { color: #ff9e64; }

    /* ---- SCORE GAUGE ---- */
    .es-gauge-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
    .es-gauge-text { position: absolute; text-align: center; }

    /* ---- ANALYSIS TABS ---- */
    .es-tabs { display: flex; gap: 4px; background: var(--es-bg-soft); padding: 4px; border-radius: 12px; border: 1px solid var(--es-border-soft); }
    .es-tab-btn {
      flex: 1; padding: 10px 16px; border-radius: 9px;
      font-size: 0.85rem; font-weight: 600;
      color: var(--es-gray);
      background: none; border: none; cursor: pointer;
      transition: all 0.2s; white-space: nowrap;
    }
    .es-tab-btn.active {
      background: var(--es-white);
      color: var(--es-purple);
      box-shadow: 0 2px 8px rgba(27,108,168,0.12);
    }

    /* ---- STEP BADGE ---- */
    .es-step-num {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      color: #fff; font-weight: 700; font-size: 1rem;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(27,108,168,0.3);
    }

    /* ---- PROCESS CONNECTOR ---- */
    .es-connector {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.3), rgba(106,175,214,0.3));
      margin: 0 8px; align-self: center; margin-top: -28px;
    }

    /* ---- TRUST BADGE ---- */
    .es-trust-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 50px; padding: 8px 18px;
      font-size: 0.82rem; font-weight: 600; color: var(--es-gray);
      box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .es-trust-badge .dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }

    /* ---- TIMELINE ---- */
    .es-timeline-line {
      position: absolute; left: 19px; top: 44px;
      width: 2px; bottom: 0;
      background: linear-gradient(to bottom, var(--es-purple), transparent);
    }

    /* ---- SECURITY FLOW ---- */
    .es-flow-node {
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .es-flow-icon {
      width: 60px; height: 60px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 2px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
    }
    .es-flow-icon i { color: var(--es-purple); font-size: 1.4rem; }
    .es-flow-arrow {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    }
    .es-flow-line {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.2), rgba(27,108,168,0.5), rgba(27,108,168,0.2));
      width: 100%;
    }

    /* ---- STAT CARD ---- */
    .es-stat {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 14px; padding: 24px;
      transition: all 0.2s;
    }
    .es-stat:hover {
      border-color: rgba(27,108,168,0.25);
      box-shadow: 0 4px 20px rgba(27,108,168,0.07);
    }

    /* ---- PROGRESS BAR ---- */
    .es-bar { height: 6px; background: var(--es-light-blue); border-radius: 10px; overflow: hidden; }
    .es-bar-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #1B6CA8, #6AAFD6); }

    /* ---- MOBILE NAV ---- */
    #es-mobile-menu { display: none; }
    #es-mobile-menu.open { display: block; }

    /* ---- ANIMATIONS ---- */
    @keyframes es-fade-up {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .es-fade-up { animation: es-fade-up 0.6s ease forwards; }

    /* eSapiens-inspired: scroll-reveal (hidden until IntersectionObserver fires) */
    .es-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s cubic-bezier(.2,.8,.2,1), transform 0.6s cubic-bezier(.2,.8,.2,1);
    }
    .es-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .es-reveal-delay-1 { transition-delay: 0.1s; }
    .es-reveal-delay-2 { transition-delay: 0.2s; }
    .es-reveal-delay-3 { transition-delay: 0.3s; }

    /* eSapiens feature-card hover: lift + border glow */
    .es-feature-card {
      transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
    }
    .es-feature-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 32px rgba(27,108,168,0.14);
      border-color: rgba(27,108,168,0.45);
    }
    .es-feature-card img {
      transition: transform .32s ease, filter .32s ease;
    }
    .es-feature-card:hover img {
      transform: scale(1.025);
      filter: brightness(1.04);
    }

    /* eSapiens hero-cta: radial-glow on hover */
    .es-hero-cta {
      position: relative;
      overflow: hidden;
      transition: transform .28s ease, box-shadow .28s ease, filter .28s ease;
    }
    .es-hero-cta::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(circle, rgba(27,108,168,0.18) 0%, transparent 70%);
      transform: scale(0); opacity: 0;
      transition: transform .4s ease, opacity .4s ease;
      border-radius: inherit;
    }
    .es-hero-cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 12px 32px rgba(27,108,168,0.28); filter: brightness(1.05); }
    .es-hero-cta:hover::before { transform: scale(1.2); opacity: 1; }
    .es-hero-cta:active { transform: translateY(0) scale(1); }

    /* eSapiens glint-sweep shimmer on images */
    @keyframes es-glint { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .es-img-glint { position: relative; overflow: hidden; }
    .es-img-glint::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
      transform: translateX(-100%);
      animation: es-glint 3.5s ease-in-out infinite;
    }

    /* eSapiens hero-bounce-in entrance */
    @keyframes es-bounce-in {
      0%  { transform: translateY(20px) scale(0.8); opacity: 0; }
      100%{ transform: translateY(0)    scale(1);   opacity: 1; }
    }
    .es-bounce-in { animation: es-bounce-in .6s cubic-bezier(.68,-.55,.265,1.55) forwards; }

    @keyframes es-pulse-soft {
      0%,100% { box-shadow: 0 4px 20px rgba(27,108,168,0.3); }
      50%      { box-shadow: 0 4px 32px rgba(27,108,168,0.55); }
    }
    .es-pulse { animation: es-pulse-soft 2.5s infinite; }

    @keyframes es-float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    .es-float { animation: es-float 3s ease-in-out infinite; }

    /* ---- SCROLLBAR ---- */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f0f0f8; }
    ::-webkit-scrollbar-thumb { background: rgba(27,108,168,0.3); border-radius: 4px; }

    /* ---- CODE BLOCK ---- */
    .es-code-block {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.15);
      border-radius: 12px; padding: 20px 22px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem; line-height: 1.8;
      overflow-x: auto; color: #c9d1d9;
    }

    /* ---- CHECK LIST ---- */
    .es-check-item {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.9rem; color: var(--es-gray); margin-bottom: 10px;
    }
    .es-check-item .check-icon {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-top: 2px;
    }
    .es-check-item .check-icon i { color: var(--es-purple); font-size: 0.6rem; }

    /* ---- DB BADGE ---- */
    .es-db-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 8px; padding: 7px 14px;
      font-size: 0.82rem; font-weight: 600;
      color: var(--es-gray);
    }

    /* ---- SECTION ALT BG ---- */
    .es-bg-soft { background: var(--es-bg-soft); }
    .es-bg-navy { background: var(--es-navy); }

    /* Responsive */
    @media (max-width: 768px) {
      .es-container { padding: 0 20px; }
      .es-section { padding: 64px 0; }
      .es-nav-links, .es-nav-cta-group { display: none; }
      #es-hamburger { display: block; }
    }

    /* ---- FOOTER ---- */
    .es-footer-inner {
      display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between;
      gap: 20px; margin-bottom: 28px;
    }
    .es-footer-links {
      display: flex; gap: 24px; flex-wrap: wrap;
    }
    @media (max-width: 768px) {
      .es-footer-inner {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 16px !important;
      }
      .es-footer-links {
        gap: 12px 20px !important;
      }
    }
    @media (max-width: 480px) {
      .es-footer-links {
        flex-direction: column !important;
        gap: 10px !important;
      }
    }
    @media (min-width: 769px) {
      #es-hamburger { display: none; }
    }
  
    @media (max-width: 768px) {
      .es-hero-inner { padding: 48px 20px 40px; }
      .es-hero h1 { font-size: clamp(1.9rem, 7vw, 2.5rem) !important; }
      .es-hero-eyebrow { font-size: 0.72rem !important; }
      .es-terminal { font-size: 0.78rem; max-width: 100%; }
      .es-tabs { overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; }
      .es-tab { white-space: nowrap; font-size: 0.78rem; padding: 8px 14px; }
      .es-tab-panel { padding: 24px 16px; }
      .es-steps-list { padding-left: 0; }
      .es-flow { overflow-x: auto; padding-bottom: 12px; }
      .es-section-title { font-size: clamp(1.4rem, 5vw, 1.8rem) !important; }
      .es-card { padding: 20px 16px; }
      .es-icon-box { width: 42px; height: 42px; }
    }
    @media (max-width: 480px) {
      .es-hero h1 { font-size: 1.7rem !important; }
      .es-hero-sub { font-size: 0.95rem !important; }
      .es-cta-group { flex-direction: column; align-items: stretch; gap: 10px; }
      .es-cta-primary, .es-cta-secondary { text-align: center; justify-content: center; }
    }
  </style>
</head>
<body>

  <!-- ============================================================ NAV -->
  <nav class="es-nav">
    <div class="es-nav-inner">
      <!-- Logo -->
      <a href="/" class="es-logo">
        <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:58px;width:auto;object-fit:contain;"
          onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
      </a>

      <!-- Links -->
      <div class="es-nav-links">
        <a href="/problem" class="es-nav-link" id="nav-link-problem">Database Problem</a>
        <!-- Solutions dropdown -->
        <div class="es-nav-dropdown" id="nav-solutions">
          <a href="/solutions" class="es-nav-dropdown-toggle" id="solutions-toggle" data-nav="solutions" onclick="toggleSolutions(event)">
            Solutions <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="solutions-menu">
            <a href="/solutions#how-it-works" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-cogs"></i>How It Works</a>
            <a href="/solutions#features" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-project-diagram"></i>Database Scan</a>
            <a href="/solutions#security" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-shield-alt"></i>Security</a>
            <a href="/solutions#roi" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-chart-line"></i>ROI</a>
            <a href="/solutions#roadmap-report" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-map"></i>Implementation</a>
          </div>
        </div>
        <!-- Data & AI dropdown -->
        <div class="es-nav-dropdown" id="nav-dataai">
          <a href="/data-ai" class="es-nav-dropdown-toggle" id="dataai-toggle" data-nav="dataai" onclick="toggleDataAI(event)">
            Data &amp; AI <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="dataai-menu">
            <a href="/data-ai#ai-readiness" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-brain"></i>AI Readiness</a>
            <a href="/data-ai#schema-ai" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
          </div>
        </div>
        <!-- Thesis link -->
        <a href="/thesis-ai-wineskins" class="es-nav-link" id="nav-link-thesis">Thesis</a>
      </div>

      <!-- CTA -->
      <div class="es-nav-cta-group">
        <a href="/app/login" class="es-btn-ghost" style="text-decoration:none;">Sign In</a>
        <a href="/app/login" class="es-btn-primary" style="text-decoration:none;">Scan Now</a>
      </div>

      <!-- Mobile hamburger -->
      <button id="es-hamburger" onclick="toggleMobileMenu()" style="background:none;border:none;cursor:pointer;padding:8px;">
        <i class="fas fa-bars" style="color:var(--es-navy);font-size:1.25rem;"></i>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <div id="es-mobile-menu" style="background:#fff;border-top:1px solid var(--es-border-soft);padding:16px 20px;">
      <div style="display:flex;flex-direction:column;gap:4px;">
        <a href="/problem" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Database Problem</a>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Solutions</div>
          <a href="/solutions#how-it-works" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-cogs"></i>How It Works</a>
          <a href="/solutions#features" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-project-diagram"></i>Database Scan</a>
          <a href="/solutions#security" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-shield-alt"></i>Security</a>
          <a href="/solutions#roi" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-chart-line"></i>ROI</a>
          <a href="/solutions#roadmap-report" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-map"></i>Implementation</a>
        </div>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Data &amp; AI</div>
          <a href="/data-ai#ai-readiness" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-brain"></i>AI Readiness</a>
          <a href="/data-ai#schema-ai" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
        </div>
        <a href="/thesis-ai-wineskins" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Thesis</a>
        <a href="/app/login" class="es-btn-primary es-btn-large" style="width:100%;margin-top:12px;display:block;text-align:center;text-decoration:none;" onclick="toggleMobileMenu()">Scan Now</a>
      </div>
    </div>
  </nav>

  <!-- ============================================================ SOLUTIONS HERO -->
  <section style="position:relative;overflow:hidden;background:linear-gradient(145deg,#eef6ff 0%,#f0f7fd 30%,#e8f2fa 60%,#edf4fb 100%);border-bottom:1px solid #cdddf0;padding:0;">

    <!-- subtle mesh gradient overlay -->
    <div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 70% 60% at 80% 20%,rgba(27,108,168,0.09) 0%,transparent 65%),radial-gradient(ellipse 50% 50% at 5% 90%,rgba(45,140,196,0.07) 0%,transparent 60%),radial-gradient(ellipse 40% 40% at 55% 50%,rgba(96,165,250,0.04) 0%,transparent 55%);"></div>
    <!-- dot-grid background -->
    <div style="position:absolute;inset:0;pointer-events:none;z-index:0;background-image:radial-gradient(circle,#a8c4dc 1px,transparent 1px);background-size:28px 28px;opacity:0.25;"></div>
    <!-- left colour accent strip — blue for solutions -->
    <div style="position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#1B6CA8 0%,#60a5fa 50%,#93c5fd 100%);z-index:2;"></div>
    <!-- top edge shimmer line -->
    <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,rgba(27,108,168,0.25) 30%,rgba(45,140,196,0.35) 55%,rgba(27,108,168,0.2) 75%,transparent 100%);z-index:2;pointer-events:none;"></div>
    <!-- right soft blue glow -->
    <div style="position:absolute;top:-60px;right:-60px;width:480px;height:480px;background:radial-gradient(circle,rgba(27,108,168,0.1) 0%,transparent 70%);pointer-events:none;z-index:0;"></div>

    <div style="max-width:1140px;margin:0 auto;padding:52px 52px 40px 64px;position:relative;z-index:1;display:grid;grid-template-columns:1fr 340px;gap:48px;align-items:center;" class="sol-hero-inner">

      <!-- LEFT: text -->
      <div>
        <!-- headline -->
        <h1 style="font-size:clamp(1.9rem,3.4vw,2.9rem);font-weight:800;line-height:1.12;letter-spacing:-0.025em;color:#02203E;margin:0 0 20px;">
          Database Scan by <span style="background:linear-gradient(135deg,#1B6CA8 0%,#6AAFD6 60%,#2D8CC4 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">ThunderScan</span>
        </h1>
        <p style="font-size:1.15rem;color:#344a5e;line-height:1.85;max-width:560px;margin:0 0 20px;">
          ThunderScan delivers a <strong style="color:#02203E;">comprehensive database health check</strong> in a <mark style="background:linear-gradient(120deg,rgba(27,108,168,0.1) 0%,rgba(27,108,168,0.05) 100%);border-radius:3px;padding:1px 4px;color:#1B6CA8;font-weight:700;">single secure scan</mark> — evaluating
          <strong style="color:#02203E;">structure</strong>,
          <strong style="color:#02203E;">data integrity</strong>,
          <strong style="color:#02203E;">compliance posture</strong>, and
          <strong style="color:#02203E;">AI readiness</strong>.
          Get a unified, actionable view so your engineering and data teams can move forward <strong style="color:#1B6CA8;">with confidence</strong>.
        </p>

        <!-- trust tags -->
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <span style="display:inline-flex;align-items:center;gap:5px;background:#eef5fd;border:1px solid #bdd5ec;border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#1B6CA8;"><i class="fas fa-lock" style="font-size:0.7rem;"></i> Read-only</span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:#eef5fd;border:1px solid #bdd5ec;border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#1B6CA8;"><i class="fas fa-shield-alt" style="font-size:0.7rem;"></i> No data retained</span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:#eef5fd;border:1px solid #bdd5ec;border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#1B6CA8;"><i class="fas fa-bolt" style="font-size:0.7rem;"></i> Results in minutes</span>
        </div>
      </div>

      <!-- RIGHT: 3 capability pillars -->
      <div style="background:rgba(255,255,255,0.72);border:1px solid rgba(27,108,168,0.18);border-radius:14px;padding:24px 22px;backdrop-filter:blur(8px);box-shadow:0 4px 24px rgba(27,108,168,0.08);">
        <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:#7a90a8;margin-bottom:16px;">What Gets Scanned</div>

        <!-- pillar 1 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(27,108,168,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-sitemap" style="color:#1B6CA8;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Schema &amp; Architecture</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">Normalization, FK integrity, index gaps, RLS, God-tables</div>
          </div>
        </div>

        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,rgba(27,108,168,0.4),rgba(22,163,74,0.4));margin-bottom:14px;"></div>

        <!-- pillar 2 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(22,163,74,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-shield-alt" style="color:#16a34a;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Data Integrity &amp; Security</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">SOC2, GDPR, HIPAA — PII detection, encryption, tenant leaks</div>
          </div>
        </div>

        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,rgba(22,163,74,0.4),rgba(124,58,237,0.4));margin-bottom:14px;"></div>

        <!-- pillar 3 -->
        <div style="display:flex;align-items:flex-start;gap:12px;padding:10px;background:rgba(27,108,168,0.04);border:1px solid rgba(27,108,168,0.12);border-radius:10px;margin-bottom:16px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(124,58,237,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-brain" style="color:#7c3aed;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Data Quality &amp; AI Readiness <span style="font-size:0.68rem;font-weight:600;color:#1B6CA8;background:rgba(27,108,168,0.1);padding:1px 7px;border-radius:4px;margin-left:4px;">8 dimensions</span></div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">Completeness, accuracy, consistency — ML &amp; vector schema ready</div>
          </div>
        </div>

        <a href="/app/login"
           style="display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#1B6CA8,#2D8CC4);color:#fff;font-size:0.88rem;font-weight:700;padding:11px 20px;border-radius:9px;text-decoration:none;">
          <i class="fas fa-search" style="font-size:0.8rem;"></i>
          Scan My Database
        </a>
      </div>

    </div>
    <style>
      @media(max-width:700px){
        .sol-hero-inner { grid-template-columns:1fr !important; padding:44px 24px 36px 32px !important; gap:28px !important; }
      }
    </style>
  </section>

  <!-- hero → content separator -->
  <div style="background:linear-gradient(90deg,#f0f6fb 0%,#e8f2f8 50%,#f0f6fb 100%);border-bottom:1px solid #dde8f4;padding:14px 0;">
    <div style="max-width:1140px;margin:0 auto;padding:0 64px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;" class="es-sep-bar-inner">
      <div style="display:flex;align-items:center;gap:28px;flex-wrap:wrap;">
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-check-circle" style="color:#1B6CA8;"></i> Schema · Data Integrity · AI Readiness</span>
        <span style="width:1px;height:16px;background:#dde8f4;display:inline-block;"></span>
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-shield-alt" style="color:#16a34a;"></i> SOC2 · GDPR · HIPAA compliant scan</span>
      </div>
      <a href="/app/login" style="font-size:0.8rem;font-weight:700;color:#1B6CA8;text-decoration:none;display:flex;align-items:center;gap:5px;">Start Free Scan <i class="fas fa-arrow-right" style="font-size:0.7rem;"></i></a>
    </div>
  </div>
  <!-- ============================================================ AI READINESS MATURITY MODEL -->
  <section id="how-it-works" class="es-section" style="padding-top:72px;padding-bottom:52px;">
    <div class="es-container">

      <!-- Single left column: pill + vertical line spanning the whole section -->
      <div style="display:flex;align-items:stretch;gap:0;" class="es-reveal es-scan-section-row">

        <!-- LEFT: pill + continuous vertical line (sole border) -->
        <div style="flex-shrink:0;display:flex;flex-direction:column;align-items:center;margin-right:36px;" class="es-label-pill-col">
          <div style="background:linear-gradient(135deg,#16a34a,#22c55e);color:#fff;font-size:0.68rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;padding:6px 16px;border-radius:999px;margin-bottom:14px;box-shadow:0 4px 16px rgba(22,163,74,0.28);white-space:nowrap;">HOW IT SCANS</div>
          <div style="flex:1;width:2px;background:linear-gradient(180deg,#16a34a 0%,rgba(22,163,74,0.18) 80%,rgba(22,163,74,0.04) 100%);border-radius:2px;min-height:200px;"></div>
        </div>

        <!-- RIGHT: all section content — no extra border, text aligns to left edge -->
        <div style="flex:1;min-width:0;">

          <!-- segue text -->
          <div style="margin-bottom:40px;">
            <div style="font-size:0.72rem;font-weight:700;color:#16a34a;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">The Scan Process</div>
            <p style="font-size:1.08rem;line-height:1.7;color:#344a5e;max-width:640px;margin:0;"><strong>Five automated steps</strong> — from a secure read-only connection to prioritized, fix-ready output. No data ever leaves your environment. Every finding is deterministic, evidence-linked, and reproducible.</p>
          </div>

          <!-- heading + body -->
          <div style="max-width:720px;margin-bottom:56px;">
            <div class="es-pill" style="display:inline-flex;margin-bottom:16px;"><i class="fas fa-cogs"></i> Workflow Process</div>
            <h2 class="es-h2" style="margin-bottom:16px;">How <span class="es-gradient-text">ThunderScan Works</span></h2>
            <p class="es-body" style="margin-top:0;font-size:0.97rem;line-height:1.75;color:var(--es-text);">ThunderScan works by <strong style="color:#16a34a;">securely</strong> connecting to your database in read-only mode and performing a deep, automated evaluation of your entire schema and underlying data. Once you establish a secure connection, ThunderScan extracts metadata — including tables, keys, indexes, constraints, and structural relationships — then applies both <strong style="color:#1B6CA8;">deterministic checks and AI-driven semantic analysis</strong> to identify design quality issues, referential integrity gaps, normalization problems, and missing indexes. Beyond the structural assessment, it also scans for <strong style="color:#02203E;">sensitive data exposure, compliance risks</strong> (e.g., SOC 2/GDPR), and data quality issues such as completeness, consistency, and duplicate records, generating prioritized findings and detailed scorecards that quantify both architectural health and AI readiness.</p>
          </div>

          <!-- 3 Phase labels -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:52px;" class="es-3col-grid es-reveal">
            <div class="es-card" style="text-align:center;padding:24px 20px;border-color:rgba(22,163,74,0.25);background:linear-gradient(160deg,rgba(22,163,74,0.04) 0%,#fff 100%);">
              <div class="es-icon-box" style="margin:0 auto 14px;width:44px;height:44px;border-radius:12px;background:rgba(22,163,74,0.1);border-color:rgba(22,163,74,0.2);"><i class="fas fa-plug" style="color:#16a34a;"></i></div>
              <h4 style="font-size:0.95rem;font-weight:700;color:#16a34a;margin-bottom:4px;">Secure Connection</h4>
              <p style="font-size:0.8rem;color:var(--es-gray);">Steps 1–2: Establish &amp; sample</p>
            </div>
            <div class="es-card" style="text-align:center;padding:24px 20px;border-color:rgba(27,108,168,0.2);">
              <div class="es-icon-box" style="margin:0 auto 14px;width:44px;height:44px;border-radius:12px;"><i class="fas fa-robot"></i></div>
              <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">AI Analysis</h4>
              <p style="font-size:0.8rem;color:var(--es-gray);">Step 3: Pattern detection</p>
            </div>
            <div class="es-card" style="text-align:center;padding:24px 20px;">
              <div class="es-icon-box" style="margin:0 auto 14px;width:44px;height:44px;border-radius:12px;"><i class="fas fa-file-code"></i></div>
              <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;">Actionable Output</h4>
              <p style="font-size:0.8rem;color:var(--es-gray);">Steps 4–5: Reports &amp; fixes</p>
            </div>
          </div>

          <!-- 5 Steps horizontal -->
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:0;overflow-x:auto;padding-bottom:8px;" class="es-steps-row">
        <!-- Step 1 -->
        <div style="flex:1;min-width:140px;text-align:center;">
          <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;box-shadow:0 6px 20px rgba(27,108,168,0.3);">1</div>
          <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Connect</h4>
          <p style="font-size:0.8rem;color:var(--es-gray);"><span style="color:#16a34a;font-weight:600;">Secure</span> read-only access via JDBC/ODBC</p>
        </div>
        <div style="width:32px;height:2px;background:linear-gradient(90deg,rgba(27,108,168,0.3),rgba(27,108,168,0.6));align-self:28px;margin-top:28px;flex-shrink:0;"></div>
        <!-- Step 2 -->
        <div style="flex:1;min-width:140px;text-align:center;">
          <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;box-shadow:0 6px 20px rgba(27,108,168,0.3);">2</div>
          <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Scan</h4>
          <p style="font-size:0.8rem;color:var(--es-gray);">Metadata extraction &amp; sampling</p>
        </div>
        <div style="width:32px;height:2px;background:linear-gradient(90deg,rgba(27,108,168,0.3),rgba(27,108,168,0.6));align-self:28px;margin-top:28px;flex-shrink:0;"></div>
        <!-- Step 3 -->
        <div style="flex:1;min-width:140px;text-align:center;">
          <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;box-shadow:0 6px 20px rgba(27,108,168,0.3);">3</div>
          <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Analyze</h4>
          <p style="font-size:0.8rem;color:var(--es-gray);">AI-driven pattern &amp; anomaly detection</p>
        </div>
        <div style="width:32px;height:2px;background:linear-gradient(90deg,rgba(27,108,168,0.3),rgba(27,108,168,0.6));align-self:28px;margin-top:28px;flex-shrink:0;"></div>
        <!-- Step 4 -->
        <div style="flex:1;min-width:140px;text-align:center;">
          <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#E7BD73,#ffce7e);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;box-shadow:0 6px 20px rgba(231,189,115,0.35);">4</div>
          <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Report</h4>
          <p style="font-size:0.8rem;color:var(--es-gray);">Prioritized findings &amp; scorecards</p>
        </div>
        <div style="width:32px;height:2px;background:linear-gradient(90deg,rgba(231,189,115,0.3),rgba(231,189,115,0.6));align-self:28px;margin-top:28px;flex-shrink:0;"></div>
        <!-- Step 5 -->
        <div style="flex:1;min-width:140px;text-align:center;">
          <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#4ade80);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;box-shadow:0 6px 20px rgba(34,197,94,0.3);">5</div>
          <h4 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);margin-bottom:6px;">Remediate</h4>
          <p style="font-size:0.8rem;color:var(--es-gray);">Auto-generated fix scripts</p>
        </div>
      </div>

        </div><!-- /right column -->
      </div><!-- /flex row -->

    </div>
  </section>

  <!-- HOW → WHAT transition bridge -->
  <div style="background:linear-gradient(90deg,rgba(22,163,74,0.04) 0%,rgba(27,108,168,0.06) 50%,rgba(22,163,74,0.04) 100%);border-top:1px solid rgba(27,108,168,0.1);border-bottom:1px solid rgba(27,108,168,0.1);padding:22px 0;margin-top:4px;">
    <div style="max-width:1140px;margin:0 auto;padding:0 64px;display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;" class="es-how-what-bridge-inner">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#16a34a,#22c55e);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-check" style="color:#fff;font-size:0.7rem;"></i></div>
        <span style="font-size:0.82rem;font-weight:600;color:#344a5e;">Now you know <em>how</em> it scans.</span>
      </div>
      <div style="width:40px;height:1px;background:linear-gradient(90deg,rgba(22,163,74,0.3),rgba(27,108,168,0.3));" class="es-bridge-divider"></div>
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-arrow-down" style="color:#fff;font-size:0.7rem;"></i></div>
        <span style="font-size:0.82rem;font-weight:600;color:#344a5e;">Next: see exactly <em>what</em> it examines across three dimensions.</span>
      </div>
    </div>
  </div>

  <div class="es-divider"></div>

  <!-- ============================================================ 6 ANTI-PATTERNS -->
  <section id="features" class="es-section" style="padding-bottom:52px;padding-top:72px;">
    <div class="es-container">

      <!-- Single left column: pill + vertical line spanning the whole section -->
      <div style="display:flex;align-items:stretch;gap:0;" class="es-reveal es-scan-section-row">

        <!-- LEFT: pill + continuous vertical line (sole border) -->
        <div style="flex-shrink:0;display:flex;flex-direction:column;align-items:center;margin-right:36px;" class="es-label-pill-col">
          <div style="background:linear-gradient(135deg,#1B6CA8,#6AAFD6);color:#fff;font-size:0.68rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;padding:6px 16px;border-radius:999px;margin-bottom:14px;box-shadow:0 4px 16px rgba(27,108,168,0.28);white-space:nowrap;">WHAT IT SCANS</div>
          <div style="flex:1;width:2px;background:linear-gradient(180deg,#1B6CA8 0%,rgba(27,108,168,0.18) 80%,rgba(27,108,168,0.04) 100%);border-radius:2px;min-height:200px;"></div>
        </div>

        <!-- RIGHT: all section content — no extra border, text aligns to left edge -->
        <div style="flex:1;min-width:0;">

          <!-- segue text -->
          <div style="margin-bottom:40px;">
            <div style="font-size:0.72rem;font-weight:700;color:#1B6CA8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">The Scan Coverage</div>
            <p style="font-size:1.08rem;line-height:1.7;color:#344a5e;max-width:640px;margin:0;"><strong>Three dimensions</strong> — structural architecture, security &amp; compliance, and AI readiness — evaluated in a single automated pass. Unlike point tools, ThunderScan gives you a unified health picture you can act on immediately.</p>
          </div>

          <!-- heading + body -->
          <div style="max-width:720px;margin-bottom:56px;">
            <div class="es-pill" style="display:inline-flex;margin-bottom:16px;"><i class="fas fa-robot"></i> Core Capabilities</div>
            <h2 class="es-h2" style="margin-bottom:16px;">Three dimensions of comprehensive <span class="es-gradient-text">Database Scan</span></h2>
            <p class="es-body" style="margin-top:0;font-size:0.97rem;line-height:1.75;color:var(--es-text);">ThunderScan covers the three dimensions that determine whether a database is production-grade, compliant, and AI-ready. Each dimension maps to a distinct failure mode that teams typically discover too late — during an incident, an audit, or a failed ML training run. Unlike point tools that check one thing in isolation, ThunderScan evaluates all three in a single automated pass, giving engineering and data teams a unified health picture they can act on immediately.</p>
          </div>

          <!-- 3 Pillars -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-bottom:48px;" class="es-3col-grid">

            <div class="es-card">
              <div class="es-icon-box"><i class="fas fa-project-diagram"></i></div>
              <h3 class="es-h3" style="margin-bottom:10px;">Database Schema &amp; Architecture</h3>
              <p class="es-small" style="margin-bottom:18px;">Complete structural analysis of your database design and relationships — identify God-tables, EAV creep, and normalization violations before they compound.</p>
              <div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Referential Integrity &amp; FK validation</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Normalization (1NF–3NF) analysis</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Index optimization &amp; missing index detection</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Multi-tenant Row-Level Security audit</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Maturity scoring (0–5 scale)</div>
              </div>
            </div>

            <div class="es-card" style="border-color:rgba(27,108,168,0.2);background:linear-gradient(180deg,rgba(27,108,168,0.02) 0%,#fff 100%);">
              <div class="es-icon-box" style="background:rgba(231,189,115,0.1);border-color:rgba(231,189,115,0.2);">
                <i class="fas fa-shield-alt" style="color:var(--es-gold);"></i>
              </div>
              <h3 class="es-h3" style="margin-bottom:10px;">Data Integrity &amp; Security</h3>
              <p class="es-small" style="margin-bottom:18px;">SOC2, GDPR, and HIPAA readiness validation. Detect PII sprawl, weak hashing, tenant leaks, and <span style="color:#16a34a;font-weight:600;">encryption</span> gaps before auditors do.</p>
              <div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>PII/PHI detection &amp; classification matrix</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Encryption &amp; hashing verification (Argon2/bcrypt)</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>SOC2 Type II readiness controls</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>RBAC &amp; access controls audit</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Immutable audit trail validation</div>
              </div>
            </div>

            <div class="es-card">
              <div class="es-icon-box"><i class="fas fa-brain"></i></div>
              <h3 class="es-h3" style="margin-bottom:10px;">Data Quality &amp; AI Readiness</h3>
              <p class="es-small" style="margin-bottom:18px;">8-dimension data quality framework mapped to AI/ML readiness. Your data must be clean, consistent, and complete before AI can add value.</p>
              <div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Completeness ≥99% validation</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Consistency &amp; accuracy scoring</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Duplicate detection &amp; uniqueness checks</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Feature engineering readiness assessment</div>
                <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Vector/embedding schema optimization</div>
              </div>
            </div>
          </div>

          <!-- 8 Data Quality Dimensions -->
          <div style="background:linear-gradient(135deg,var(--es-bg-soft) 0%,rgba(27,108,168,0.03) 100%);border:1px solid var(--es-border-soft);border-radius:20px;padding:36px;margin-bottom:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
              <div>
                <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:6px;">Framework</div>
                <h3 class="es-h3" style="font-size:1.2rem;">8 Data Quality Dimensions ThunderScan Measures</h3>
              </div>
              <div style="font-size:0.8rem;color:var(--es-gray);">Production-grade target benchmarks</div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;" class="es-4col-grid">
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:#16a34a;margin-bottom:4px;">≥99%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Completeness</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">No critical NULLs in required fields</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:#16a34a;margin-bottom:4px;">≥98%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Accuracy</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Values conform to expected formats</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:#16a34a;margin-bottom:4px;">100%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Consistency</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">No conflicting records across tables</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:#16a34a;margin-bottom:4px;">≥99%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Validity</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Data conforms to business rules</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:var(--es-gold);margin-bottom:4px;">≤0.1%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Uniqueness</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Duplicate records below threshold</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:var(--es-gold);margin-bottom:4px;">≤5 min</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Timeliness</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Data freshness for operational use</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:#16a34a;margin-bottom:4px;">0%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Integrity</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Zero orphaned FK records allowed</div>
              </div>
              <div style="background:var(--es-white);border:1px solid var(--es-border);border-radius:12px;padding:16px;">
                <div style="font-size:1.2rem;font-weight:800;color:var(--es-purple);margin-bottom:4px;">100%</div>
                <div style="font-size:0.82rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Traceability</div>
                <div style="font-size:0.73rem;color:var(--es-gray);">Full audit trail on all changes</div>
              </div>
            </div>
          </div>

        </div><!-- /right column -->
      </div><!-- /flex row -->

    </div>
  </section>


  <!-- ============================================================ MEET THOR -->
  <section class="es-section es-bg-soft">
    <div class="es-container">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;" class="es-2col-grid">
        <div>
          <div class="es-pill"><i class="fas fa-microchip"></i> AI Agent</div>
          <h2 class="es-h2" style="margin-bottom:16px;">
            What is <span class="es-gradient-text">THOR?</span>
          </h2>
          <p class="es-body" style="margin-bottom:32px;">
            <strong style="color:var(--es-purple);font-weight:600;">THOR (Transformer Heuristics for On-Demand Retrieval)</strong>, the AI Agent that leverages proprietary <strong style="color:var(--es-navy);font-weight:600;">Text-to-SQL (T2S)</strong> to translate natural language into secure, optimized database actions. THOR allows you to <strong>talk to the data</strong>.
          </p>

          <div style="display:flex;flex-direction:column;gap:20px;">
            <div style="display:flex;gap:16px;align-items:flex-start;">
              <div class="es-icon-box" style="width:44px;height:44px;border-radius:12px;margin-bottom:0;flex-shrink:0;">
                <i class="fas fa-sitemap" style="font-size:1.1rem;"></i>
              </div>
              <div>
                <h4 class="es-h3" style="font-size:1rem;margin-bottom:4px;">Deep Schema Understanding</h4>
                <p class="es-small">Instantly maps natural language to complex table structures — no manual schema navigation.</p>
              </div>
            </div>
            <div style="display:flex;gap:16px;align-items:flex-start;">
              <div class="es-icon-box" style="width:44px;height:44px;border-radius:12px;margin-bottom:0;flex-shrink:0;background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.15);">
                <i class="fas fa-lock" style="font-size:1.1rem;color:#16a34a;"></i>
              </div>
              <div>
                <h4 class="es-h3" style="font-size:1rem;margin-bottom:4px;">Safe Read-Only Access</h4>
                <p class="es-small">Analyzes data without risking integrity or production stability. Zero write access.</p>
              </div>
            </div>
            <div style="display:flex;gap:16px;align-items:flex-start;">
              <div class="es-icon-box" style="width:44px;height:44px;border-radius:12px;margin-bottom:0;flex-shrink:0;background:rgba(231,189,115,0.1);border-color:rgba(231,189,115,0.2);">
                <i class="fas fa-bolt" style="font-size:1.1rem;color:var(--es-gold);"></i>
              </div>
              <div>
                <h4 class="es-h3" style="font-size:1rem;margin-bottom:4px;">Instant Remediation</h4>
                <p class="es-small">Generates precise SQL fixes automatically — cutting investigation time by <strong style="color:var(--es-purple);">90%</strong>.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Insight engine workflow card -->
        <div class="es-card" style="padding:32px;">
          <h3 class="es-h3" style="margin-bottom:6px;">Insight Engine Workflow</h3>
          <p class="es-small" style="margin-bottom:28px;">From natural language to actionable business intelligence.</p>

          <div style="display:flex;flex-direction:column;gap:0;">
            <!-- Step 1 -->
            <div style="display:flex;gap:16px;align-items:flex-start;padding-bottom:20px;position:relative;">
              <div style="display:flex;flex-direction:column;align-items:center;">
                <div class="es-step-num">1</div>
                <div style="width:2px;flex:1;background:linear-gradient(to bottom,rgba(27,108,168,0.3),transparent);margin-top:8px;height:28px;"></div>
              </div>
              <div style="padding-top:6px;">
                <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-gray);margin-bottom:2px;">DB Schema</div>
                <div style="font-size:0.9rem;font-weight:600;color:var(--es-navy);">Structure Metadata &amp; Constraints</div>
              </div>
            </div>
            <!-- Step 2 -->
            <div style="display:flex;gap:16px;align-items:flex-start;padding-bottom:20px;">
              <div style="display:flex;flex-direction:column;align-items:center;">
                <div class="es-step-num">2</div>
                <div style="width:2px;flex:1;background:linear-gradient(to bottom,rgba(27,108,168,0.3),transparent);margin-top:8px;height:28px;"></div>
              </div>
              <div style="padding-top:6px;">
                <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-gray);margin-bottom:2px;">Text to SQL</div>
                <div style="font-size:0.9rem;font-weight:600;color:var(--es-navy);">LLM Logic Converter</div>
              </div>
            </div>
            <!-- Step 3 -->
            <div style="display:flex;gap:16px;align-items:flex-start;padding-bottom:20px;">
              <div style="display:flex;flex-direction:column;align-items:center;">
                <div class="es-step-num">3</div>
                <div style="width:2px;flex:1;background:linear-gradient(to bottom,rgba(27,108,168,0.3),transparent);margin-top:8px;height:28px;"></div>
              </div>
              <div style="padding-top:6px;">
                <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-gray);margin-bottom:2px;">Execution</div>
                <div style="font-size:0.9rem;font-weight:600;color:var(--es-navy);">Read-Only Query on SaaS DB</div>
              </div>
            </div>
            <!-- Step 4 -->
            <div style="display:flex;gap:16px;align-items:flex-start;">
              <div class="es-step-num" style="background:linear-gradient(135deg,#E7BD73,#ffce7e);box-shadow:0 4px 14px rgba(231,189,115,0.35);">4</div>
              <div style="padding-top:6px;">
                <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-gray);margin-bottom:2px;">Insights</div>
                <div style="font-size:0.9rem;font-weight:600;color:var(--es-navy);">Structured Data &amp; Business Context</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- THOR CTA -->
      <div style="margin-top:56px;text-align:center;">
        <div style="display:inline-flex;flex-direction:column;align-items:center;gap:16px;background:#fff;border:1px solid #E0E8F5;border-radius:20px;padding:40px 48px;box-shadow:0 4px 24px rgba(2,32,62,0.07);">
          <div style="width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#02203E,#1B6CA8);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(2,32,62,0.2);">
            <i class="fas fa-comments" style="color:#E7BD73;font-size:1.2rem;"></i>
          </div>
          <div>
            <div style="font-size:1.15rem;font-weight:800;color:#02203E;letter-spacing:-0.02em;margin-bottom:6px;">See THOR in Action</div>
            <div style="font-size:0.88rem;color:#4D526C;max-width:360px;line-height:1.6;">Ask questions in plain English and watch THOR turn them into instant data insights — no SQL required.</div>
          </div>
          <a href="/app/thor-talk2db" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;padding:13px 28px;background:#02203E;color:#E7BD73;font-size:0.9rem;font-weight:700;border-radius:10px;text-decoration:none;letter-spacing:0.01em;box-shadow:0 4px 18px rgba(2,32,62,0.25);transition:opacity 0.2s,transform 0.15s;" onmouseover="this.style.opacity='0.88';this.style.transform='translateY(-1px)'" onmouseout="this.style.opacity='1';this.style.transform='translateY(0)'">
            <i class="fas fa-bolt"></i> Try THOR Demo
          </a>
        </div>
      </div>

    </div>
  </section>
  <section id="security" class="es-section es-bg-soft">
    <div class="es-container">
      <div style="text-align:center;max-width:620px;margin:0 auto 56px;">
        <div class="es-pill"><i class="fas fa-shield-alt"></i> Security</div>
        <h2 class="es-h2">Your Data is <span style="color:#16a34a;">Protected</span></h2>
        <p class="es-body" style="margin-top:14px;">Multi-layer security architecture ensures your data never leaves your control — trust Thor ThunderScan with complete confidence.</p>
      </div>

      <!-- eSapiens image: DB shield diagram -->
      <div class="es-reveal es-img-glint" style="max-width:680px;margin:0 auto 40px;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(27,108,168,0.1);">
        <img src="/static/esapiens-img2.png" alt="Secure database connections diagram" style="width:100%;display:block;border-radius:20px;" loading="lazy"/>
      </div>

      <!-- Security flow diagram -->
      <div class="es-card" style="padding:40px;margin-bottom:40px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;overflow-x:auto;padding-bottom:8px;">

          <div class="es-flow-node">
            <div class="es-flow-icon"><i class="fas fa-user" style="font-size:1.3rem;"></i></div>
            <span style="font-size:0.82rem;font-weight:600;color:var(--es-navy);">You</span>
            <span style="font-size:0.72rem;color:var(--es-gray);">Initiate Scan</span>
          </div>

          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:80px;">
            <div style="height:2px;background:linear-gradient(90deg,rgba(27,108,168,0.2),rgba(27,108,168,0.6),rgba(27,108,168,0.2));width:100%;"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
              <span style="font-size:0.68rem;background:var(--es-purple-tint);color:var(--es-purple);padding:2px 8px;border-radius:10px;white-space:nowrap;">TLS 1.3 / SSH</span>
              <span style="font-size:0.68rem;background:var(--es-purple-tint);color:var(--es-purple);padding:2px 8px;border-radius:10px;white-space:nowrap;">IP Whitelisted</span>
            </div>
          </div>

          <div class="es-flow-node">
            <div class="es-flow-icon"><i class="fas fa-bolt" style="font-size:1.3rem;"></i></div>
            <span style="font-size:0.82rem;font-weight:600;color:var(--es-navy);">ThunderScan</span>
            <span style="font-size:0.72rem;color:var(--es-gray);">Metadata Only</span>
          </div>

          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:80px;">
            <div style="height:2px;background:linear-gradient(90deg,rgba(34,197,94,0.2),rgba(34,197,94,0.6),rgba(34,197,94,0.2));width:100%;"></div>
            <span style="font-size:0.68rem;background:rgba(34,197,94,0.08);color:#16a34a;padding:2px 8px;border-radius:10px;">Read-Only Access</span>
          </div>

          <div class="es-flow-node">
            <div class="es-flow-icon" style="background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.2);">
              <i class="fas fa-database" style="font-size:1.3rem;color:#16a34a;"></i>
            </div>
            <span style="font-size:0.82rem;font-weight:600;color:var(--es-navy);">Your DB</span>
            <span style="font-size:0.72rem;color:var(--es-gray);">No Write Access</span>
          </div>

          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:80px;">
            <div style="height:2px;background:linear-gradient(90deg,rgba(231,189,115,0.2),rgba(231,189,115,0.6),rgba(231,189,115,0.2));width:100%;"></div>
            <span style="font-size:0.68rem;background:rgba(231,189,115,0.1);color:var(--es-gold);padding:2px 8px;border-radius:10px;">Ephemeral Results</span>
          </div>

          <div class="es-flow-node">
            <div class="es-flow-icon" style="background:rgba(231,189,115,0.08);border-color:rgba(231,189,115,0.2);">
              <i class="fas fa-file-alt" style="font-size:1.3rem;color:var(--es-gold);"></i>
            </div>
            <span style="font-size:0.82rem;font-weight:600;color:var(--es-navy);">Report</span>
            <span style="font-size:0.72rem;color:var(--es-gray);">Zero Storage</span>
          </div>

        </div>
      </div>

      <!-- 3 Security pillars -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-bottom:36px;" class="es-3col-grid es-reveal">
        <div class="es-card" style="text-align:center;padding:32px 24px;">
          <div class="es-icon-box" style="width:56px;height:56px;border-radius:50%;margin:0 auto 18px;background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.15);">
            <i class="fas fa-lock" style="font-size:1.4rem;color:#16a34a;"></i>
          </div>
          <h3 class="es-h3" style="margin-bottom:8px;">Read-Only &amp; <span style="color:#16a34a;">Safe</span></h3>
          <p class="es-small">Thor connects strictly in read-only mode. Permissions verified before every scan. Zero risk of data modification.</p>
        </div>
        <div class="es-card" style="text-align:center;padding:32px 24px;border-color:rgba(27,108,168,0.2);">
          <div class="es-icon-box" style="width:56px;height:56px;border-radius:50%;margin:0 auto 18px;">
            <i class="fas fa-shield-alt" style="font-size:1.4rem;"></i>
          </div>
          <h3 class="es-h3" style="margin-bottom:8px;">End-to-End <span style="color:#16a34a;">Encryption</span></h3>
          <p class="es-small">All data in transit <span style="color:#16a34a;font-weight:600;">protected</span> via SSH tunnels and SSL/TLS. Credentials <span style="color:#16a34a;font-weight:600;">encrypted</span> using Hardware Security Modules (HSM).</p>
        </div>
        <div class="es-card" style="text-align:center;padding:32px 24px;">
          <div class="es-icon-box" style="width:56px;height:56px;border-radius:50%;margin:0 auto 18px;background:rgba(239,68,68,0.06);border-color:rgba(239,68,68,0.12);">
            <i class="fas fa-trash-alt" style="font-size:1.4rem;color:#ef4444;"></i>
          </div>
          <h3 class="es-h3" style="margin-bottom:8px;">Zero Data Retention</h3>
          <p class="es-small">Metadata analyzed in memory and discarded after reporting. Your customer records are never stored on our servers.</p>
        </div>
      </div>

      <!-- Trust badges -->
      <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
        <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> Enterprise-grade <span style="color:#16a34a;font-weight:700;">Security</span></div>
        <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> <span style="color:#16a34a;font-weight:700;">SOC2</span> Compliant Infrastructure</div>
        <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> Your Database Secrets Stay Yours</div>
        <div class="es-trust-badge"><span class="dot" style="background:#16a34a;"></span> TLS 1.3 <span style="color:#16a34a;font-weight:700;">Encrypted</span></div>
      </div>
    </div>
  </section>

  <div class="es-divider"></div>

  <!-- ============================================================ ROI / BUSINESS IMPACT -->
  <section id="roi" class="es-section es-bg-soft">
    <div class="es-container">
      <div style="text-align:center;max-width:640px;margin:0 auto 56px;">
        <div class="es-pill"><i class="fas fa-chart-line"></i> ROI &amp; Business Impact</div>
        <h2 class="es-h2" style="margin-bottom:16px;">ROI for <span class="es-gradient-text">Database Excellence</span></h2>
        <p class="es-body">ThunderScan's ROI is simple: the cost avoidance from one prevented incident typically exceeds the entire annual investment. Industry data: <strong style="color:var(--es-navy);">39% of teams still use manual testing</strong> — every one is a deployment risk. <strong style="color:var(--es-navy);">61% have undergone compliance audits</strong> (81% in finance). Here's the math.</p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:28px;margin-bottom:40px;" class="es-3col-grid">

        <!-- Cost Avoidance -->
        <div class="es-card" style="padding:28px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.12);display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-shield-alt" style="color:#ef4444;font-size:1rem;"></i>
            </div>
            <h3 class="es-h3" style="font-size:1rem;">Cost Avoidance</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Tenant leak incident</span>
              <span style="font-size:0.88rem;font-weight:700;color:#ef4444;">$500K+</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Average data breach cost</span>
              <span style="font-size:0.88rem;font-weight:700;color:#ef4444;">$4.5M</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">50% of hybrid orgs hit a security incident</span>
              <span style="font-size:0.88rem;font-weight:700;color:#f97316;">1 in 2</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">
              <span style="font-size:0.82rem;color:var(--es-gray);">Scale refactor cost</span>
              <span style="font-size:0.88rem;font-weight:700;color:#f97316;">$500K–$3M</span>
            </div>
          </div>
        </div>

        <!-- Revenue Enablement -->
        <div class="es-card" style="padding:28px;border-color:rgba(27,108,168,0.2);background:linear-gradient(180deg,rgba(27,108,168,0.02) 0%,#fff 100%);">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <div style="width:42px;height:42px;border-radius:11px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-rocket" style="color:var(--es-purple);font-size:1rem;"></i>
            </div>
            <h3 class="es-h3" style="font-size:1rem;">Revenue Enablement</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">AI features ship faster (AI-ready schema)</span>
              <span style="font-size:0.88rem;font-weight:700;color:var(--es-purple);">30% faster</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Compliance deal unlocks</span>
              <span style="font-size:0.88rem;font-weight:700;color:var(--es-purple);">$500K+</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Avoid abandoned AI projects (60% at risk)</span>
              <span style="font-size:0.88rem;font-weight:700;color:var(--es-purple);">Save 2–3 yrs</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">
              <span style="font-size:0.82rem;color:var(--es-gray);">ARPU uplift from production AI features</span>
              <span style="font-size:0.88rem;font-weight:700;color:var(--es-purple);">20% uplift</span>
            </div>
          </div>
        </div>

        <!-- Infrastructure Savings -->
        <div class="es-card" style="padding:28px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <div style="width:42px;height:42px;border-radius:11px;background:rgba(231,189,115,0.1);border:1px solid rgba(231,189,115,0.2);display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-server" style="color:var(--es-gold);font-size:1rem;"></i>
            </div>
            <h3 class="es-h3" style="font-size:1rem;">Infrastructure Savings</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Compute reduction via partitioning</span>
              <span style="font-size:0.88rem;font-weight:700;color:#16a34a;">30–50%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Storage via archival &amp; cleanup</span>
              <span style="font-size:0.88rem;font-weight:700;color:#16a34a;">20–40%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.82rem;color:var(--es-gray);">Query time via index fixes</span>
              <span style="font-size:0.88rem;font-weight:700;color:#16a34a;">60–90%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">
              <span style="font-size:0.82rem;color:var(--es-gray);">Engineering hours saved/mo</span>
              <span style="font-size:0.88rem;font-weight:700;color:#16a34a;">40–80 hrs</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Hidden Cost: Team Coordination & Skill Debt -->
      <div style="background:linear-gradient(135deg,rgba(239,68,68,0.03) 0%,rgba(249,115,22,0.02) 100%);border:1px solid rgba(239,68,68,0.1);border-radius:16px;padding:28px 32px;margin-bottom:28px;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
          <i class="fas fa-users" style="color:#f97316;font-size:1.1rem;"></i>
          <h3 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);">The Hidden Cost: Team Coordination Failures &amp; Skill Debt from Poor Schema</h3>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;" class="es-4col-grid">
          <div style="background:#fff;border:1px solid var(--es-border);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:1.7rem;font-weight:800;background:linear-gradient(135deg,#ef4444,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:5px;">49%</div>
            <div style="font-size:0.8rem;font-weight:600;color:var(--es-navy);margin-bottom:3px;">Report job-description mismatch</div>
            <div style="font-size:0.71rem;color:var(--es-gray);">Rapid AI shifts mean teams don't know who owns schema health</div>
          </div>
          <div style="background:#fff;border:1px solid var(--es-border);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:1.7rem;font-weight:800;background:linear-gradient(135deg,#f97316,#E7BD73);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:5px;">48%</div>
            <div style="font-size:0.8rem;font-weight:600;color:var(--es-navy);margin-bottom:3px;">Skill-set &amp; training barriers</div>
            <div style="font-size:0.71rem;color:var(--es-gray);">Teams lack expertise to audit and fix schema problems proactively</div>
          </div>
          <div style="background:#fff;border:1px solid var(--es-border);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:1.7rem;font-weight:800;background:linear-gradient(135deg,#1B6CA8,#2D8CC4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:5px;">76%</div>
            <div style="font-size:0.8rem;font-weight:600;color:var(--es-navy);margin-bottom:3px;">Organizations offer AI guidance</div>
            <div style="font-size:0.71rem;color:var(--es-gray);">Yet 60% of AI projects still fail on data quality — guidance alone isn't enough</div>
          </div>
          <div style="background:#fff;border:1px solid var(--es-border);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:1.7rem;font-weight:800;background:linear-gradient(135deg,#16a34a,#22c55e);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:5px;">40–80</div>
            <div style="font-size:0.8rem;font-weight:600;color:var(--es-navy);margin-bottom:3px;">Engineering hours saved / month</div>
            <div style="font-size:0.71rem;color:var(--es-gray);">When ThunderScan replaces manual schema audits and testing scripts</div>
          </div>
        </div>
      </div>

      <!-- ROI Formula -->
      <div style="background:linear-gradient(135deg,var(--es-navy) 0%,#061828 100%);border-radius:20px;padding:36px;color:#fff;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
          <div style="width:44px;height:44px;border-radius:11px;background:rgba(27,108,168,0.2);border:1px solid rgba(27,108,168,0.3);display:flex;align-items:center;justify-content:center;">
            <i class="fas fa-calculator" style="color:#6AAFD6;font-size:1rem;"></i>
          </div>
          <h3 style="font-size:1.1rem;font-weight:700;color:#fff;">ROI Formula</h3>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:12px;align-items:center;" class="roi-formula-grid">
          <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:rgba(255,255,255,0.4);margin-bottom:6px;">Component 1</div>
            <div style="font-size:0.88rem;font-weight:600;color:#6AAFD6;">Cost Avoidance</div>
            <div style="font-size:0.72rem;color:rgba(255,255,255,0.4);margin-top:4px;">(incidents prevented)</div>
          </div>
          <div style="font-size:1.5rem;font-weight:300;color:rgba(255,255,255,0.3);text-align:center;">+</div>
          <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:rgba(255,255,255,0.4);margin-bottom:6px;">Component 2</div>
            <div style="font-size:0.88rem;font-weight:600;color:#6AAFD6;">Revenue Uplift</div>
            <div style="font-size:0.72rem;color:rgba(255,255,255,0.4);margin-top:4px;">(AI features, deals)</div>
          </div>
          <div style="font-size:1.5rem;font-weight:300;color:rgba(255,255,255,0.3);text-align:center;">+</div>
          <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:rgba(255,255,255,0.4);margin-bottom:6px;">Component 3</div>
            <div style="font-size:0.88rem;font-weight:600;color:#6AAFD6;">Infra Savings</div>
            <div style="font-size:0.72rem;color:rgba(255,255,255,0.4);margin-top:4px;">(compute, storage)</div>
          </div>
          <div style="font-size:1.5rem;font-weight:300;color:rgba(255,255,255,0.3);text-align:center;">−</div>
          <div style="background:rgba(27,108,168,0.15);border:1px solid rgba(27,108,168,0.3);border-radius:12px;padding:16px;text-align:center;">
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:rgba(106,175,214,0.6);margin-bottom:6px;">Investment</div>
            <div style="font-size:0.88rem;font-weight:700;color:#6AAFD6;">ThunderScan</div>
            <div style="font-size:0.72rem;color:rgba(106,175,214,0.5);margin-top:4px;">(total cost)</div>
          </div>
        </div>
        <style>
          @media (max-width: 900px) {
            .roi-formula-grid { grid-template-columns: 1fr !important; }
          }
        </style>
      </div>
    </div>
  </section>

  <div class="es-divider"></div>

  <!-- ============================================================ ANALYSIS SECTION -->
  <section id="roadmap-report" class="es-section">
    <div class="es-container" style="max-width:740px;">
      <div style="text-align:center;max-width:580px;margin:0 auto 56px;">
        <div class="es-pill"><i class="fas fa-road"></i> Deployment Strategy</div>
        <h2 class="es-h2">Implementation Roadmap</h2>
        <p class="es-body" style="margin-top:14px;">From initial connection to continuous monitoring in 6 weeks.</p>
        <p style="font-size:0.78rem;color:var(--es-gray);margin-top:8px;font-style:italic;">Timeline estimates based on typical enterprise environments.</p>
      </div>

      <div style="position:relative;padding-left:52px;">
        <div class="es-timeline-line"></div>

        <!-- Week 1-2 -->
        <div style="position:relative;margin-bottom:28px;">
          <div style="position:absolute;left:-43px;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);box-shadow:0 4px 12px rgba(27,108,168,0.4);border:3px solid #fff;"></div>
          <div class="es-card" style="padding:22px 24px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <h3 class="es-h3" style="font-size:1rem;">Setup &amp; Discovery</h3>
              <span style="font-size:0.78rem;font-weight:600;color:var(--es-purple);background:var(--es-purple-tint);padding:3px 12px;border-radius:20px;">Week 1–2</span>
            </div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Establish <span style="color:#16a34a;font-weight:600;">secure</span> connection &amp; map schema metadata</div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Generate initial health scorecard &amp; priority findings</div>
          </div>
        </div>

        <!-- Week 2-3 -->
        <div style="position:relative;margin-bottom:28px;">
          <div style="position:absolute;left:-43px;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);box-shadow:0 4px 12px rgba(27,108,168,0.4);border:3px solid #fff;"></div>
          <div class="es-card" style="padding:22px 24px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <h3 class="es-h3" style="font-size:1rem;">Remediation Plan</h3>
              <span style="font-size:0.78rem;font-weight:600;color:var(--es-purple);background:var(--es-purple-tint);padding:3px 12px;border-radius:20px;">Week 2–3</span>
            </div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Review critical findings &amp; approve fix scripts</div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Establish AI-readiness criteria benchmarks</div>
          </div>
        </div>

        <!-- Week 3-6 -->
        <div style="position:relative;margin-bottom:28px;">
          <div style="position:absolute;left:-43px;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#E7BD73,#ffce7e);box-shadow:0 4px 12px rgba(231,189,115,0.4);border:3px solid #fff;"></div>
          <div class="es-card" style="padding:22px 24px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <h3 class="es-h3" style="font-size:1rem;">Implementation</h3>
              <span style="font-size:0.78rem;font-weight:600;color:var(--es-gold);background:rgba(231,189,115,0.1);padding:3px 12px;border-radius:20px;">Week 3–6</span>
            </div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Execute validated schema optimizations &amp; fixes</div>
            <div class="es-check-item"><span class="check-icon"><i class="fas fa-check"></i></span>Verify improvements with post-fix scans</div>
          </div>
        </div>

        <!-- Ongoing -->
        <div style="position:relative;">
          <div style="position:absolute;left:-43px;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#4ade80);box-shadow:0 4px 12px rgba(34,197,94,0.4);border:3px solid #fff;"></div>
          <div class="es-card" style="padding:22px 24px;border-color:rgba(34,197,94,0.2);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <h3 class="es-h3" style="font-size:1rem;">Monitoring</h3>
              <span style="font-size:0.78rem;font-weight:600;color:#16a34a;background:rgba(34,197,94,0.08);padding:3px 12px;border-radius:20px;">Ongoing</span>
            </div>
            <div class="es-check-item"><span class="check-icon" style="background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.2);"><i class="fas fa-check" style="color:#16a34a;"></i></span>Scheduled drift detection &amp; compliance monitoring</div>
            <div class="es-check-item"><span class="check-icon" style="background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.2);"><i class="fas fa-check" style="color:#16a34a;"></i></span>Continuous AI-readiness scoring &amp; alerting</div>
          </div>
        </div>
      </div>
    </div>

    <div class="es-divider" style="margin:56px 0;"></div>

    <div class="es-container">
      <div style="text-align:center;max-width:600px;margin:0 auto 48px;">
        <div class="es-pill"><i class="fas fa-chart-bar"></i> ThunderScan Analysis</div>
        <h2 class="es-h2">Sample Report</h2>
        <p class="es-body" style="margin-top:14px;">Real scorecards and auto-generated fix scripts for every finding.</p>
      </div>

      <!-- Tabs -->
      <div class="es-tabs" style="max-width:520px;margin:0 auto 40px;">
        <button class="es-tab-btn active" id="tab-design" onclick="showTab('design')">Database Design</button>
        <button class="es-tab-btn" id="tab-compliance" onclick="showTab('compliance')">Compliance</button>
        <button class="es-tab-btn" id="tab-aiready" onclick="showTab('aiready')">AI Readiness</button>
      </div>

      <!-- Panel: Database Design -->
      <div id="panel-design">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;" class="es-2col-grid">
          <div>
            <h3 class="es-h3" style="margin-bottom:8px;">Database Design Quality</h3>
            <p class="es-small" style="margin-bottom:24px;">Automated health checks ensuring referential integrity, structural normalization, and scalability.</p>

            <!-- Score card -->
            <div class="es-card" style="display:flex;align-items:center;gap:24px;margin-bottom:20px;padding:24px;">
              <div class="es-gauge-wrap" style="width:90px;height:90px;">
                <svg viewBox="0 0 100 100" width="90" height="90" style="transform:rotate(-90deg);">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--es-light-blue)" stroke-width="9"/>
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--es-purple)" stroke-width="9" stroke-dasharray="239" stroke-dashoffset="48" stroke-linecap="round"/>
                </svg>
                <div class="es-gauge-text">
                  <div style="font-size:1.5rem;font-weight:800;color:var(--es-purple);">80</div>
                  <div style="font-size:0.65rem;color:var(--es-gray);">score</div>
                </div>
              </div>
              <div>
                <div style="font-size:1.15rem;font-weight:700;color:#16a34a;margin-bottom:4px;">Good</div>
                <div style="font-size:0.82rem;color:var(--es-gray);margin-bottom:12px;">Design Health Score</div>
                <div style="display:flex;gap:16px;">
                  <div style="font-size:0.75rem;">
                    <div style="color:var(--es-purple);font-weight:600;margin-bottom:2px;">Keys &amp; Constraints</div>
                    <div style="color:var(--es-gray);">4 issues found</div>
                  </div>
                  <div style="font-size:0.75rem;">
                    <div style="color:var(--es-purple);font-weight:600;margin-bottom:2px;">Normalization</div>
                    <div style="color:var(--es-gray);">2 warnings</div>
                  </div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="es-card" style="padding:18px 20px;">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-key" style="color:var(--es-gold);margin-right:8px;"></i>Keys &amp; Referential Integrity</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Validates PK definitions and FK coverage to prevent orphaned records.</p>
              </div>
              <div class="es-card" style="padding:18px 20px;">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-table" style="color:var(--es-purple);margin-right:8px;"></i>Normalization Health (1NF–3NF)</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Identifies structural anti-patterns and redundant data creating technical debt.</p>
              </div>
              <div class="es-card" style="padding:18px 20px;">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-search" style="color:var(--es-purple);margin-right:8px;"></i>Index Optimization</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Flags missing indexes and removes unused duplicates based on query patterns.</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="es-h3" style="margin-bottom:16px;display:flex;align-items:center;gap:8px;">
              <i class="fas fa-magic" style="color:var(--es-gold);"></i> Auto-Remediation Script
            </h3>
            <div class="es-code-block" style="margin-bottom:20px;">
              <span class="es-cmt">-- Suggestion: Fix missing FK constraint</span><br/>
              <span class="es-kw">ALTER TABLE</span> <span class="es-tbl">orders</span><br/>
              <span class="es-kw">ADD CONSTRAINT</span> <span class="es-fn">fk_customer_id</span><br/>
              <span class="es-kw">FOREIGN KEY</span> (customer_id)<br/>
              <span class="es-kw">REFERENCES</span> <span class="es-tbl">customers</span>(id)<br/>
              <span class="es-kw">ON DELETE CASCADE</span>;<br/><br/>
              <span class="es-cmt">-- Fix: Add missing index for FK column</span><br/>
              <span class="es-kw">CREATE INDEX</span> <span class="es-fn">idx_orders_customer_id</span><br/>
              <span class="es-kw">ON</span> <span class="es-tbl">orders</span>(customer_id);<br/><br/>
              <span class="es-cmt">-- Fix: Normalize redundant column</span><br/>
              <span class="es-kw">ALTER TABLE</span> <span class="es-tbl">orders</span><br/>
              <span class="es-kw">DROP COLUMN</span> customer_name; <span class="es-cmt">-- use JOIN</span>
            </div>
            <div class="es-card" style="padding:18px 20px;">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                <i class="fas fa-bolt" style="color:var(--es-gold);"></i>
                <span style="font-size:0.9rem;font-weight:700;color:var(--es-navy);">All issues auto-fixable</span>
              </div>
              <p style="font-size:0.82rem;color:var(--es-gray);">Review, approve, and execute production-ready SQL fixes in one click.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Panel: Compliance -->
      <div id="panel-compliance" class="hidden">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;" class="es-2col-grid">
          <div>
            <h3 class="es-h3" style="margin-bottom:8px;">Data Compliance &amp; Security</h3>
            <p class="es-small" style="margin-bottom:24px;">Automated detection of sensitive data exposure, <span style="color:#16a34a;font-weight:600;">encryption</span> gaps, and SOC2 regulatory risks.</p>

            <div class="es-card" style="display:flex;align-items:center;gap:24px;margin-bottom:20px;padding:24px;">
              <div class="es-gauge-wrap" style="width:90px;height:90px;">
                <svg viewBox="0 0 100 100" width="90" height="90" style="transform:rotate(-90deg);">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#fef2f2" stroke-width="9"/>
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#ef4444" stroke-width="9" stroke-dasharray="239" stroke-dashoffset="143" stroke-linecap="round"/>
                </svg>
                <div class="es-gauge-text">
                  <div style="font-size:1.5rem;font-weight:800;color:#ef4444;">40</div>
                  <div style="font-size:0.65rem;color:var(--es-gray);">score</div>
                </div>
              </div>
              <div>
                <div style="font-size:1.15rem;font-weight:700;color:#ef4444;margin-bottom:4px;">Critical</div>
                <div style="font-size:0.82rem;color:var(--es-gray);margin-bottom:12px;">Compliance Audit Score</div>
                <div style="display:flex;gap:16px;">
                  <div style="font-size:0.75rem;">
                    <div style="color:#ef4444;font-weight:600;margin-bottom:2px;">SOC2 Controls</div>
                    <div style="color:var(--es-gray);">3 critical</div>
                  </div>
                  <div style="font-size:0.75px;">
                    <div style="color:#f97316;font-weight:600;margin-bottom:2px;font-size:0.75rem;">Encryption</div>
                    <div style="color:var(--es-gray);font-size:0.75rem;">2 gaps</div>
                  </div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="es-card" style="padding:18px 20px;border-color:rgba(239,68,68,0.15);">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-user-shield" style="color:#ef4444;margin-right:8px;"></i>PII &amp; PHI Detection</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Scans and classifies sensitive data (emails, SSNs, credit cards) for GDPR/HIPAA.</p>
              </div>
              <div class="es-card" style="padding:18px 20px;">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-lock" style="color:#f97316;margin-right:8px;"></i>Encryption &amp; Hashing</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Mandates strong hashing (Argon2/bcrypt) over weak algorithms like MD5.</p>
              </div>
              <div class="es-card" style="padding:18px 20px;">
                <h4 style="font-size:0.9rem;font-weight:700;color:var(--es-navy);margin-bottom:4px;"><i class="fas fa-clipboard-check" style="color:var(--es-gold);margin-right:8px;"></i>SOC2 Compliance Readiness</h4>
                <p style="font-size:0.82rem;color:var(--es-gray);">Validates access controls, audit trails, and data retention policies.</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="es-h3" style="margin-bottom:16px;display:flex;align-items:center;gap:8px;">
              <i class="fas fa-wrench" style="color:#ef4444;"></i> Compliance Remediation
            </h3>
            <div class="es-code-block">
              <span class="es-cmt">-- SOC2 Audit Trail Configuration</span><br/>
              <span class="es-kw">ALTER SYSTEM SET</span> audit_trail = <span class="es-str">'DB_EXTENDED'</span>;<br/>
              <span class="es-kw">AUDIT ALL ON</span> <span class="es-tbl">sensitive_table</span> <span class="es-kw">BY ACCESS</span>;<br/><br/>
              <span class="es-cmt">-- Remediate Hashing (upgrade to Argon2)</span><br/>
              <span class="es-kw">UPDATE</span> <span class="es-tbl">users</span><br/>
              <span class="es-kw">SET</span> pwd_hash = <span class="es-fn">argon2</span>(pwd);<br/><br/>
              <span class="es-cmt">-- Mask PII for non-privileged users</span><br/>
              <span class="es-kw">CREATE VIEW</span> <span class="es-tbl">users_masked</span> <span class="es-kw">AS</span><br/>
              <span class="es-kw">SELECT</span> id,<br/>
              &nbsp;&nbsp;<span class="es-fn">CONCAT</span>(<span class="es-fn">LEFT</span>(email, 2), <span class="es-str">'****'</span>) email<br/>
              <span class="es-kw">FROM</span> <span class="es-tbl">users</span>;
            </div>
          </div>
        </div>
      </div>

      <!-- Panel: AI Readiness -->
      <div id="panel-aiready" class="hidden">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-bottom:40px;" class="es-2col-grid">
          <div>
            <h3 class="es-h3" style="margin-bottom:8px;">Data Quality &amp; AI Readiness</h3>
            <p class="es-small" style="margin-bottom:24px;">Automated validation ensuring data assets are trustworthy for AI/ML workloads.</p>

            <div class="es-card" style="padding:24px;margin-bottom:20px;">
              <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;">
                <div class="es-gauge-wrap" style="width:80px;height:80px;">
                  <svg viewBox="0 0 100 100" width="80" height="80" style="transform:rotate(-90deg);">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="var(--es-light-blue)" stroke-width="9"/>
                    <circle cx="50" cy="50" r="38" fill="none" stroke="var(--es-purple)" stroke-width="9" stroke-dasharray="239" stroke-dashoffset="60" stroke-linecap="round"/>
                  </svg>
                  <div class="es-gauge-text">
                    <div style="font-size:1.3rem;font-weight:800;color:var(--es-purple);">75</div>
                    <div style="font-size:0.6rem;color:var(--es-gray);">score</div>
                  </div>
                </div>
                <div>
                  <div style="font-size:1.1rem;font-weight:700;color:var(--es-gold);">Good</div>
                  <div style="font-size:0.8rem;color:var(--es-gray);">AI Readiness Scorecard</div>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:12px;">
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
                    <span style="color:var(--es-gray);">Accuracy</span>
                    <span style="color:#16a34a;font-weight:600;">92%</span>
                  </div>
                  <div class="es-bar"><div class="es-bar-fill" style="width:92%;background:linear-gradient(90deg,#22c55e,#4ade80);"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
                    <span style="color:var(--es-gray);">Completeness</span>
                    <span style="color:var(--es-gold);font-weight:600;">68%</span>
                  </div>
                  <div class="es-bar"><div class="es-bar-fill" style="width:68%;background:linear-gradient(90deg,#E7BD73,#ffce7e);"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
                    <span style="color:var(--es-gray);">Consistency</span>
                    <span style="color:var(--es-purple);font-weight:600;">85%</span>
                  </div>
                  <div class="es-bar"><div class="es-bar-fill" style="width:85%;"></div></div>
                </div>
              </div>
            </div>

            <!-- Defect heatmap -->
            <div class="es-card" style="padding:18px 20px;">
              <h4 style="font-size:0.88rem;font-weight:700;color:var(--es-navy);margin-bottom:10px;"><i class="fas fa-fire" style="color:#f97316;margin-right:6px;"></i>Defect Heatmap</h4>
              <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(239,68,68,0.04);border:1px solid rgba(239,68,68,0.12);border-radius:8px;padding:8px 12px;">
                  <span style="font-size:0.82rem;color:var(--es-navy);">Null Spikes</span>
                  <span style="font-size:0.75rem;color:#ef4444;font-family:'JetBrains Mono',monospace;">user_behavior</span>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(231,189,115,0.06);border:1px solid rgba(231,189,115,0.2);border-radius:8px;padding:8px 12px;">
                  <span style="font-size:0.82rem;color:var(--es-navy);">Drift Alert</span>
                  <span style="font-size:0.75rem;color:var(--es-gold);font-family:'JetBrains Mono',monospace;">transaction_logs</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 class="es-h3" style="margin-bottom:16px;display:flex;align-items:center;gap:8px;">
              <i class="fas fa-robot" style="color:var(--es-purple);"></i> AI Auto-Fix Scripts
            </h3>
            <div class="es-code-block" style="margin-bottom:20px;">
              <span class="es-cmt">-- Auto-Fix: Impute missing values</span><br/>
              <span class="es-kw">UPDATE</span> <span class="es-tbl">user_behavior</span><br/>
              <span class="es-kw">SET</span> category = <span class="es-str">'Uncategorized'</span><br/>
              <span class="es-kw">WHERE</span> category <span class="es-kw">IS NULL</span>;<br/><br/>
              <span class="es-cmt">-- Fix: Deduplicate records</span><br/>
              <span class="es-kw">DELETE FROM</span> <span class="es-tbl">user_behavior</span><br/>
              <span class="es-kw">WHERE</span> id <span class="es-kw">NOT IN</span> (<br/>
              &nbsp;&nbsp;<span class="es-kw">SELECT</span> <span class="es-fn">MIN</span>(id)<br/>
              &nbsp;&nbsp;<span class="es-kw">FROM</span> <span class="es-tbl">user_behavior</span><br/>
              &nbsp;&nbsp;<span class="es-kw">GROUP BY</span> user_id, event_type<br/>
              );<br/><br/>
              <span class="es-cmt">-- Verdict: Dataset needs work before training</span>
            </div>
          </div>
        </div>

        <!-- AI optimization cards -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;" class="es-4col-grid">
          <div class="es-card" style="padding:20px;">
            <div class="es-icon-box" style="width:40px;height:40px;border-radius:10px;"><i class="fas fa-check-double" style="font-size:0.9rem;color:#16a34a;"></i></div>
            <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Structured &amp; Standardized</h4>
            <p style="font-size:0.77rem;color:var(--es-gray);">Strong typing, standardized units, consistent enum values, star/snowflake schemas.</p>
          </div>
          <div class="es-card" style="padding:20px;">
            <div class="es-icon-box" style="width:40px;height:40px;border-radius:10px;"><i class="fas fa-tag" style="font-size:0.9rem;"></i></div>
            <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Clean &amp; Labeled</h4>
            <p style="font-size:0.77rem;color:var(--es-gray);">Deduped with clear provenance. Validated labeling &amp; missing value imputation.</p>
          </div>
          <div class="es-card" style="padding:20px;">
            <div class="es-icon-box" style="width:40px;height:40px;border-radius:10px;"><i class="fas fa-cogs" style="font-size:0.9rem;"></i></div>
            <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Feature-Ready Assets</h4>
            <p style="font-size:0.77rem;color:var(--es-gray);">Robust PKs, accurate timestamps, event semantics for time-series analysis.</p>
          </div>
          <div class="es-card" style="padding:20px;">
            <div class="es-icon-box" style="width:40px;height:40px;border-radius:10px;"><i class="fas fa-expand-arrows-alt" style="font-size:0.9rem;"></i></div>
            <h4 style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:5px;">Schema Optimization</h4>
            <p style="font-size:0.77rem;color:var(--es-gray);">Partitioning, clustering keys, and indexes tuned for ML read workloads.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="es-divider"></div>

  <!-- ============================================================ FOOTER -->
  <footer style="border-top:1px solid var(--es-border-soft);padding:40px 0;background:var(--es-white);">
    <div class="es-container">
      <div class="es-footer-inner">
        <div class="es-logo">
          <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:28px;width:auto;object-fit:contain;"
            onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
        </div>

        <div class="es-footer-links">
          <a href="/problem" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Problem</a>
          <a href="/problem#anti-patterns" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Scan</a>
          <a href="/solutions#how-it-works" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">How It Works</a>
          <a href="/solutions#security" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Security</a>
          <a href="/solutions#roi" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">ROI</a>
          <a href="/data-ai#ai-readiness" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">AI Readiness</a>
          <a href="/solutions#roadmap-report" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Implementation</a>
        </div>

        <span style="font-size:0.8rem;color:var(--es-gray);">© 2026 Thor ThunderScan</span>
      </div>

      <div class="es-divider" style="margin-bottom:20px;"></div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;">
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> SQL Server</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> MySQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> PostgreSQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-shield-alt" style="color:#16a34a;opacity:0.6;"></i> SOC2 Compliant</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-lock" style="color:var(--es-purple);opacity:0.5;"></i> TLS 1.3 Encrypted</span>
      </div>
    </div>
  </footer>

  <!-- Responsive grid fixes -->
  <style>
    @media (max-width: 900px) {
      .es-hero-grid, .es-2col-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .es-3col-grid { grid-template-columns: 1fr !important; }
      .es-4col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-steps-row { flex-direction: column !important; align-items: center !important; }
      .es-steps-row > div[style*="width:32px"] { display: none !important; }
      .roi-formula-grid { grid-template-columns: 1fr 1fr !important; }
    }
    @media (max-width: 540px) {
      .es-4col-grid { grid-template-columns: 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr !important; }
      .roi-formula-grid { grid-template-columns: 1fr !important; }
    }
  </style>

  <script>
    // Solutions dropdown — click label → go to #features; click chevron → open dropdown
    function toggleSolutions(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('solutions-toggle');
        const menu   = document.getElementById('solutions-menu');
        const isOpen = menu.classList.contains('open');
        closeDataAI();
        if (isOpen) {
          closeSolutions();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeSolutions() {
      document.getElementById('solutions-menu').classList.remove('open');
      document.getElementById('solutions-toggle').classList.remove('open');
    }
    // Data & AI dropdown — click label → go to #ai-readiness; click chevron → open dropdown
    function toggleDataAI(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('dataai-toggle');
        const menu   = document.getElementById('dataai-menu');
        const isOpen = menu.classList.contains('open');
        closeSolutions();
        if (isOpen) {
          closeDataAI();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeDataAI() {
      document.getElementById('dataai-menu').classList.remove('open');
      document.getElementById('dataai-toggle').classList.remove('open');
    }
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
      if (!document.getElementById('nav-solutions').contains(e.target)) closeSolutions();
      if (!document.getElementById('nav-dataai').contains(e.target))    closeDataAI();
    });

    // Tab switching
    function showTab(tab) {
      ['design','compliance','aiready'].forEach(t => {
        const panel = document.getElementById('panel-' + t);
        const btn   = document.getElementById('tab-' + t);
        if (t === tab) {
          panel.classList.remove('hidden');
          btn.classList.add('active');
        } else {
          panel.classList.add('hidden');
          btn.classList.remove('active');
        }
      });
    }

    // Scroll helper
    function scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // Mobile nav
    function toggleMobileMenu() {
      const m = document.getElementById('es-mobile-menu');
      m.classList.toggle('open');
    }

    // Form submission
    function handleForm(e) {
      e.preventDefault();
      document.getElementById('es-form').style.display = 'none';
      document.getElementById('es-success').classList.remove('hidden');
    }

    // Scroll-based card reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.es-card, .es-card-soft, .es-stat').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      io.observe(el);
    });

    // eSapiens-style scroll-reveal for .es-reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.es-reveal').forEach((el, i) => {
      // stagger siblings inside same parent
      const siblings = Array.from(el.parentElement.querySelectorAll('.es-reveal'));
      if (siblings.length > 1) {
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = (idx * 0.1) + 's';
      }
      revealObserver.observe(el);
    });

    // Nav scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.es-nav');
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 4px 24px rgba(2,32,62,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });

    // ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────────
    // Map: section id → which nav element to activate
    // 'solutions' means the Solutions dropdown toggle button
    const sectionNavMap = [
      { id: 'crisis',        nav: 'problem'   },
      { id: 'anti-patterns', nav: 'problem'   },
      { id: 'features',      nav: 'solutions' },
      { id: 'security',      nav: 'solutions' },
      { id: 'roi',           nav: 'solutions' },
      { id: 'ai-readiness',  nav: 'dataai'    },
      { id: 'schema-ai',     nav: 'dataai'    },
      { id: 'how-it-works',  nav: 'solutions' },
      { id: 'roadmap-report', nav: 'solutions' },
      { id: 'contact',       nav: ''          },
    ];

    function setActiveNav(navKey) {
      // Clear all active states
      document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.remove('active');
      document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.remove('active');
      document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.remove('active');
      // Set the active one
      if (navKey === 'problem')   document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.add('active');
      if (navKey === 'solutions') document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.add('active');
      if (navKey === 'dataai')    document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.add('active');
    }

    // Use IntersectionObserver to track which section is in view
    // rootMargin: top=-40% means a section activates when it reaches 40% from top
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const match = sectionNavMap.find(m => m.id === entry.target.id);
          if (match) setActiveNav(match.nav);
        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    // Observe all mapped sections
    sectionNavMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    // Also clear active state when at the very top (hero)
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setActiveNav('');
    }, { threshold: 0.3 });
    const heroEl = document.querySelector('.es-hero');
    if (heroEl) heroObserver.observe(heroEl);
  </script>
</body>
</body>
</html>`)
})

// ============================================================
// DATA & AI PAGE  (/data-ai)
// ============================================================
app.get('/data-ai', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Data & AI Readiness — ThunderScan</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <style>
    /* ============================================================
       ESAPIENS-STYLE DESIGN SYSTEM
       Colors extracted from esapiens.ai source:
       - Background:    #FFFFFF (pure white)
       - Deep navy:     #02041D (primary text)
       - Mid gray:      #4D526C (secondary text)
       - Light blue:    #E0E8F5 (dividers / light bg)
       - Brand purple:  #1B6CA8 → #2D8CC4
       - Light purple:  #6AAFD6
       - Purple tint:   rgba(27,108,168,0.1)
       - Gold accent:   #E7BD73
       - Font:          Inter, Segoe UI
    ============================================================ */

    :root {
      --es-white:       #FFFFFF;
      --es-bg-soft:     #F0F6FB;
      --es-navy:        #02203E;
      --es-gray:        #4D526C;
      --es-light-blue:  #E0E8F5;
      --es-purple:      #1B6CA8;
      --es-purple-2:    #2D8CC4;
      --es-purple-light:#6AAFD6;
      --es-purple-tint: rgba(27,108,168,0.10);
      --es-purple-tint2:rgba(27,108,168,0.15);
      --es-gold:        #E7BD73;
      --es-border:      #E5E7EB;
      --es-border-soft: #E0E8F5;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
      background: var(--es-white);
      color: var(--es-navy);
      overflow-x: hidden;
      margin: 0;
      padding-top: 88px;
    }

    /* ---- TYPOGRAPHY ---- */
    .es-display {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.02em;
      color: var(--es-navy);
    }
    .es-h2 {
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.015em;
      color: var(--es-navy);
    }
    .es-h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--es-navy);
    }
    .es-body {
      font-size: 1rem;
      color: var(--es-gray);
      line-height: 1.7;
    }
    .es-small {
      font-size: 0.875rem;
      color: var(--es-gray);
      line-height: 1.6;
    }

    /* ---- PURPLE GRADIENT TEXT (eSapiens signature) ---- */
    .es-gradient-text {
      background: linear-gradient(135deg, #1B6CA8 0%, #6AAFD6 60%, #2D8CC4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Offset anchor scroll for fixed nav (88px + 8px buffer) */
    section[id], div[id] { scroll-margin-top: 96px; }

    /* ---- NAV ---- */
    .es-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--es-border-soft);
    }
    .es-nav-inner {
      max-width: 1140px; margin: 0 auto;
      padding: 0 32px;
      height: 88px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .es-logo {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none;
    }
    .es-logo-mark {
      width: 38px; height: 38px; border-radius: 10px;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .es-logo-text {
      font-size: 1.05rem; font-weight: 700;
      color: var(--es-navy);
    }
    .es-logo-text span { color: var(--es-purple); }
    .es-nav-links {
      display: flex; align-items: center; gap: 32px;
    }
    .es-nav-link {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      text-decoration: none;
      transition: color 0.2s;
      letter-spacing: -0.01em;
    }
    .es-nav-link:hover { color: var(--es-purple); }
    .es-nav-link.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }
    .es-nav-dropdown-toggle.active {
      color: var(--es-purple);
      background: rgba(27,108,168,0.08);
      border-radius: 8px;
      padding: 5px 12px;
    }

    /* ---- DROPDOWN NAV ---- */
    .es-nav-dropdown {
      position: relative;
      display: flex; align-items: center;
    }
    .es-nav-dropdown-toggle {
      font-size: 1rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      cursor: pointer; padding: 4px 0;
      display: flex; align-items: center; gap: 5px;
      letter-spacing: -0.01em;
      transition: color 0.2s;
      font-family: inherit;
      text-decoration: none;
    }
    .es-nav-dropdown-toggle:hover,
    .es-nav-dropdown-toggle.open { color: var(--es-purple); }
    .es-nav-dropdown-toggle .chevron {
      font-size: 0.65rem; transition: transform 0.2s;
      color: var(--es-gray);
    }
    .es-nav-dropdown-toggle.open .chevron { transform: rotate(180deg); color: var(--es-purple); }
    .es-dropdown-menu {
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      position: fixed;
      background: #fff;
      border: 1px solid var(--es-border-soft);
      border-radius: 14px;
      padding: 8px;
      min-width: 210px;
      box-shadow: 0 16px 48px rgba(2,32,62,0.13);
      z-index: 9999;
      transition: opacity 0.15s, visibility 0.15s;
    }
    .es-dropdown-menu.open {
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
    }
    .es-dropdown-item {
      display: flex !important; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 9px;
      font-size: 0.92rem; font-weight: 600;
      color: var(--es-navy) !important; text-decoration: none !important;
      transition: background 0.15s, color 0.15s;
      white-space: nowrap;
    }
    .es-dropdown-item:hover { background: var(--es-purple-tint) !important; color: var(--es-purple) !important; }
    .es-dropdown-item i { font-size: 0.85rem; color: var(--es-purple); width: 16px; text-align: center; flex-shrink: 0; }
    .es-nav-cta-group {
      display: flex; align-items: center; gap: 12px;
    }

    /* ---- BUTTONS ---- */
    .es-btn-ghost {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-navy);
      background: none; border: none;
      padding: 10px 20px; border-radius: 10px;
      cursor: pointer; transition: background 0.2s;
    }
    .es-btn-ghost:hover { background: var(--es-purple-tint); color: var(--es-purple); }

    .es-btn-primary {
      position: relative; overflow: hidden;
      font-size: 0.9rem; font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, #4a8c6a, #6aab84);
      border: none; border-radius: 10px;
      padding: 11px 24px; cursor: pointer;
      transition: opacity 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 20px rgba(74,140,106,0.28);
    }
    .es-btn-primary:hover {
      opacity: 0.92;
      box-shadow: 0 6px 28px rgba(74,140,106,0.38);
    }
    .es-btn-primary::after {
      content: '';
      position: absolute; inset: 0; border-radius: inherit;
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%);
      opacity: 0; transition: opacity 0.2s; pointer-events: none;
    }
    .es-btn-primary:hover::after { opacity: 1; }

    /* Hero CTA — green */
    .es-hero-cta {
      background: linear-gradient(135deg, #4a8c6a, #6aab84) !important;
      box-shadow: 0 4px 24px rgba(74,140,106,0.28) !important;
    }
    .es-hero-cta:hover {
      box-shadow: 0 6px 32px rgba(74,140,106,0.38) !important;
    }
    .es-hero-cta::after {
      background: radial-gradient(48.61% 36.62% at 50% 100%, rgba(106,171,132,0.5) 0%, transparent 100%) !important;
    }

    .es-btn-outline {
      font-size: 0.9rem; font-weight: 600;
      color: var(--es-purple);
      background: none;
      border: 1.5px solid var(--es-purple);
      border-radius: 10px;
      padding: 10px 24px; cursor: pointer;
      transition: all 0.2s;
    }
    .es-btn-outline:hover {
      background: var(--es-purple-tint);
      box-shadow: 0 2px 14px rgba(27,108,168,0.2);
    }

    .es-btn-large {
      font-size: 1rem; font-weight: 700;
      padding: 14px 32px; border-radius: 12px;
    }

    /* ---- SECTION LABEL / PILL ---- */
    .es-pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-purple-tint);
      color: var(--es-purple);
      font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.04em; text-transform: uppercase;
      padding: 5px 14px; border-radius: 20px;
      border: 1px solid var(--es-purple-tint2);
      margin-bottom: 16px;
    }

    /* ---- CARDS ---- */
    .es-card {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 16px;
      padding: 28px;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .es-card:hover {
      border-color: rgba(27,108,168,0.3);
      box-shadow: 0 8px 40px rgba(27,108,168,0.08);
    }

    .es-card-soft {
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 16px;
      padding: 28px;
    }

    /* ---- FEATURE ICON BOX ---- */
    .es-icon-box {
      width: 52px; height: 52px; border-radius: 14px;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.15);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-bottom: 18px;
    }
    .es-icon-box i { color: var(--es-purple); font-size: 1.3rem; }

    /* ---- DIVIDER ---- */
    .es-divider {
      height: 1px; width: 100%;
      background: var(--es-border-soft);
    }

    /* ---- SECTIONS ---- */
    .es-section { padding: 96px 0; }
    .es-section-sm { padding: 64px 0; }
    .es-container { max-width: 1140px; margin: 0 auto; padding: 0 32px; }

    /* ---- HERO SPECIFIC ---- */
    .es-hero {
      min-height: 100vh; padding-top: 0;
      display: flex; align-items: center;
      position: relative; overflow: hidden;
    }
    .es-hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background:
        radial-gradient(ellipse 60% 50% at 80% 20%, rgba(27,108,168,0.06) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 10% 80%, rgba(27,108,168,0.04) 0%, transparent 60%),
        #fff;
    }

    /* ---- TERMINAL ---- */
    .es-terminal {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.2);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 24px 80px rgba(2,32,62,0.12);
    }
    .es-terminal-bar {
      background: #0c0e20;
      padding: 12px 18px;
      display: flex; align-items: center; gap: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .es-terminal-dot { width: 12px; height: 12px; border-radius: 50%; }
    .es-code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; line-height: 1.8; }
    .es-kw  { color: #6AAFD6; }
    .es-fn  { color: #7dcfff; }
    .es-str { color: #9ece6a; }
    .es-cmt { color: #565f89; font-style: italic; }
    .es-tbl { color: #f7768e; }
    .es-num { color: #ff9e64; }

    /* ---- SCORE GAUGE ---- */
    .es-gauge-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
    .es-gauge-text { position: absolute; text-align: center; }

    /* ---- ANALYSIS TABS ---- */
    .es-tabs { display: flex; gap: 4px; background: var(--es-bg-soft); padding: 4px; border-radius: 12px; border: 1px solid var(--es-border-soft); }
    .es-tab-btn {
      flex: 1; padding: 10px 16px; border-radius: 9px;
      font-size: 0.85rem; font-weight: 600;
      color: var(--es-gray);
      background: none; border: none; cursor: pointer;
      transition: all 0.2s; white-space: nowrap;
    }
    .es-tab-btn.active {
      background: var(--es-white);
      color: var(--es-purple);
      box-shadow: 0 2px 8px rgba(27,108,168,0.12);
    }

    /* ---- STEP BADGE ---- */
    .es-step-num {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, #1B6CA8, #6AAFD6);
      color: #fff; font-weight: 700; font-size: 1rem;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(27,108,168,0.3);
    }

    /* ---- PROCESS CONNECTOR ---- */
    .es-connector {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.3), rgba(106,175,214,0.3));
      margin: 0 8px; align-self: center; margin-top: -28px;
    }

    /* ---- TRUST BADGE ---- */
    .es-trust-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 50px; padding: 8px 18px;
      font-size: 0.82rem; font-weight: 600; color: var(--es-gray);
      box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .es-trust-badge .dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }

    /* ---- TIMELINE ---- */
    .es-timeline-line {
      position: absolute; left: 19px; top: 44px;
      width: 2px; bottom: 0;
      background: linear-gradient(to bottom, var(--es-purple), transparent);
    }

    /* ---- SECURITY FLOW ---- */
    .es-flow-node {
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .es-flow-icon {
      width: 60px; height: 60px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 2px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
    }
    .es-flow-icon i { color: var(--es-purple); font-size: 1.4rem; }
    .es-flow-arrow {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    }
    .es-flow-line {
      flex: 1; height: 2px;
      background: linear-gradient(90deg, rgba(27,108,168,0.2), rgba(27,108,168,0.5), rgba(27,108,168,0.2));
      width: 100%;
    }

    /* ---- STAT CARD ---- */
    .es-stat {
      background: var(--es-white);
      border: 1px solid var(--es-border);
      border-radius: 14px; padding: 24px;
      transition: all 0.2s;
    }
    .es-stat:hover {
      border-color: rgba(27,108,168,0.25);
      box-shadow: 0 4px 20px rgba(27,108,168,0.07);
    }

    /* ---- PROGRESS BAR ---- */
    .es-bar { height: 6px; background: var(--es-light-blue); border-radius: 10px; overflow: hidden; }
    .es-bar-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #1B6CA8, #6AAFD6); }

    /* ---- MOBILE NAV ---- */
    #es-mobile-menu { display: none; }
    #es-mobile-menu.open { display: block; }

    /* ---- ANIMATIONS ---- */
    @keyframes es-fade-up {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .es-fade-up { animation: es-fade-up 0.6s ease forwards; }

    /* eSapiens-inspired: scroll-reveal (hidden until IntersectionObserver fires) */
    .es-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s cubic-bezier(.2,.8,.2,1), transform 0.6s cubic-bezier(.2,.8,.2,1);
    }
    .es-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .es-reveal-delay-1 { transition-delay: 0.1s; }
    .es-reveal-delay-2 { transition-delay: 0.2s; }
    .es-reveal-delay-3 { transition-delay: 0.3s; }

    /* eSapiens feature-card hover: lift + border glow */
    .es-feature-card {
      transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
    }
    .es-feature-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 32px rgba(27,108,168,0.14);
      border-color: rgba(27,108,168,0.45);
    }
    .es-feature-card img {
      transition: transform .32s ease, filter .32s ease;
    }
    .es-feature-card:hover img {
      transform: scale(1.025);
      filter: brightness(1.04);
    }

    /* eSapiens hero-cta: radial-glow on hover */
    .es-hero-cta {
      position: relative;
      overflow: hidden;
      transition: transform .28s ease, box-shadow .28s ease, filter .28s ease;
    }
    .es-hero-cta::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(circle, rgba(27,108,168,0.18) 0%, transparent 70%);
      transform: scale(0); opacity: 0;
      transition: transform .4s ease, opacity .4s ease;
      border-radius: inherit;
    }
    .es-hero-cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 12px 32px rgba(27,108,168,0.28); filter: brightness(1.05); }
    .es-hero-cta:hover::before { transform: scale(1.2); opacity: 1; }
    .es-hero-cta:active { transform: translateY(0) scale(1); }

    /* eSapiens glint-sweep shimmer on images */
    @keyframes es-glint { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .es-img-glint { position: relative; overflow: hidden; }
    .es-img-glint::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
      transform: translateX(-100%);
      animation: es-glint 3.5s ease-in-out infinite;
    }

    /* eSapiens hero-bounce-in entrance */
    @keyframes es-bounce-in {
      0%  { transform: translateY(20px) scale(0.8); opacity: 0; }
      100%{ transform: translateY(0)    scale(1);   opacity: 1; }
    }
    .es-bounce-in { animation: es-bounce-in .6s cubic-bezier(.68,-.55,.265,1.55) forwards; }

    @keyframes es-pulse-soft {
      0%,100% { box-shadow: 0 4px 20px rgba(27,108,168,0.3); }
      50%      { box-shadow: 0 4px 32px rgba(27,108,168,0.55); }
    }
    .es-pulse { animation: es-pulse-soft 2.5s infinite; }

    @keyframes es-float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    .es-float { animation: es-float 3s ease-in-out infinite; }

    /* ---- SCROLLBAR ---- */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f0f0f8; }
    ::-webkit-scrollbar-thumb { background: rgba(27,108,168,0.3); border-radius: 4px; }

    /* ---- CODE BLOCK ---- */
    .es-code-block {
      background: #02041D;
      border: 1px solid rgba(27,108,168,0.15);
      border-radius: 12px; padding: 20px 22px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem; line-height: 1.8;
      overflow-x: auto; color: #c9d1d9;
    }

    /* ---- CHECK LIST ---- */
    .es-check-item {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.9rem; color: var(--es-gray); margin-bottom: 10px;
    }
    .es-check-item .check-icon {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--es-purple-tint);
      border: 1px solid rgba(27,108,168,0.2);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; margin-top: 2px;
    }
    .es-check-item .check-icon i { color: var(--es-purple); font-size: 0.6rem; }

    /* ---- DB BADGE ---- */
    .es-db-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--es-bg-soft);
      border: 1px solid var(--es-border-soft);
      border-radius: 8px; padding: 7px 14px;
      font-size: 0.82rem; font-weight: 600;
      color: var(--es-gray);
    }

    /* ---- SECTION ALT BG ---- */
    .es-bg-soft { background: var(--es-bg-soft); }
    .es-bg-navy { background: var(--es-navy); }

    /* Responsive */
    @media (max-width: 768px) {
      .es-container { padding: 0 20px; }
      .es-section { padding: 64px 0; }
      .es-nav-links, .es-nav-cta-group { display: none; }
      #es-hamburger { display: block; }
    }

    /* ---- FOOTER ---- */
    .es-footer-inner {
      display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between;
      gap: 20px; margin-bottom: 28px;
    }
    .es-footer-links {
      display: flex; gap: 24px; flex-wrap: wrap;
    }
    @media (max-width: 768px) {
      .es-footer-inner {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 16px !important;
      }
      .es-footer-links {
        gap: 12px 20px !important;
      }
    }
    @media (max-width: 480px) {
      .es-footer-links {
        flex-direction: column !important;
        gap: 10px !important;
      }
    }
    @media (min-width: 769px) {
      #es-hamburger { display: none; }
    }
  
    @media (max-width: 768px) {
      .es-hero-inner { padding: 48px 20px 40px; }
      .es-hero h1 { font-size: clamp(1.9rem, 7vw, 2.5rem) !important; }
      .es-hero-eyebrow { font-size: 0.72rem !important; }
      .es-terminal { font-size: 0.78rem; max-width: 100%; }
      .es-tabs { overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; }
      .es-tab { white-space: nowrap; font-size: 0.78rem; padding: 8px 14px; }
      .es-tab-panel { padding: 24px 16px; }
      .es-steps-list { padding-left: 0; }
      .es-flow { overflow-x: auto; padding-bottom: 12px; }
      .es-section-title { font-size: clamp(1.4rem, 5vw, 1.8rem) !important; }
      .es-card { padding: 20px 16px; }
      .es-icon-box { width: 42px; height: 42px; }
    }
    @media (max-width: 480px) {
      .es-hero h1 { font-size: 1.7rem !important; }
      .es-hero-sub { font-size: 0.95rem !important; }
      .es-cta-group { flex-direction: column; align-items: stretch; gap: 10px; }
      .es-cta-primary, .es-cta-secondary { text-align: center; justify-content: center; }
    }
  </style>
</head>
<body>

  <!-- ============================================================ NAV -->
  <nav class="es-nav">
    <div class="es-nav-inner">
      <!-- Logo -->
      <a href="/" class="es-logo">
        <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:58px;width:auto;object-fit:contain;"
          onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
      </a>

      <!-- Links -->
      <div class="es-nav-links">
        <a href="/problem" class="es-nav-link" id="nav-link-problem">Database Problem</a>
        <!-- Solutions dropdown -->
        <div class="es-nav-dropdown" id="nav-solutions">
          <a href="/solutions" class="es-nav-dropdown-toggle" id="solutions-toggle" data-nav="solutions" onclick="toggleSolutions(event)">
            Solutions <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="solutions-menu">
            <a href="/solutions#how-it-works" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-cogs"></i>How It Works</a>
            <a href="/solutions#features" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-project-diagram"></i>Database Scan</a>
            <a href="/solutions#security" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-shield-alt"></i>Security</a>
            <a href="/solutions#roi" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-chart-line"></i>ROI</a>
            <a href="/solutions#roadmap-report" class="es-dropdown-item" onclick="closeSolutions()"><i class="fas fa-map"></i>Implementation</a>
          </div>
        </div>
        <!-- Data & AI dropdown -->
        <div class="es-nav-dropdown" id="nav-dataai">
          <a href="/data-ai" class="es-nav-dropdown-toggle" id="dataai-toggle" data-nav="dataai" onclick="toggleDataAI(event)">
            Data &amp; AI <i class="fas fa-chevron-down chevron"></i>
          </a>
          <div class="es-dropdown-menu" id="dataai-menu">
            <a href="/data-ai#ai-readiness" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-brain"></i>AI Readiness</a>
            <a href="/data-ai#schema-ai" class="es-dropdown-item" onclick="closeDataAI()"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
          </div>
        </div>
        <!-- Thesis link -->
        <a href="/thesis-ai-wineskins" class="es-nav-link" id="nav-link-thesis">Thesis</a>
      </div>

      <!-- CTA -->
      <div class="es-nav-cta-group">
        <a href="/app/login" class="es-btn-ghost" style="text-decoration:none;">Sign In</a>
        <a href="/app/login" class="es-btn-primary" style="text-decoration:none;">Scan Now</a>
      </div>

      <!-- Mobile hamburger -->
      <button id="es-hamburger" onclick="toggleMobileMenu()" style="background:none;border:none;cursor:pointer;padding:8px;">
        <i class="fas fa-bars" style="color:var(--es-navy);font-size:1.25rem;"></i>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <div id="es-mobile-menu" style="background:#fff;border-top:1px solid var(--es-border-soft);padding:16px 20px;">
      <div style="display:flex;flex-direction:column;gap:4px;">
        <a href="/problem" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Database Problem</a>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Solutions</div>
          <a href="/solutions#how-it-works" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-cogs"></i>How It Works</a>
          <a href="/solutions#features" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-project-diagram"></i>Database Scan</a>
          <a href="/solutions#security" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-shield-alt"></i>Security</a>
          <a href="/solutions#roi" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-chart-line"></i>ROI</a>
          <a href="/solutions#roadmap-report" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-map"></i>Implementation</a>
        </div>
        <div style="padding:10px 0;border-bottom:1px solid var(--es-border-soft);">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--es-purple);margin-bottom:8px;">Data &amp; AI</div>
          <a href="/data-ai#ai-readiness" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-brain"></i>AI Readiness</a>
          <a href="/data-ai#schema-ai" onclick="toggleMobileMenu()" class="es-dropdown-item" style="padding:8px 10px;"><i class="fas fa-sitemap"></i>Schema &amp; AI</a>
        </div>
        <a href="/thesis-ai-wineskins" onclick="toggleMobileMenu()" class="es-nav-link" style="font-size:1rem;padding:10px 0;border-bottom:1px solid var(--es-border-soft);">Thesis</a>
        <a href="/app/login" class="es-btn-primary es-btn-large" style="width:100%;margin-top:12px;display:block;text-align:center;text-decoration:none;" onclick="toggleMobileMenu()">Scan Now</a>
      </div>
    </div>
  </nav>

  <!-- ============================================================ DATA & AI HERO -->
  <section style="position:relative;overflow:hidden;background:#f7f8fd;border-bottom:1px solid #dde8f4;padding:0;">

    <!-- dot-grid background -->
    <div style="position:absolute;inset:0;pointer-events:none;z-index:0;background-image:radial-gradient(circle,#c8d8ea 1px,transparent 1px);background-size:28px 28px;opacity:0.45;"></div>
    <!-- left colour accent strip -->
    <div style="position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#1B6CA8 0%,#60a5fa 50%,#a78bfa 100%);z-index:2;"></div>
    <!-- top-right purple-blue bloom -->
    <div style="position:absolute;top:-80px;right:-80px;width:480px;height:480px;background:radial-gradient(circle,rgba(139,92,246,0.10) 0%,rgba(96,165,250,0.06) 45%,transparent 70%);pointer-events:none;z-index:0;border-radius:50%;"></div>
    <!-- bottom-left cool blue wash -->
    <div style="position:absolute;bottom:-60px;left:20px;width:340px;height:340px;background:radial-gradient(circle,rgba(27,108,168,0.08) 0%,transparent 65%);pointer-events:none;z-index:0;border-radius:50%;"></div>
    <!-- mid-right subtle violet streak -->
    <div style="position:absolute;top:30%;right:8%;width:180px;height:180px;background:radial-gradient(circle,rgba(139,92,246,0.06) 0%,transparent 70%);pointer-events:none;z-index:0;"></div>

    <div style="max-width:1140px;margin:0 auto;padding:52px 52px 40px 64px;position:relative;z-index:1;display:grid;grid-template-columns:1fr 340px;gap:48px;align-items:center;" class="dai-hero-inner">

      <!-- LEFT: text -->
      <div>
        <!-- eyebrow -->
        <div style="display:inline-flex;align-items:center;gap:7px;background:#eef5fd;border:1px solid #bdd5ec;border-radius:6px;padding:4px 12px;margin-bottom:22px;">
          <i class="fas fa-brain" style="font-size:0.72rem;color:#1B6CA8;"></i>
          <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1B6CA8;">Data &amp; AI Readiness</span>
        </div>

        <!-- headline -->
        <h1 style="font-size:clamp(1.85rem,3.2vw,2.8rem);font-weight:800;line-height:1.12;letter-spacing:-0.025em;color:#02203E;margin:0 0 16px;">
          AI doesn't fail at the model.<br>
          <em style="font-style:normal;background:linear-gradient(135deg,#1B6CA8 0%,#7c3aed 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">It fails at the data layer.</em>
        </h1>

        <!-- sub -->
        <p style="font-size:1.15rem;color:#344a5e;line-height:1.85;max-width:560px;margin:0 0 20px;">
          <mark style="background:linear-gradient(120deg,rgba(124,58,237,0.1) 0%,rgba(124,58,237,0.04) 100%);border-radius:3px;padding:1px 4px;color:#7c3aed;font-weight:700;">60% of AI projects</mark>
          will be abandoned by end of 2026 — not because of the model, but because
          <strong style="color:#02203E;">the database wasn't ready</strong>.
          ThunderScan maps your <strong style="color:#02203E;">exact AI maturity level</strong> and the concrete steps to advance
          <strong style="color:#1B6CA8;">before your initiative stalls</strong>.
        </p>

        <!-- maturity signal tags -->
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#7c3aed;"><i class="fas fa-layer-group" style="font-size:0.7rem;"></i> Schema governance</span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(27,108,168,0.06);border:1px solid rgba(27,108,168,0.2);border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#1B6CA8;"><i class="fas fa-robot" style="font-size:0.7rem;"></i> Vector schema ready</span>
          <span style="display:inline-flex;align-items:center;gap:5px;background:rgba(22,163,74,0.06);border:1px solid rgba(22,163,74,0.2);border-radius:6px;padding:5px 11px;font-size:0.78rem;font-weight:600;color:#16a34a;"><i class="fas fa-check-circle" style="font-size:0.7rem;"></i> RAG pipeline ready</span>
        </div>

      </div>

      <!-- RIGHT: maturity ladder visual -->
      <div style="background:#f8fbff;border:1px solid #dde8f4;border-radius:14px;padding:24px 22px;">
        <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:#7a90a8;margin-bottom:16px;">AI Maturity Ladder</div>

        <!-- level 3 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#7c3aed,#a78bfa);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-rocket" style="color:#fff;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Level 3 — AI-Native</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">Vector embeddings, RAG pipelines, semantic search ready</div>
          </div>
        </div>

        <!-- connector -->
        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,#a78bfa,#60a5fa);margin-bottom:14px;"></div>

        <!-- level 2 -->
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#1B6CA8,#60a5fa);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-check" style="color:#fff;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Level 2 — Operational</div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">Quality monitoring, PII governed, CI/CD tested</div>
          </div>
        </div>

        <!-- connector -->
        <div style="margin-left:15px;width:2px;height:14px;background:linear-gradient(180deg,#60a5fa,#e2e8f0);margin-bottom:14px;"></div>

        <!-- level 1 (highlighted as current state) -->
        <div style="display:flex;align-items:flex-start;gap:12px;padding:10px;background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.18);border-radius:10px;margin-bottom:14px;">
          <div style="width:32px;height:32px;border-radius:8px;background:rgba(239,68,68,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fas fa-exclamation-triangle" style="color:#ef4444;font-size:0.75rem;"></i>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:700;color:#02203E;">Level 1 — Foundational <span style="font-size:0.68rem;font-weight:600;color:#ef4444;background:rgba(239,68,68,0.1);padding:1px 7px;border-radius:4px;margin-left:4px;">77% are here</span></div>
            <div style="font-size:0.75rem;color:#4a6070;margin-top:2px;line-height:1.5;">No governance, quality gaps, PII ungoverned</div>
          </div>
        </div>

        <a href="/app/login"
           style="display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#1B6CA8,#2D8CC4);color:#fff;font-size:0.88rem;font-weight:700;padding:11px 20px;border-radius:9px;text-decoration:none;margin-top:4px;">
          <i class="fas fa-search" style="font-size:0.8rem;"></i>
          Check My AI Readiness
        </a>
      </div>

    </div>
    <style>
      @media(max-width:700px){
        .dai-hero-inner { grid-template-columns:1fr !important; padding:44px 24px 36px 32px !important; gap:28px !important; }
      }
    </style>
  </section>

  <!-- hero → content separator -->
  <div style="background:linear-gradient(90deg,#f0f6fb 0%,#e8f2f8 50%,#f0f6fb 100%);border-bottom:1px solid #dde8f4;padding:14px 0;">
    <div style="max-width:1140px;margin:0 auto;padding:0 64px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;" class="es-sep-bar-inner">
      <div style="display:flex;align-items:center;gap:28px;flex-wrap:wrap;">
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-brain" style="color:#7c3aed;"></i> AI Maturity · Schema Governance · Vector Readiness</span>
        <span style="width:1px;height:16px;background:#dde8f4;display:inline-block;"></span>
        <span style="font-size:0.78rem;font-weight:600;color:#4D526C;display:flex;align-items:center;gap:6px;"><i class="fas fa-chart-line" style="color:#1B6CA8;"></i> Gartner 2026 — 60% of AI projects at risk</span>
      </div>
      <a href="/app/login" style="font-size:0.8rem;font-weight:700;color:#7c3aed;text-decoration:none;display:flex;align-items:center;gap:5px;">Check My AI Readiness <i class="fas fa-arrow-right" style="font-size:0.7rem;"></i></a>
    </div>
  </div>

  <!-- ============================================================ CTA -->
  <section id="ai-readiness" class="es-section" style="background:#ffffff;">    <div class="es-container">
      <div style="text-align:center;max-width:640px;margin:0 auto 56px;">
        <div class="es-pill"><i class="fas fa-layer-group"></i> AI Readiness Framework</div>
        <h2 class="es-h2" style="margin-bottom:16px;">Where Does Your Database <span class="es-gradient-text">Stand on the AI Journey?</span></h2>
        <p class="es-body">AI adoption in database management grew from 15% to 44% in one year — yet <strong style="color:var(--es-navy);">Gartner warns that 60% of AI projects lacking AI-ready data will be abandoned by end of 2026.</strong> Only 23% of organizations have formal data governance, and 80% plan to adopt even more AI tools in the next 1–2 years. ThunderScan maps your exact maturity level and the concrete steps to advance before your AI initiative stalls.</p>
        <!-- Report data strip -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:28px;" class="es-3col-grid">
          <div style="background:#fff;border:1px solid rgba(27,108,168,0.15);border-radius:12px;padding:14px 16px;text-align:center;">
            <div style="font-size:1.6rem;font-weight:800;background:linear-gradient(135deg,#1B6CA8,#2D8CC4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">80%</div>
            <div style="font-size:0.78rem;font-weight:600;color:var(--es-navy);margin-top:3px;">Plan to add more AI tools</div>
            <div style="font-size:0.71rem;color:var(--es-gray);margin-top:2px;">within the next 1–2 years</div>
          </div>
          <div style="background:#fff;border:1px solid rgba(239,68,68,0.2);border-radius:12px;padding:14px 16px;text-align:center;">
            <div style="font-size:1.6rem;font-weight:800;background:linear-gradient(135deg,#ef4444,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">60%</div>
            <div style="font-size:0.78rem;font-weight:600;color:var(--es-navy);margin-top:3px;">AI projects face abandonment</div>
            <div style="font-size:0.71rem;color:var(--es-gray);margin-top:2px;">Gartner 2026 — due to unready data</div>
          </div>
          <div style="background:#fff;border:1px solid rgba(231,189,115,0.25);border-radius:12px;padding:14px 16px;text-align:center;">
            <div style="font-size:1.6rem;font-weight:800;background:linear-gradient(135deg,#E7BD73,#d4a453);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">58%</div>
            <div style="font-size:0.78rem;font-weight:600;color:var(--es-navy);margin-top:3px;">Worry about AI data accuracy</div>
            <div style="font-size:0.71rem;color:var(--es-gray);margin-top:2px;">yet still push forward without fixing schemas</div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-bottom:48px;" class="es-3col-grid">

        <!-- Foundational -->
        <div style="background:#fff;border:1px solid var(--es-border);border-radius:20px;padding:32px;position:relative;overflow:hidden;box-shadow:0 4px 20px rgba(2,32,62,0.05);">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#64748b,#94a3b8);"></div>
          <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(100,116,139,0.15);border:1px solid rgba(100,116,139,0.25);border-radius:20px;padding:4px 14px;margin-bottom:18px;">
            <span style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748b;">Level 1</span>
          </div>
          <h3 style="font-size:1.2rem;font-weight:700;color:var(--es-navy);margin-bottom:8px;">Foundational</h3>
          <p style="font-size:0.85rem;color:var(--es-gray);margin-bottom:20px;">Basic data infrastructure in place but significant quality gaps. AI projects will fail at this stage.</p>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-times-circle" style="color:#ef4444;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">No formal data governance</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-times-circle" style="color:#ef4444;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Completeness below 90%</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-times-circle" style="color:#ef4444;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">No schema documentation</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-times-circle" style="color:#ef4444;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">PII ungoverned, unencrypted</span>
            </div>
          </div>
          <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:10px;padding:10px 14px;">
            <span style="font-size:0.78rem;color:#fca5a5;font-weight:600;">⚠ 77% of organizations are here — only 23% have formal governance</span>
          </div>
        </div>

        <!-- Operational -->
        <div style="background:#fff;border:2px solid rgba(27,108,168,0.35);border-radius:20px;padding:32px;position:relative;overflow:hidden;box-shadow:0 8px 32px rgba(27,108,168,0.1);">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#1B6CA8,#6AAFD6);"></div>
          <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(27,108,168,0.2);border:1px solid rgba(27,108,168,0.3);border-radius:20px;padding:4px 14px;margin-bottom:18px;">
            <span style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6AAFD6;">Level 2</span>
          </div>
          <h3 style="font-size:1.2rem;font-weight:700;color:var(--es-navy);margin-bottom:8px;">Operational</h3>
          <p style="font-size:0.85rem;color:var(--es-gray);margin-bottom:20px;">Solid data quality foundation. Ready for tactical AI features like query optimization and anomaly detection.</p>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-check-circle" style="color:#6AAFD6;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Completeness &gt;95% across tables</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Basic data quality monitoring</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">PII classified &amp; access-controlled</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Automated CI/CD data tests</span>
            </div>
          </div>
          <div style="background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.2);border-radius:10px;padding:10px 14px;">
            <span style="font-size:0.78rem;color:var(--es-purple);font-weight:600;">🎯 ThunderScan gets you here in days, not quarters</span>
          </div>
        </div>

        <!-- Strategic -->
        <div style="background:#fff;border:1px solid rgba(231,189,115,0.35);border-radius:20px;padding:32px;position:relative;overflow:hidden;box-shadow:0 4px 20px rgba(231,189,115,0.1);">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#E7BD73,#ffce7e);"></div>
          <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(231,189,115,0.15);border:1px solid rgba(231,189,115,0.25);border-radius:20px;padding:4px 14px;margin-bottom:18px;">
            <span style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#E7BD73;">Level 3</span>
          </div>
          <h3 style="font-size:1.2rem;font-weight:700;color:var(--es-navy);margin-bottom:8px;">Strategic / AI-Native</h3>
          <p style="font-size:0.85rem;color:var(--es-gray);margin-bottom:20px;">AI-first architecture. Ready for vector embeddings, RAG pipelines, semantic search, and agentic AI workloads.</p>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-star" style="color:#E7BD73;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Vector/embedding columns (pgvector)</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-star" style="color:#E7BD73;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">Semantic tagging &amp; knowledge graph</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-star" style="color:#E7BD73;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">&gt;99% quality across all dimensions</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <i class="fas fa-star" style="color:#E7BD73;font-size:0.8rem;flex-shrink:0;"></i>
              <span style="font-size:0.82rem;color:var(--es-gray);">RAG-ready with hybrid search indexes</span>
            </div>
          </div>
          <div style="background:rgba(231,189,115,0.1);border:1px solid rgba(231,189,115,0.2);border-radius:10px;padding:10px 14px;">
            <span style="font-size:0.78rem;color:#E7BD73;font-weight:600;">🚀 The goal: AI features ship 30% faster</span>
          </div>
        </div>

      </div>

      <!-- Governance & Monitoring Gap Panel -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:28px;" class="es-2col-grid">

        <!-- Governance Gaps -->
        <div style="background:#fff;border:1px solid rgba(239,68,68,0.15);border-radius:16px;padding:28px;box-shadow:0 4px 16px rgba(239,68,68,0.04);">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <div style="width:38px;height:38px;border-radius:10px;background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-exclamation-triangle" style="color:#ef4444;font-size:0.95rem;"></i>
            </div>
            <h3 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);">The Governance Gap Blocking AI</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Have formal data quality frameworks</span>
              <span style="font-size:0.95rem;font-weight:800;color:#ef4444;">23%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Have formal practice-sharing mechanisms</span>
              <span style="font-size:0.95rem;font-weight:800;color:#ef4444;">13%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Use cataloging &amp; metadata tools</span>
              <span style="font-size:0.95rem;font-weight:800;color:#f97316;">27%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Report ad-hoc or no practice sharing</span>
              <span style="font-size:0.95rem;font-weight:800;color:#f97316;">49%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;">
              <span style="font-size:0.8rem;color:var(--es-gray);">Have a continuous-improvement culture</span>
              <span style="font-size:0.95rem;font-weight:800;color:#ef4444;">9%</span>
            </div>
          </div>
          <div style="background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.12);border-radius:10px;padding:10px 14px;margin-top:14px;">
            <span style="font-size:0.77rem;color:#ef4444;font-weight:600;">Without governance, there's no way to validate your AI is using trustworthy data</span>
          </div>
        </div>

        <!-- Monitoring Gaps -->
        <div style="background:#fff;border:1px solid rgba(27,108,168,0.15);border-radius:16px;padding:28px;box-shadow:0 4px 16px rgba(27,108,168,0.04);">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-chart-bar" style="color:var(--es-purple);font-size:0.95rem;"></i>
            </div>
            <h3 style="font-size:0.95rem;font-weight:700;color:var(--es-navy);">Monitoring &amp; Testing Gaps Hiding Schema Problems</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Still rely on manual testing / deployment</span>
              <span style="font-size:0.95rem;font-weight:800;color:#ef4444;">39%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Use open-source monitoring scripts</span>
              <span style="font-size:0.95rem;font-weight:800;color:#f97316;">31%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Use homegrown scripts (fragile, ungoverned)</span>
              <span style="font-size:0.95rem;font-weight:800;color:#f97316;">23%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--es-border-soft);">
              <span style="font-size:0.8rem;color:var(--es-gray);">Need better multi-platform monitoring</span>
              <span style="font-size:0.95rem;font-weight:800;color:var(--es-purple);">55%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;">
              <span style="font-size:0.8rem;color:var(--es-gray);">Use AI for data-quality assurance</span>
              <span style="font-size:0.95rem;font-weight:800;color:var(--es-purple);">51%</span>
            </div>
          </div>
          <div style="background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);border-radius:10px;padding:10px 14px;margin-top:14px;">
            <span style="font-size:0.77rem;color:var(--es-purple);font-weight:600;">ThunderScan replaces fragmented scripts with a single automated schema health scan</span>
          </div>
        </div>
      </div>

      <!-- AI Architecture Preview -->
      <div style="background:#fff;border:1px solid var(--es-border);border-radius:16px;padding:28px;box-shadow:0 4px 20px rgba(2,32,62,0.05);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
          <div class="es-icon-box" style="width:40px;height:40px;border-radius:10px;margin-bottom:0;flex-shrink:0;">
            <i class="fas fa-code" style="font-size:1rem;"></i>
          </div>
          <div>
            <h3 style="font-size:1rem;font-weight:700;color:var(--es-navy);margin-bottom:2px;">AI-Ready Schema Pattern ThunderScan Recommends</h3>
            <p style="font-size:0.78rem;color:var(--es-gray);">PostgreSQL + pgvector — the strategic AI-native architecture</p>
          </div>
        </div>
        <div style="background:#02041D;border:1px solid rgba(27,108,168,0.15);border-radius:10px;padding:20px;font-family:'JetBrains Mono',monospace;font-size:0.78rem;line-height:1.8;overflow-x:auto;">
          <span style="color:#565f89;">-- AI-Ready content table (ThunderScan recommended pattern)</span><br/>
          <span style="color:#6AAFD6;">ALTER TABLE</span> <span style="color:#f7768e;">documents</span> <span style="color:#6AAFD6;">ADD COLUMN</span><br/>
          &nbsp;&nbsp;<span style="color:#9ece6a;">embedding</span> <span style="color:#7dcfff;">VECTOR(1536)</span>,&nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#565f89;">-- OpenAI embedding dimension</span><br/>
          &nbsp;&nbsp;<span style="color:#9ece6a;">chunk_metadata</span> <span style="color:#7dcfff;">JSONB</span>,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#565f89;">-- RAG chunk context</span><br/>
          &nbsp;&nbsp;<span style="color:#9ece6a;">last_embedded_at</span> <span style="color:#7dcfff;">TIMESTAMP</span>;<span style="color:#565f89;">-- freshness signal</span><br/><br/>
          <span style="color:#565f89;">-- HNSW index for sub-millisecond similarity search</span><br/>
          <span style="color:#6AAFD6;">CREATE INDEX</span> <span style="color:#9ece6a;">idx_doc_embedding</span> <span style="color:#6AAFD6;">ON</span> <span style="color:#f7768e;">documents</span><br/>
          &nbsp;&nbsp;<span style="color:#6AAFD6;">USING</span> <span style="color:#7dcfff;">hnsw</span>(embedding <span style="color:#7dcfff;">vector_cosine_ops</span>);
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================ SCHEMA → AI SUCCESS BRIDGE -->
  <section id="schema-ai" class="es-section" style="background:linear-gradient(160deg,#EBF4FB 0%,#F5F9FD 100%);">
    <div class="es-container">
      <div style="text-align:center;max-width:720px;margin:0 auto 56px;">
        <div class="es-pill" style="background:rgba(27,108,168,0.08);color:var(--es-purple);border-color:rgba(27,108,168,0.2);"><i class="fas fa-brain"></i> Database Design &amp; AI Success</div>
        <h2 class="es-h2" style="margin-bottom:16px;">Why Proper Database Design<br/><span class="es-gradient-text">Determines Your AI Outcome</span></h2>
        <p class="es-body">Across organizations today, <strong style="color:var(--es-navy);">AI adoption in database management jumped from 15% to 44% in a single year</strong> — yet Gartner warns <strong style="color:var(--es-navy);">60% of AI projects will be abandoned by end of 2026</strong> due to unready data. The gap between AI ambition and AI reality comes down to one thing: the quality and structure of your underlying database schema.</p>
      </div>

      <!-- 2-column layout: left = problem, right = solution -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-bottom:48px;" class="es-2col-grid">

        <!-- Left: The Problem -->
        <div style="background:#fff;border:1px solid rgba(239,68,68,0.15);border-radius:20px;padding:32px;box-shadow:0 4px 20px rgba(239,68,68,0.04);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
            <div style="width:44px;height:44px;border-radius:11px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-exclamation-triangle" style="color:#ef4444;font-size:1.05rem;"></i>
            </div>
            <h3 style="font-size:1.1rem;font-weight:700;color:var(--es-navy);">The Reality: Most Databases Aren't AI-Ready</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:6px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">
                <span style="font-size:0.72rem;font-weight:800;color:#ef4444;">1</span>
              </div>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Normalization failures kill AI training</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">Duplicate, redundant data in unnormalized schemas creates biased training sets. 2NF and 3NF violations mean AI models learn from noisy, inconsistent signals — producing unreliable predictions.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:6px;background:rgba(249,115,22,0.08);border:1px solid rgba(249,115,22,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">
                <span style="font-size:0.72rem;font-weight:800;color:#f97316;">2</span>
              </div>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Missing FK constraints create orphaned data</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">Without proper referential integrity, JOIN operations return broken results. AI queries across multi-table schemas surface garbage — literally training on orphaned rows with no parent context.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:6px;background:rgba(100,116,139,0.08);border:1px solid rgba(100,116,139,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">
                <span style="font-size:0.72rem;font-weight:800;color:#64748b;">3</span>
              </div>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Schema drift across platforms destroys consistency</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">84% of organizations use 2+ database platforms. When schemas diverge without governance, the same concept has different representations — AI pipelines break at every data integration point.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div style="width:28px;height:28px;border-radius:6px;background:rgba(236,72,153,0.08);border:1px solid rgba(236,72,153,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">
                <span style="font-size:0.72rem;font-weight:800;color:#ec4899;">4</span>
              </div>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">No data governance = no AI governance</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">Only 23% of organizations have formal data quality frameworks. Without schema-level governance, you cannot validate that your AI is using accurate, complete, and current data.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: The Solution -->
        <div style="background:#fff;border:1px solid rgba(27,108,168,0.2);border-radius:20px;padding:32px;box-shadow:0 4px 20px rgba(27,108,168,0.05);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
            <div style="width:44px;height:44px;border-radius:11px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fas fa-check-double" style="color:var(--es-purple);font-size:1.05rem;"></i>
            </div>
            <h3 style="font-size:1.1rem;font-weight:700;color:var(--es-navy);">What ThunderScan Reveals &amp; Fixes</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Full normalization audit — 1NF through 3NF</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">ThunderScan identifies every 2NF and 3NF violation, redundant column, and transitive dependency — with refactor scripts ready to apply.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Referential integrity map across all tables</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">Every missing FK constraint, every orphaned row, every cascading delete risk is surfaced — before your AI pipeline hits a broken JOIN.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">Data quality scoring across 8 dimensions</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">Completeness, consistency, accuracy, uniqueness, timeliness, validity, integrity, and AI-feature-readiness — all measured and scored against industry benchmarks.</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <i class="fas fa-check-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.88rem;font-weight:600;color:var(--es-navy);margin-bottom:2px;">AI Readiness Score with actionable roadmap</div>
                <div style="font-size:0.78rem;color:var(--es-gray);">You receive a scored AI readiness assessment with a prioritized remediation plan — so your team knows exactly what to fix first to unblock your AI initiative.</div>
              </div>
            </div>
          </div>
          <div style="background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);border-radius:10px;padding:12px 16px;margin-top:20px;">
            <span style="font-size:0.82rem;font-weight:600;color:var(--es-purple);">🎯 Teams that fix schema first ship AI features 30% faster — ThunderScan gets you there in days</span>
          </div>
        </div>
      </div>

      <!-- Data Pipeline Problem: 4+ stages of transformation -->
      <div style="background:#fff;border:1px solid var(--es-border);border-radius:20px;padding:32px;margin-bottom:32px;box-shadow:0 4px 20px rgba(2,32,62,0.04);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
          <div class="es-icon-box" style="width:42px;height:42px;border-radius:10px;margin-bottom:0;flex-shrink:0;">
            <i class="fas fa-project-diagram" style="font-size:0.95rem;"></i>
          </div>
          <div>
            <h3 style="font-size:1rem;font-weight:700;color:var(--es-navy);margin-bottom:2px;">The Data Transformation Problem — Schema Errors Compound at Every Stage</h3>
            <p style="font-size:0.78rem;color:var(--es-gray);">Industry research: data passes through 4+ transformation stages on average. A schema defect at stage 1 becomes a catastrophic data quality failure by stage 4.</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0;overflow-x:auto;padding-bottom:8px;">
          <!-- Stage 1 -->
          <div style="flex:1;min-width:120px;background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.15);border-radius:12px 0 0 12px;padding:16px 14px;text-align:center;">
            <div style="width:32px;height:32px;border-radius:50%;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-database" style="font-size:0.78rem;color:#ef4444;"></i>
            </div>
            <div style="font-size:0.78rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Source DB</div>
            <div style="font-size:0.68rem;color:#ef4444;font-weight:600;">Schema defect enters</div>
          </div>
          <div style="width:24px;height:2px;background:linear-gradient(90deg,rgba(239,68,68,0.4),rgba(249,115,22,0.4));flex-shrink:0;"></div>
          <!-- Stage 2 -->
          <div style="flex:1;min-width:120px;background:rgba(249,115,22,0.05);border:1px solid rgba(249,115,22,0.15);border-top:1px solid rgba(249,115,22,0.15);border-bottom:1px solid rgba(249,115,22,0.15);padding:16px 14px;text-align:center;">
            <div style="width:32px;height:32px;border-radius:50%;background:rgba(249,115,22,0.1);border:1px solid rgba(249,115,22,0.2);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-exchange-alt" style="font-size:0.78rem;color:#f97316;"></i>
            </div>
            <div style="font-size:0.78rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">ETL / Transform</div>
            <div style="font-size:0.68rem;color:#f97316;font-weight:600;">52% report quality issues</div>
          </div>
          <div style="width:24px;height:2px;background:linear-gradient(90deg,rgba(249,115,22,0.4),rgba(231,189,115,0.6));flex-shrink:0;"></div>
          <!-- Stage 3 -->
          <div style="flex:1;min-width:120px;background:rgba(231,189,115,0.06);border:1px solid rgba(231,189,115,0.2);border-top:1px solid rgba(231,189,115,0.2);border-bottom:1px solid rgba(231,189,115,0.2);padding:16px 14px;text-align:center;">
            <div style="width:32px;height:32px;border-radius:50%;background:rgba(231,189,115,0.1);border:1px solid rgba(231,189,115,0.25);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-warehouse" style="font-size:0.78rem;color:var(--es-gold);"></i>
            </div>
            <div style="font-size:0.78rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Data Warehouse</div>
            <div style="font-size:0.68rem;color:var(--es-gold);font-weight:600;">Defect now embedded</div>
          </div>
          <div style="width:24px;height:2px;background:linear-gradient(90deg,rgba(231,189,115,0.6),rgba(236,72,153,0.4));flex-shrink:0;"></div>
          <!-- Stage 4 -->
          <div style="flex:1;min-width:120px;background:rgba(236,72,153,0.05);border:1px solid rgba(236,72,153,0.15);border-top:1px solid rgba(236,72,153,0.15);border-bottom:1px solid rgba(236,72,153,0.15);padding:16px 14px;text-align:center;">
            <div style="width:32px;height:32px;border-radius:50%;background:rgba(236,72,153,0.08);border:1px solid rgba(236,72,153,0.15);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-robot" style="font-size:0.78rem;color:#ec4899;"></i>
            </div>
            <div style="font-size:0.78rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">AI / ML Training</div>
            <div style="font-size:0.68rem;color:#ec4899;font-weight:600;">Model learns bad patterns</div>
          </div>
          <div style="width:24px;height:2px;background:linear-gradient(90deg,rgba(236,72,153,0.4),rgba(239,68,68,0.6));flex-shrink:0;"></div>
          <!-- Stage 5: Failure -->
          <div style="flex:1;min-width:120px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:0 12px 12px 0;padding:16px 14px;text-align:center;">
            <div style="width:32px;height:32px;border-radius:50%;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-times" style="font-size:0.78rem;color:#ef4444;"></i>
            </div>
            <div style="font-size:0.78rem;font-weight:700;color:#ef4444;margin-bottom:3px;">AI Failure / Abandoned</div>
            <div style="font-size:0.68rem;color:#ef4444;font-weight:600;">60% of projects (Gartner)</div>
          </div>
        </div>
        <div style="margin-top:16px;padding:14px 18px;background:var(--es-purple-tint);border:1px solid rgba(27,108,168,0.15);border-radius:10px;display:flex;align-items:center;gap:10px;">
          <i class="fas fa-shield-alt" style="color:var(--es-purple);font-size:1rem;flex-shrink:0;"></i>
          <span style="font-size:0.83rem;color:var(--es-navy);font-weight:500;"><strong style="color:var(--es-purple);">ThunderScan intercepts at Stage 1</strong> — detecting schema defects at the source before they propagate through 4+ transformation stages and corrupt your AI training data.</span>
        </div>
      </div>

      <!-- Common Database Design Mistakes grid -->
      <div style="background:#fff;border:1px solid var(--es-border);border-radius:20px;padding:32px;box-shadow:0 4px 20px rgba(2,32,62,0.04);">
        <div style="text-align:center;margin-bottom:28px;">
          <div class="es-pill" style="display:inline-flex;"><i class="fas fa-list-ul"></i> Most Common Design Mistakes ThunderScan Catches</div>
          <p style="font-size:0.85rem;color:var(--es-gray);margin-top:10px;max-width:600px;margin-left:auto;margin-right:auto;">Based on analysis of thousands of production databases — these are the most prevalent and most damaging schema issues found during scans.</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;" class="es-3col-grid">
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:#ef4444;font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Missing Primary Keys</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">Tables without PKs prevent indexing, cause duplicate rows, and break every ORM and AI data loader.</div>
            </div>
          </div>
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:#ef4444;font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">No FK Constraints Enforced</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">Orphaned records accumulate silently — AI queries return broken join results with no indication of data integrity failure.</div>
            </div>
          </div>
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:#f97316;font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Storing Everything in One Table</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">God-tables averaging 200+ columns are common. Query performance degrades exponentially; AI feature extraction becomes impossible.</div>
            </div>
          </div>
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:#f97316;font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">Using VARCHAR for Everything</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">Storing dates, integers, and booleans as text destroys type safety and prevents numeric aggregation — essential for AI feature engineering.</div>
            </div>
          </div>
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">No Indexes on FK Columns</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">The #1 cause of slow JOIN queries. Industry surveys show 12+ missing FK indexes on average in production databases of 100+ tables.</div>
            </div>
          </div>
          <div style="background:var(--es-bg-soft);border:1px solid var(--es-border);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;">
            <i class="fas fa-exclamation-circle" style="color:var(--es-purple);font-size:0.95rem;margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--es-navy);margin-bottom:3px;">No AI-Readiness Schema Design</div>
              <div style="font-size:0.75rem;color:var(--es-gray);">51% now use AI for schema design, yet schemas lack embedding columns, HNSW indexes, and metadata fields that modern AI workloads require.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="es-divider"></div>

  <div class="es-divider"></div>

  <!-- ============================================================ HOW IT WORKS -->
  <section id="contact" class="es-section" style="background:linear-gradient(180deg,#F8F7FF 0%,rgba(27,108,168,0.04) 100%);">
    <div class="es-container">
      <div style="max-width:640px;margin:0 auto;text-align:center;">
        <div style="width:72px;height:72px;border-radius:20px;background:linear-gradient(135deg,#1B6CA8,#6AAFD6);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;box-shadow:0 8px 32px rgba(27,108,168,0.35);" class="es-float">
          <i class="fas fa-bolt" style="color:#fff;font-size:1.8rem;"></i>
        </div>

        <h2 class="es-h2" style="margin-bottom:16px;">
          Ready to Build Your<br/>
          <span class="es-gradient-text">AI-Ready Database?</span>
        </h2>
        <p class="es-body" style="margin-bottom:36px;">
          Get a comprehensive schema health score, AI readiness maturity assessment, data quality scorecard, and auto-generated fix scripts — in minutes, not months. Don't let database debt delay your AI strategy by 2–3 years.
        </p>

        <!-- Form -->
        <form id="es-form" onsubmit="handleForm(event)" style="max-width:440px;margin:0 auto 24px;">
          <div style="display:flex;gap:10px;">
            <input
              id="es-email"
              type="email"
              placeholder="your@company.com"
              required
              style="flex:1;padding:13px 18px;border:1.5px solid var(--es-border);border-radius:10px;font-size:0.9rem;color:var(--es-navy);outline:none;transition:border-color 0.2s;font-family:inherit;"
              onfocus="this.style.borderColor='var(--es-purple)'"
              onblur="this.style.borderColor='var(--es-border)'"
            />
            <button type="submit" class="es-btn-primary" style="white-space:nowrap;padding:13px 22px;">
              <i class="fas fa-rocket" style="margin-right:6px;"></i>Request Demo
            </button>
          </div>
        </form>

        <div id="es-success" class="hidden">
          <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(34,197,94,0.08);border:1px solid rgba(34,197,94,0.2);border-radius:12px;padding:12px 24px;color:#16a34a;font-weight:600;font-size:0.9rem;">
            <i class="fas fa-check-circle"></i> Thank you! We'll be in touch shortly.
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-top:20px;">
          <span style="font-size:0.82rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;">
            <i class="fas fa-check" style="color:#16a34a;font-size:0.7rem;"></i> No credit card required
          </span>
          <span style="font-size:0.82rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;">
            <i class="fas fa-check" style="color:#16a34a;font-size:0.7rem;"></i> Read-only access only
          </span>
          <span style="font-size:0.82rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;">
            <i class="fas fa-check" style="color:#16a34a;font-size:0.7rem;"></i> Schema health score in minutes
          </span>
          <span style="font-size:0.82rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;">
            <i class="fas fa-check" style="color:#16a34a;font-size:0.7rem;"></i> AI readiness maturity report
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================================ FOOTER -->
  <footer style="border-top:1px solid var(--es-border-soft);padding:40px 0;background:var(--es-white);">
    <div class="es-container">
      <div class="es-footer-inner">
        <div class="es-logo">
          <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:28px;width:auto;object-fit:contain;"
            onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
        </div>

        <div class="es-footer-links">
          <a href="/problem" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Problem</a>
          <a href="/problem#anti-patterns" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Database Scan</a>
          <a href="/solutions#how-it-works" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">How It Works</a>
          <a href="/solutions#security" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Security</a>
          <a href="/solutions#roi" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">ROI</a>
          <a href="/data-ai#ai-readiness" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">AI Readiness</a>
          <a href="/solutions#roadmap-report" style="font-size:0.85rem;color:var(--es-gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--es-navy)'" onmouseout="this.style.color='var(--es-gray)'">Implementation</a>
        </div>

        <span style="font-size:0.8rem;color:var(--es-gray);">© 2026 Thor ThunderScan</span>
      </div>

      <div class="es-divider" style="margin-bottom:20px;"></div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;">
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> SQL Server</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> MySQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-database" style="color:var(--es-purple);opacity:0.5;"></i> PostgreSQL</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-shield-alt" style="color:#16a34a;opacity:0.6;"></i> SOC2 Compliant</span>
        <span style="color:var(--es-border);">•</span>
        <span style="font-size:0.78rem;color:var(--es-gray);display:flex;align-items:center;gap:5px;"><i class="fas fa-lock" style="color:var(--es-purple);opacity:0.5;"></i> TLS 1.3 Encrypted</span>
      </div>
    </div>
  </footer>

  <!-- Responsive grid fixes -->
  <style>
    @media (max-width: 900px) {
      .es-hero-grid, .es-2col-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .es-3col-grid { grid-template-columns: 1fr !important; }
      .es-4col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr 1fr !important; }
      .es-steps-row { flex-direction: column !important; align-items: center !important; }
      .es-steps-row > div[style*="width:32px"] { display: none !important; }
      .roi-formula-grid { grid-template-columns: 1fr 1fr !important; }
    }
    @media (max-width: 540px) {
      .es-4col-grid { grid-template-columns: 1fr !important; }
      .es-5col-grid { grid-template-columns: 1fr !important; }
      .roi-formula-grid { grid-template-columns: 1fr !important; }
    }
  </style>

  <script>
    // Solutions dropdown — click label → go to #features; click chevron → open dropdown
    function toggleSolutions(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('solutions-toggle');
        const menu   = document.getElementById('solutions-menu');
        const isOpen = menu.classList.contains('open');
        closeDataAI();
        if (isOpen) {
          closeSolutions();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeSolutions() {
      document.getElementById('solutions-menu').classList.remove('open');
      document.getElementById('solutions-toggle').classList.remove('open');
    }
    // Data & AI dropdown — click label → go to #ai-readiness; click chevron → open dropdown
    function toggleDataAI(e) {
      if (e.target.classList.contains('chevron') || e.target.closest('.chevron')) {
        e.preventDefault();
        e.stopPropagation();
        const toggle = document.getElementById('dataai-toggle');
        const menu   = document.getElementById('dataai-menu');
        const isOpen = menu.classList.contains('open');
        closeSolutions();
        if (isOpen) {
          closeDataAI();
        } else {
          const rect = toggle.getBoundingClientRect();
          menu.style.top  = (rect.bottom + 8) + 'px';
          menu.style.left = (rect.left + rect.width / 2) + 'px';
          menu.style.transform = 'translateX(-50%)';
          menu.classList.add('open');
          toggle.classList.add('open');
        }
      }
    }
    function closeDataAI() {
      document.getElementById('dataai-menu').classList.remove('open');
      document.getElementById('dataai-toggle').classList.remove('open');
    }
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
      if (!document.getElementById('nav-solutions').contains(e.target)) closeSolutions();
      if (!document.getElementById('nav-dataai').contains(e.target))    closeDataAI();
    });

    // Tab switching
    function showTab(tab) {
      ['design','compliance','aiready'].forEach(t => {
        const panel = document.getElementById('panel-' + t);
        const btn   = document.getElementById('tab-' + t);
        if (t === tab) {
          panel.classList.remove('hidden');
          btn.classList.add('active');
        } else {
          panel.classList.add('hidden');
          btn.classList.remove('active');
        }
      });
    }

    // Scroll helper
    function scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // Mobile nav
    function toggleMobileMenu() {
      const m = document.getElementById('es-mobile-menu');
      m.classList.toggle('open');
    }

    // Form submission
    function handleForm(e) {
      e.preventDefault();
      document.getElementById('es-form').style.display = 'none';
      document.getElementById('es-success').classList.remove('hidden');
    }

    // Scroll-based card reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.es-card, .es-card-soft, .es-stat').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      io.observe(el);
    });

    // eSapiens-style scroll-reveal for .es-reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.es-reveal').forEach((el, i) => {
      // stagger siblings inside same parent
      const siblings = Array.from(el.parentElement.querySelectorAll('.es-reveal'));
      if (siblings.length > 1) {
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = (idx * 0.1) + 's';
      }
      revealObserver.observe(el);
    });

    // Nav scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.es-nav');
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 4px 24px rgba(2,32,62,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });

    // ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────────
    // Map: section id → which nav element to activate
    // 'solutions' means the Solutions dropdown toggle button
    const sectionNavMap = [
      { id: 'crisis',        nav: 'problem'   },
      { id: 'anti-patterns', nav: 'problem'   },
      { id: 'features',      nav: 'solutions' },
      { id: 'security',      nav: 'solutions' },
      { id: 'roi',           nav: 'solutions' },
      { id: 'ai-readiness',  nav: 'dataai'    },
      { id: 'schema-ai',     nav: 'dataai'    },
      { id: 'how-it-works',  nav: 'solutions' },
      { id: 'roadmap-report', nav: 'solutions' },
      { id: 'contact',       nav: ''          },
    ];

    function setActiveNav(navKey) {
      // Clear all active states
      document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.remove('active');
      document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.remove('active');
      document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.remove('active');
      // Set the active one
      if (navKey === 'problem')   document.getElementById('nav-link-problem')  && document.getElementById('nav-link-problem').classList.add('active');
      if (navKey === 'solutions') document.getElementById('solutions-toggle')  && document.getElementById('solutions-toggle').classList.add('active');
      if (navKey === 'dataai')    document.getElementById('dataai-toggle')     && document.getElementById('dataai-toggle').classList.add('active');
    }

    // Use IntersectionObserver to track which section is in view
    // rootMargin: top=-40% means a section activates when it reaches 40% from top
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const match = sectionNavMap.find(m => m.id === entry.target.id);
          if (match) setActiveNav(match.nav);
        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    // Observe all mapped sections
    sectionNavMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    // Also clear active state when at the very top (hero)
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setActiveNav('');
    }, { threshold: 0.3 });
    const heroEl = document.querySelector('.es-hero');
    if (heroEl) heroObserver.observe(heroEl);
  </script>
</body>
</body>
</html>`)
})

// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// THESIS — blog list page
// ─────────────────────────────────────────────────────────────

const thesisArticles = [
  // ── Feb 22, 2026 ──────────────────────────────────────────────
  {
    slug: 'New-Wine-Old-Wineskins',
    heroGradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%)',
    title: 'New Wine Meets Old Wineskins',
    subtitle: 'Creative Destruction, Nobel-Winning Economic Theory, and the AI Transformation of SaaS',
    description: 'The 2025 Nobel Prize in Economic Sciences provides SaaS founders with both a warning and a roadmap. Drawing on the Aghion-Howitt mathematical model (γA quality displacement, λz valuation discount), real case studies from Intercom\'s turnaround, Salesforce Agentforce, and vertical SaaS evolution — this deep research synthesis reveals how creative destruction is accelerating in software and what founders must do now.',
    date: 'Feb 22, 2026',
    readTime: '18 min read',
    tag: 'AI Strategy',
    icon: 'fa-fire',
    featured: true,
    href: '/thesis/New-Wine-Old-Wineskins',
  },
  // ── Feb 19, 2026 ──────────────────────────────────────────────
  {
    slug: 'AI-Native-B2B-Application-Development',
    heroGradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%)',
    title: 'AI-Native B2B Application Development',
    subtitle: 'Methodologies, Architectures, and Industry-Specific Strategies for Enterprise-Grade AI Applications',
    description: 'The software industry has reached a <strong>transformative inflection point</strong> in 2025, where artificial intelligence adoption among development professionals has surged to <strong>90%</strong>. This shift represents more than incremental improvement — it signals a <strong>fundamental reimagining</strong> of how enterprise applications are conceived, architected, and delivered. The organizations that will thrive are those that embrace <strong>AI-native architectures</strong> from the ground up.',
    date: 'Feb 19, 2026',
    readTime: '20 min read',
    tag: 'AI Architecture',
    icon: 'fa-microchip',
    featured: false,
    href: '/thesis/AI-Native-B2B-Application-Development',
  },
  // ── Feb 13, 2026 ──────────────────────────────────────────────
  {
    slug: 'From-SaaS-to-AIaaS',
    heroGradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%)',
    title: 'From SaaS to AIaaS: How to Survive the SaaS-pocalypse',
    subtitle: 'A Strategic Guide for B2B SaaS Founders on Transitioning from Software Tools to Agentic Intelligence',
    description: 'The seat-based SaaS model is collapsing. Generative AI is dissolving the need for human operators — and if your revenue scales with headcount, your seat count goes to zero. This article explains the shift from SaaS to AIaaS (Agentic Intelligence as a Service), the three forces accelerating it, and how B2B founders can embed agents, adopt outcome-based pricing, and disrupt themselves before competitors do.',
    date: 'Feb 13, 2026',
    readTime: '8 min read',
    tag: 'AI Strategy',
    icon: 'fa-robot',
    featured: false,
    href: '/thesis/From-SaaS-to-AIaaS',
  },
  // ── Jan 15, 2026 ──────────────────────────────────────────────
  {
    slug: 'OpenClaw-Security-Risk-and-the-SaaS-Reckoning',
    heroGradient: 'linear-gradient(135deg, #0a0f1a 0%, #0d1b2a 40%, #1a0a0a 100%)',
    title: 'OpenClaw: Security Risk and the SaaS Reckoning',
    subtitle: 'How an open-source AI agent with 160,000+ GitHub stars became the most consequential enterprise security threat of 2026 — and what it means for the future of business software',
    description: 'CVE-2026-25253, 28,000+ exposed instances, 341 malicious skills, and $800B wiped from SaaS valuations. This research-driven essay covers OpenClaw\'s architecture, its disruption of seat-based SaaS pricing, the full attack chain of 1-click RCE, prompt injection, credential leakage, identity sprawl, and what enterprise security teams must do right now.',
    date: 'Jan 15, 2026',
    readTime: '22 min read',
    tag: 'AI Security',
    icon: 'fa-shield-virus',
    featured: false,
    href: '/thesis/OpenClaw-Security-Risk-and-the-SaaS-Reckoning',
  },
  // ── Dec 10, 2025 ──────────────────────────────────────────────
  {
    slug: 'Database-Schema-Design-for-AI-Ready-Systems',
    heroGradient: 'linear-gradient(135deg, #1a2332 0%, #1e4d5c 55%, #2a7a8c 100%)',
    title: 'Database Schema Design for AI-Ready Systems',
    subtitle: 'Why Your Schema Architecture Determines Whether AI Succeeds or Fails — and the Patterns That Get It Right',
    description: 'Gartner predicts 60% of AI initiatives lacking AI-ready data will be abandoned by 2026. Yet most engineering teams continue designing schemas the same way they did in 2015. This article covers seven foundational schema design principles — temporal event modeling, AI-optimized indexing, feature store architecture, and embedding schema design — forming a coherent framework for making any production database AI-ready.',
    date: 'Dec 10, 2025',
    readTime: '18 min read',
    tag: 'Data Architecture',
    icon: 'fa-database',
    featured: false,
    href: '/thesis/Database-Schema-Design-for-AI-Ready-Systems',
  },
  // ── Oct 9, 2025 ───────────────────────────────────────────────
  {
    slug: 'Vector-Databases-and-Embedding-Architecture',
    heroGradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%)',
    title: 'Vector Databases and Embedding Architecture for Enterprise AI',
    subtitle: 'How to Choose, Architect, and Operate the Semantic Search Infrastructure Behind RAG Pipelines and AI Agents',
    description: 'The vector database market is projected to reach $10.6B by 2032. Yet most teams choose based on marketing rather than production evidence. This article covers HNSW algorithms, honest performance benchmarks (pgvectorscale: 471 QPS at 99% recall on 50M vectors), enterprise architecture patterns, chunking strategy, multi-tenant isolation, and a clear decision framework for each scale tier.',
    date: 'Oct 9, 2025',
    readTime: '20 min read',
    tag: 'AI Infrastructure',
    icon: 'fa-project-diagram',
    featured: false,
    href: '/thesis/Vector-Databases-and-Embedding-Architecture',
  },
  // ── Oct 8, 2025 ───────────────────────────────────────────────
  {
    slug: 'Database-Design-Anti-Patterns-God-Tables-and-EAV-Model',
    heroGradient: 'linear-gradient(135deg, #1a0a0a 0%, #3d1a1a 45%, #6b2d2d 100%)',
    title: 'Database Design Anti-Patterns: God Tables and EAV Model Abuse',
    subtitle: 'How Two Common Shortcuts Transform High-Performing Systems Into Unmaintainable Legacy Nightmares',
    description: 'A deep technical analysis of two catastrophic database design anti-patterns: God Tables and Entity-Attribute-Value (EAV) model abuse. Includes real-world failure cases (73-column B2B SaaS collapse, hospital EAV failure), performance benchmarks (50,000× speed differential, 2.08 GB vs 6.43 GB storage), architectural alternatives, and a recovery framework — backed by 6 cited sources.',
    date: 'Oct 8, 2025',
    readTime: '18 min read',
    tag: 'Data Architecture',
    icon: 'fa-skull-crossbones',
    featured: false,
    href: '/thesis/Database-Design-Anti-Patterns-God-Tables-and-EAV-Model',
  },
  // ── Sep 30, 2025 ──────────────────────────────────────────────
  {
    slug: 'From-CRUD-to-Cognition',
    heroGradient: 'linear-gradient(135deg, #111827 0%, #1e3a5a 40%, #1d6fa8 80%, #2D8CC4 100%)',
    title: 'From CRUD to Cognition: Why Databases Must Evolve in the AI Era',
    subtitle: 'The five structural gaps separating a CRUD database from a cognitive data layer — and the additive path to close them',
    description: 'Your model is not the problem. Your database is. This essay traces 50 years of data architecture evolution, identifies the five cognitive gaps that cause AI products to fail in production, and makes the case for an additive cognitive data stack — built on top of, not instead of, the relational foundation your application already depends on.',
    date: 'Sep 30, 2025',
    readTime: '12 min read',
    tag: 'AI Architecture',
    icon: 'fa-brain',
    featured: false,
    href: '/thesis/From-CRUD-to-Cognition',
  },
  // ── Jul 17, 2025 ──────────────────────────────────────────────
  {
    slug: 'THOR-Text-to-SQL-Engine',
    heroGradient: 'linear-gradient(135deg, #02203E 0%, #0d3b64 60%, #1B6CA8 100%)',
    title: 'THOR: The Plain-English SQL Engine Built for Enterprise',
    subtitle: 'How <a href="https://www.esapiens.ai/" target="_blank" rel="noopener" style="color:#1B6CA8;font-weight:600;">eSapiens</a> Built a Multi-Agent Text-to-SQL System That Actually Works in Production',
    description: 'Most AI-powered data tools fail in enterprise environments — wrong SQL, silent unit errors, hallucinated joins, and zero compliance guarantees. This article breaks down the THOR research paper (arXiv:2507.09592): the multi-agent architecture, self-correction loop, read-only guardrails, and real logistics case study showing 90%+ time savings. Required reading for founders building AI products on top of structured data.',
    date: 'Jul 17, 2025',
    readTime: '14 min read',
    tag: 'Text-to-SQL',
    icon: 'fa-terminal',
    featured: false,
    href: '/thesis/THOR-Text-to-SQL-Engine',
  },
  // ── Apr 7, 2025 ───────────────────────────────────────────────
  {
    slug: 'Database-Normalization-and-Schema-Design',
    heroGradient: 'linear-gradient(135deg, #1f2430 0%, #2c3e5a 55%, #3d6494 100%)',
    title: 'Database Normalization & Schema Design',
    subtitle: 'Why a Properly Normalized Schema Is the Load-Bearing Wall of Every Successful Software Application',
    description: 'Organizations lose $3.1 trillion annually to poor data quality — and most of it traces back to structural schema decisions made at the start of a project. This article covers normal forms, OLTP vs. OLAP design philosophies, referential integrity enforcement, the orphan-data pathology, the God Table anti-pattern, and seven common schema pitfalls that ThunderScan detects across real production databases every day.',
    date: 'Apr 7, 2025',
    readTime: '17 min read',
    tag: 'Data Architecture',
    icon: 'fa-layer-group',
    featured: false,
    href: '/thesis/Database-Normalization-and-Schema-Design',
  },
  // ── Mar 11, 2025 ──────────────────────────────────────────────
  {
    slug: 'SOC-2-Compliance-for-Data-Driven-SaaS',
    heroGradient: 'linear-gradient(135deg, #1c1f2e 0%, #2d3561 55%, #4a5899 100%)',
    title: 'SOC 2 Compliance for Data-Driven SaaS',
    subtitle: 'The Engineering and Operational Blueprint for Building Continuous SOC 2 Readiness into Your Data Platform',
    description: '83%+ of enterprise procurement processes now require SOC 2 before signing contracts. The 2025 AICPA updates introduce explicit AI governance requirements, continuous monitoring mandates, and cloud configuration scrutiny. This article covers AI training data governance, access controls for ML pipelines, audit logging architecture, and the automation strategy that makes SOC 2 operationally sustainable.',
    date: 'Mar 11, 2025',
    readTime: '16 min read',
    tag: 'Security',
    icon: 'fa-shield-alt',
    featured: false,
    href: '/thesis/SOC-2-Compliance-for-Data-Driven-SaaS',
  },
  // ── Jan 15, 2025 ──────────────────────────────────────────────
  {
    slug: 'Relational-vs-NoSQL-The-Architects-Dilemma',
    heroGradient: 'linear-gradient(135deg, #02203E 0%, #0a3560 60%, #1B6CA8 100%)',
    title: 'Relational vs. NoSQL: The Architect\'s Dilemma',
    subtitle: 'ACID vs. BASE, CAP Theorem Trade-offs, Enterprise Selection Criteria, the AI/LLM Impact, and Polyglot Persistence Patterns',
    description: 'Relational databases use structured tables with strict ACID compliance for high data integrity — ideal for complex transactional data. NoSQL databases use flexible, non-tabular models that scale horizontally, prioritizing speed and flexibility. This deep-dive covers pros & cons, enterprise selection criteria, the AI/LLM impact on both paradigms, and best practices for polyglot persistence architecture.',
    date: 'Jan 15, 2025',
    readTime: '25 min read',
    tag: 'Data Architecture',
    icon: 'fa-code-branch',
    featured: false,
    href: '/thesis/Relational-vs-NoSQL-The-Architects-Dilemma',
  },
  // ── Feb 12, 2024 ──────────────────────────────────────────────
  {
    slug: 'Software-Development-KPA-Maturity-Evaluation',
    heroGradient: 'linear-gradient(135deg, #0a1628 0%, #102244 50%, #1a3a6e 100%)',
    title: 'Software Development KPA Maturity Evaluation Framework',
    subtitle: 'A CMMI-Inspired, Cloud & AI Era Adapted Framework for Evaluating Development Maturity in B2B SaaS Companies',
    description: 'Golden Section VC\'s Key Process Area (KPA) methodology — derived from the CMMI framework — for evaluating software development maturity in modern SaaS organizations. Used pre-investment for technical due diligence and post-investment to guide portfolio companies toward more mature engineering practices. Covers 19 KPAs across critical development, infrastructure, and governance dimensions.',
    date: 'Feb 12, 2024',
    readTime: '20 min read',
    tag: 'Engineering Process',
    icon: 'fa-chart-bar',
    featured: false,
    href: '/thesis/Software-Development-KPA-Maturity-Evaluation',
  },
]

const THESIS_NAV = `
<nav style="background:#f0f6fb;backdrop-filter:blur(12px);border-bottom:1px solid #dce8f5;position:sticky;top:0;z-index:100;padding:0 32px;box-shadow:0 1px 8px rgba(2,32,62,0.06);">
  <div style="max-width:1200px;margin:0 auto;height:68px;display:flex;align-items:center;justify-content:space-between;">
    <a href="/" style="text-decoration:none;display:flex;align-items:center;gap:10px;">
      <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan" style="height:42px;width:auto;object-fit:contain;"
        onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
    </a>
    <div style="display:flex;align-items:center;gap:8px;">
      <a href="/" style="font-size:0.85rem;font-weight:500;color:#4D526C;text-decoration:none;padding:8px 14px;border-radius:8px;transition:background 0.15s;"
         onmouseover="this.style.background='#f0f4f8'" onmouseout="this.style.background='transparent'">← Home</a>
      <a href="/thesis-ai-wineskins" style="font-size:0.85rem;font-weight:700;color:#1B6CA8;text-decoration:none;padding:8px 16px;border-radius:8px;background:rgba(27,108,168,0.08);border:1px solid rgba(27,108,168,0.18);">Thesis</a>
      <a href="/app/login"
         style="font-size:0.85rem;font-weight:700;color:#fff;text-decoration:none;padding:8px 18px;border-radius:8px;background:linear-gradient(135deg,#4a8c6a,#6aab84);margin-left:8px;">Scan Now</a>
    </div>
  </div>
</nav>`

app.get('/thesis', (c) => {
  return c.redirect('/thesis-ai-wineskins', 301)
  const featured = thesisArticles.find((a:any) => a.featured)
  const rest = thesisArticles.filter((a:any) => !a.featured)
  const allTags = ['All', ...Array.from(new Set(thesisArticles.map((a:any) => a.tag)))]

  // keyword highlighter — deep blue color only, no background or border
  const KEYWORDS = ['CRUD','SOC 2','Normalization','Schema','Vector','Embedding','AI-Native','RAG','OLTP','OLAP','B2B']
  function hlText(text: string): string {
    let out = text
    KEYWORDS.forEach(kw => {
      const esc = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      out = out.replace(new RegExp(`(${esc})`, 'g'),
        `<mark style="background:none;color:#1B6CA8;font-weight:inherit;">$1</mark>`)
    })
    return out
  }

  // per-article keyword chips shown at bottom of each card (these keep their chip style)
  const KEYWORD_CHIPS: Record<string,{bg:string,border:string,color:string}> = {
    'CRUD':          { bg:'rgba(27,108,168,0.09)', border:'rgba(27,108,168,0.22)', color:'#1153a0' },
    'SOC 2':         { bg:'rgba(30,77,92,0.09)',   border:'rgba(30,77,92,0.22)',   color:'#1a4d5c' },
    'Normalization': { bg:'rgba(27,108,168,0.09)', border:'rgba(27,108,168,0.22)', color:'#1153a0' },
    'Schema':        { bg:'rgba(13,59,100,0.09)',  border:'rgba(13,59,100,0.22)',  color:'#0d3b64' },
    'Vector':        { bg:'rgba(27,108,168,0.09)', border:'rgba(27,108,168,0.22)', color:'#1153a0' },
    'Embedding':     { bg:'rgba(30,58,138,0.09)',  border:'rgba(30,58,138,0.22)',  color:'#1e3a8a' },
    'AI-Native':     { bg:'rgba(17,24,39,0.08)',   border:'rgba(17,24,39,0.2)',    color:'#111827' },
    'RAG':           { bg:'rgba(27,108,168,0.09)', border:'rgba(27,108,168,0.22)', color:'#1153a0' },
    'OLTP':          { bg:'rgba(30,77,92,0.09)',   border:'rgba(30,77,92,0.22)',   color:'#1a4d5c' },
    'OLAP':          { bg:'rgba(30,77,92,0.09)',   border:'rgba(30,77,92,0.22)',   color:'#1a4d5c' },
    'B2B':           { bg:'rgba(13,59,100,0.09)',  border:'rgba(13,59,100,0.22)',  color:'#0d3b64' },
  }

  // per-article keyword chips shown at bottom of each card
  const ARTICLE_KEYWORDS: Record<string, string[]> = {
    'Database-Schema-Design-for-AI-Ready-Systems':   ['Schema', 'OLTP', 'Embedding'],
    'AI-Native-B2B-Application-Development':         ['AI-Native', 'B2B', 'RAG'],
    'Vector-Databases-and-Embedding-Architecture':   ['Vector', 'Embedding', 'RAG'],
    'From-CRUD-to-Cognition':                        ['CRUD', 'Schema', 'AI-Native'],
    'Database-Normalization-and-Schema-Design':      ['Normalization', 'Schema', 'OLTP'],
    'Database-Design-Anti-Patterns-God-Tables-and-EAV-Model': ['Anti-Pattern', 'God Table', 'EAV', 'Schema'],
    'SOC-2-Compliance-for-Data-Driven-SaaS':         ['SOC 2', 'B2B', 'Schema'],
    'New-Wine-Old-Wineskins':                          ['AI-Native', 'B2B', 'Creative Destruction', 'Nobel Prize', 'AIaaS'],
    'From-SaaS-to-AIaaS':                            ['AI-Native', 'B2B', 'RAG'],
  }

  function kwChips(slug: string): string {
    const kws = ARTICLE_KEYWORDS[slug] || []
    return kws.map(kw => {
      const s = KEYWORD_CHIPS[kw] || { bg:'rgba(27,108,168,0.09)', border:'rgba(27,108,168,0.22)', color:'#1153a0' }
      return `<span style="display:inline-flex;align-items:center;gap:4px;background:${s.bg};color:${s.color};border:1px solid ${s.border};border-radius:6px;padding:3px 9px;font-size:0.7rem;font-weight:700;letter-spacing:0.03em;">${kw}</span>`
    }).join(' ')
  }

  // tag accent colors
  const TAG_ACCENT: Record<string, string> = {
    'AI Architecture':   'linear-gradient(90deg,#1B6CA8,#4895d4)',
    'AI Infrastructure': 'linear-gradient(90deg,#4a6fa5,#6aafd6)',
    'Data Architecture': 'linear-gradient(90deg,#2a7a8c,#4ab8cc)',
    'Security':          'linear-gradient(90deg,#5c6bc0,#7e8ed6)',
    'Text-to-SQL':       'linear-gradient(90deg,#1B6CA8,#4895d4)',
    'AI Strategy':       'linear-gradient(90deg,#f59e0b,#fbbf24)',
    'Engineering Process': 'linear-gradient(90deg,#10b981,#34d399)',
  }
  function accentBar(tag: string): string {
    const g = TAG_ACCENT[tag] || 'linear-gradient(90deg,#1B6CA8,#6AAFD6)'
    return `<div style="position:absolute;top:0;left:0;right:0;height:3px;background:${g};border-radius:20px 20px 0 0;"></div>`
  }

  const tagPills = allTags.map((t:any, i:number) => `
    <button onclick="filterTag('${t}')" id="tag-${t.replace(/\s+/g,'-')}"
      style="padding:7px 18px;border-radius:20px;font-size:0.8rem;font-weight:600;cursor:pointer;border:1px solid ${i===0?'#1B6CA8':'#d4dce8'};
             background:${i===0?'#1B6CA8':'#fff'};color:${i===0?'#fff':'#4D526C'};transition:all 0.18s;white-space:nowrap;letter-spacing:0.01em;"
      onmouseover="if(this.dataset.active!=='1'){this.style.borderColor='#1B6CA8';this.style.color='#1B6CA8';this.style.background='rgba(27,108,168,0.05)';}"
      onmouseout="if(this.dataset.active!=='1'){this.style.borderColor='#d4dce8';this.style.color='#4D526C';this.style.background='#fff';}"
      data-active="${i===0?'1':'0'}">${t}</button>`).join('')

  const featuredCard = featured ? (() => {
    const featGrad = (featured as any).heroGradient || 'linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 55%, #2e6b9e 100%)'
    return `
  <a href="${(featured as any).href || '/thesis/' + (featured as any).slug}" id="featured-card" data-tag="${(featured as any).tag}" target="_self" style="text-decoration:none;display:block;">
    <div style="position:relative;border-radius:22px;overflow:hidden;cursor:pointer;
                transition:transform 0.22s,box-shadow 0.22s;
                box-shadow:0 6px 32px rgba(2,32,62,0.18);"
         onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 20px 60px rgba(0,0,0,0.28)'"
         onmouseout="this.style.transform='none';this.style.boxShadow='0 6px 32px rgba(2,32,62,0.18)'">
      <!-- Article hero-matched dark gradient header band -->
      <div style="background:${featGrad};
                  padding:36px 44px 32px; position:relative; overflow:hidden;">
        <!-- Subtle dot-pattern overlay -->
        <div style="position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,0.07) 1px,transparent 1px);background-size:22px 22px;pointer-events:none;"></div>
        <!-- Glow blobs -->
        <div style="position:absolute;right:-40px;top:-40px;width:240px;height:240px;border-radius:50%;
                    background:radial-gradient(circle,rgba(255,255,255,0.08) 0%,transparent 70%);pointer-events:none;"></div>
        <div style="position:absolute;left:25%;bottom:-40px;width:200px;height:200px;border-radius:50%;
                    background:radial-gradient(circle,rgba(255,255,255,0.05) 0%,transparent 70%);pointer-events:none;"></div>
        <!-- Left accent bar -->
        <div style="position:absolute;left:0;top:0;bottom:0;width:5px;
                    background:linear-gradient(180deg,rgba(255,255,255,0.6),rgba(255,255,255,0.15));border-radius:0;pointer-events:none;"></div>

        <div style="position:relative;z-index:1;display:flex;align-items:flex-start;justify-content:space-between;gap:24px;flex-wrap:wrap;">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;flex-wrap:wrap;">
              <div style="display:inline-flex;align-items:center;gap:7px;background:rgba(245,158,11,0.18);
                          border:1px solid rgba(245,158,11,0.4);border-radius:20px;padding:5px 14px;">
                <i class="fas fa-bolt" style="color:#fbbf24;font-size:0.72rem;"></i>
                <span style="font-size:0.68rem;font-weight:800;color:#fcd34d;letter-spacing:0.09em;">FEATURED THESIS</span>
              </div>
              <span style="font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;
                           color:rgba(255,255,255,0.75);background:rgba(255,255,255,0.10);padding:5px 12px;border-radius:20px;
                           border:1px solid rgba(255,255,255,0.20);">${(featured as any).tag}</span>
            </div>
            <h2 style="font-family:'Merriweather',Georgia,serif;font-size:clamp(1.5rem,2.6vw,2.1rem);font-weight:900;
                       color:#fff;margin:0 0 14px;line-height:1.18;letter-spacing:-0.01em;">${hlText((featured as any).title)}</h2>
            <p style="font-size:0.97rem;color:#ffffff;line-height:1.72;max-width:640px;margin:0;">${hlText((featured as any).description || (featured as any).subtitle)}</p>
          </div>
          <!-- Icon box -->
          <div style="flex-shrink:0;width:72px;height:72px;border-radius:18px;
                      background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);
                      display:flex;align-items:center;justify-content:center;
                      box-shadow:0 2px 12px rgba(0,0,0,0.2);">
            <i class="fas ${(featured as any).icon}" style="color:rgba(255,255,255,0.90);font-size:1.8rem;"></i>
          </div>
        </div>
      </div>
      <!-- White footer band -->
      <div style="background:#fff;padding:20px 44px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;border:1px solid #e0eaf5;border-top:none;border-radius:0 0 22px 22px;">
        <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
          <span style="font-size:0.78rem;font-weight:600;color:#8a93a8;">
            <i class="fas fa-calendar-alt" style="margin-right:5px;color:#b0bac8;"></i>${(featured as any).date}
          </span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${kwChips((featured as any).slug)}
          </div>
        </div>
        <span style="display:inline-flex;align-items:center;gap:8px;font-size:0.85rem;font-weight:800;
                     color:#fff;background:linear-gradient(135deg,#1B6CA8,#2563eb);padding:9px 22px;border-radius:10px;
                     box-shadow:0 3px 12px rgba(27,108,168,0.28);">
          Read Thesis <i class="fas fa-arrow-right" style="font-size:0.72rem;"></i>
        </span>
      </div>
    </div>
  </a>`
  })() : ''

  const articleCards = rest.map((a:any) => {
    const grad = (a as any).heroGradient || 'linear-gradient(135deg, #02203E 0%, #0a3560 60%, #1B6CA8 100%)'
    // derive hover border color from the lightest stop of the gradient
    const hoverBorderColor = 'rgba(255,255,255,0.18)'
    return `
  <a href="${a.href || '#'}" class="thesis-card" data-tag="${a.tag}" target="_self"
     style="text-decoration:none;display:block;${!a.href ? 'cursor:default;pointer-events:none;opacity:0.72;' : ''}">
    <div class="tc-inner"
         ${a.href ? `onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 18px 52px rgba(0,0,0,0.22)'"
         onmouseout="this.style.transform='none';this.style.boxShadow='0 2px 10px rgba(0,0,0,0.10)'"` : ''}>
      <!-- Hero-matched gradient header band -->
      <div class="tc-icon-band" style="background:${grad};">
        <!-- subtle dot overlay for texture -->
        <div style="position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,0.06) 1px,transparent 1px);background-size:18px 18px;pointer-events:none;"></div>
        <!-- glow blob top-right -->
        <div style="position:absolute;right:-20px;top:-20px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.10) 0%,transparent 70%);pointer-events:none;"></div>
        <div class="tc-icon-inner" style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);box-shadow:0 1px 4px rgba(0,0,0,0.2);">
          <i class="fas ${a.icon}" style="color:rgba(255,255,255,0.92);font-size:0.85rem;"></i>
        </div>
        <span class="tc-band-tag" style="color:rgba(255,255,255,0.82);">${a.tag}</span>
        ${a.readTime ? `<span style="margin-left:auto;font-size:0.62rem;font-weight:600;color:rgba(255,255,255,0.50);position:relative;z-index:1;">${a.readTime}</span>` : ''}
        ${!a.href ? `<div style="margin-left:auto;font-size:0.64rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:rgba(255,255,255,0.35);background:rgba(255,255,255,0.06);padding:3px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);z-index:1;position:relative;">Coming Soon</div>` : ''}
      </div>
      <!-- Card body -->
      <div style="padding:20px 24px 0;flex:1;display:flex;flex-direction:column;">
        <h3 style="font-size:1.04rem;font-weight:800;color:#02203E;margin:0 0 9px;line-height:1.34;font-family:'Merriweather',Georgia,serif;">${hlText(a.title)}</h3>
        <p style="font-size:0.85rem;color:#64748b;line-height:1.65;margin:0 0 14px;flex:1;">${(a.description || a.subtitle).substring(0, 500)}${(a.description || a.subtitle).length > 500 ? '…' : ''}</p>
        <!-- Keyword chips -->
        <div style="padding:0 0 12px;display:flex;gap:5px;flex-wrap:wrap;">
          ${kwChips(a.slug)}
        </div>
      </div>
      <!-- Card footer -->
      <div style="display:flex;align-items:center;justify-content:space-between;
                  padding:12px 24px 18px;border-top:1px solid #f0f4f8;">
        <span style="font-size:0.73rem;color:#94a3b8;font-weight:500;">
          <i class="fas fa-calendar-alt" style="margin-right:4px;color:#c4cdd8;"></i>${a.date}
        </span>
        ${a.href ? `<span style="font-size:0.76rem;font-weight:800;color:#1B6CA8;display:flex;align-items:center;gap:4px;letter-spacing:0.01em;">
          Read <i class="fas fa-arrow-right" style="font-size:0.65rem;"></i>
        </span>` : `<span style="font-size:0.72rem;color:#9ca3af;font-style:italic;">Soon…</span>`}
      </div>
    </div>
  </a>`}).join('\n')

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Thesis — Thor ThunderScan</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Merriweather:wght@400;700;900&display=swap"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, sans-serif;
      background: #f4f7fb;
      color: #1a2a3a;
      -webkit-font-smoothing: antialiased;
    }

    /* ══════════════════════════════════════
       HERO — light editorial split layout
    ══════════════════════════════════════ */
    .th-hero {
      background: linear-gradient(145deg, #f0faf8 0%, #e8f6f3 22%, #f0f7f4 50%, #e8f3f8 75%, #eef7f5 100%);
      border-bottom: 1px solid #c2dfd8;
      padding: 0;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: stretch;
    }
    /* multi-layer radial mesh overlay */
    .th-hero::before {
      content: '';
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 60% 55% at 85% 15%, rgba(13,148,136,0.09) 0%, transparent 65%),
        radial-gradient(ellipse 50% 45% at 5%  85%, rgba(20,184,166,0.07) 0%, transparent 60%),
        radial-gradient(ellipse 35% 35% at 50% 50%, rgba(6,182,212,0.04) 0%, transparent 55%);
      pointer-events: none; z-index: 0;
    }
    /* dot-grid layer */
    .th-hero-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(circle, #9ecfc8 1px, transparent 1px);
      background-size: 28px 28px;
      opacity: 0.2;
      pointer-events: none; z-index: 0;
    }
    /* top shimmer line */
    .th-hero-shimmer {
      position: absolute; top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(90deg, transparent 0%, rgba(13,148,136,0.3) 25%, rgba(20,184,166,0.4) 55%, rgba(13,148,136,0.2) 78%, transparent 100%);
      pointer-events: none; z-index: 3;
    }
    /* left color accent strip */
    .th-hero::after {
      content: '';
      position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
      background: linear-gradient(180deg, #0d9488 0%, #2dd4bf 50%, #67e8f9 100%);
      pointer-events: none; z-index: 2;
    }
    .th-hero-inner {
      max-width: 1200px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 460px;
      gap: 0; align-items: center;
      padding: 56px 52px 32px 60px;
      position: relative; z-index: 1;
      width: 100%;
    }

    /* LEFT column */
    .th-hero-left { padding-right: 32px; }
    .th-eyebrow {
      display: inline-flex; align-items: center; gap: 7px;
      background: #eef5fd; border: 1px solid #bdd5ec;
      border-radius: 6px; padding: 4px 12px; margin-bottom: 24px;
    }
    .th-hero h1 {
      font-family: 'Merriweather', Georgia, serif;
      font-size: clamp(1.9rem, 3.4vw, 2.9rem); font-weight: 900;
      color: #0d1f35; line-height: 1.14; letter-spacing: -0.025em;
      margin-bottom: 18px;
    }
    .th-hero h1 em { font-style: normal; color: #1B6CA8; }
    .th-hero-sub {
      font-size: 1rem; color: #4a6070;
      line-height: 1.76; max-width: 100%; margin-bottom: 16px;
      border-left: 3px solid #bdd5ec; padding-left: 16px;
    }
    .th-stats {
      display: flex; gap: 32px; flex-wrap: wrap;
      padding-top: 24px;
      border-top: 1px solid #dde8f4;
    }
    .th-stat-num {
      font-size: 1.85rem; font-weight: 900; color: #1B6CA8;
      display: block; line-height: 1; font-family: 'Inter', sans-serif;
    }
    .th-stat-label {
      font-size: 0.69rem; font-weight: 600;
      color: #7a90a8; margin-top: 5px;
      display: block; letter-spacing: 0.06em; text-transform: uppercase;
    }

    /* RIGHT column — visual artwork */
    .th-hero-right {
      position: relative; display: flex;
      align-items: center; justify-content: center;
      height: 100%; padding: 16px 0;
    }

    /* ══════════════════════════════════════
       BODY
    ══════════════════════════════════════ */
    .th-body { background: #f4f7fb; max-width: 100%; padding: 0; }
    .th-body-inner { max-width: 1160px; margin: 0 auto; padding: 28px 40px 100px; }

    /* ── Featured card ── */
    .th-featured-wrap { margin-bottom: 36px; }
    .th-featured-label {
      display: flex; align-items: center; gap: 14px; margin-bottom: 16px;
    }
    .th-featured-label .fl-text {
      font-size: 0.67rem; font-weight: 800; text-transform: uppercase;
      letter-spacing: 0.12em; color: #1B6CA8; white-space: nowrap;
    }
    .th-featured-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg,#bdd5ec,transparent); }

    /* ── Toolbar ── */
    .th-toolbar {
      display: flex; align-items: center; justify-content: space-between;
      gap: 16px; flex-wrap: wrap; margin-bottom: 28px;
      padding: 14px 18px;
      background: #fff; border-radius: 12px;
      border: 1px solid #dde8f5;
      box-shadow: 0 1px 6px rgba(27,108,168,0.05);
    }
    .th-tag-pills { display: flex; gap: 6px; flex-wrap: wrap; }
    .th-search-wrap { position: relative; flex-shrink: 0; }
    .th-search-wrap i { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #94a3b8; font-size: 0.8rem; }
    #th-search {
      padding: 8px 13px 8px 36px; border: 1px solid #d4dce8;
      border-radius: 8px; font-size: 0.85rem; background: #f7fafd;
      color: #1a2a3a; width: 210px; transition: border-color 0.15s, box-shadow 0.15s;
    }
    #th-search:focus { outline: none; border-color: #1B6CA8; box-shadow: 0 0 0 3px rgba(27,108,168,0.10); background:#fff; }

    /* section label */
    .th-section-label {
      display: flex; align-items: center; gap: 14px; margin-bottom: 22px;
    }
    .th-section-label span {
      font-size: 0.67rem; font-weight: 800; text-transform: uppercase;
      letter-spacing: 0.1em; color: #1B6CA8; white-space: nowrap;
    }
    .th-section-label::after { content: ''; flex: 1; height: 1px; background: #dde5f0; }

    /* grid */
    .th-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 20px; grid-auto-rows: minmax(504px, auto); }

    /* article card */
    .tc-inner {
      background: #fff; border: 1px solid #e0eaf5; border-radius: 16px;
      overflow: hidden; transition: box-shadow 0.22s, transform 0.22s;
      height: 100%; position: relative; display: flex; flex-direction: column;
      box-shadow: 0 2px 10px rgba(0,0,0,0.08);
    }
    .tc-inner:hover {
      box-shadow: 0 18px 52px rgba(0,0,0,0.18);
      transform: translateY(-3px);
    }
    /* card icon band — uses article hero gradient via inline style */
    .tc-icon-band {
      height: 52px; display: flex; align-items: center; padding: 0 18px;
      position: relative; overflow: hidden;
    }
    .tc-icon-inner {
      width: 30px; height: 30px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      position: relative; z-index: 1;
      flex-shrink: 0;
    }
    .tc-band-tag {
      margin-left: 11px; font-size: 0.66rem; font-weight: 700;
      letter-spacing: 0.07em; text-transform: uppercase;
      position: relative; z-index: 1;
    }

    #th-empty { display: none; text-align: center; padding: 80px 24px; }

    /* ── Footer ── */
    .th-footer {
      background: #f4f7fb; color: #7a90a8;
      text-align: center; padding: 32px 24px; font-size: 0.79rem;
      border-top: 1px solid #dde8f4;
    }
    .th-footer a { color: #1B6CA8; text-decoration: none; }
    .th-footer a:hover { color: #0d4f80; }
      .th-hero-left { padding-right: 0; }
      .th-hero-right { display: none; }
    }
      .th-toolbar { flex-direction: column; align-items: stretch; }
      #th-search { width: 100%; }
    }
  
    @media(max-width: 900px) {
      .th-nav-inner { padding: 0 20px; height: 64px; }
      .th-nav-links { gap: 16px; }
      .th-nav-link { font-size: 0.85rem; }
    }
    @media(max-width: 680px) {
      .th-nav-links, .th-nav-cta { display: none; }
      .th-hero-inner { grid-template-columns: 1fr; padding: 48px 20px 40px; }
      .th-hero-right { display: none; }
      .th-hero h1 { font-size: clamp(1.7rem, 7vw, 2.2rem); }
      .th-body-inner { padding: 32px 16px 60px; }
      .th-toolbar { flex-direction: column; align-items: stretch; gap: 12px; }
      #th-search { width: 100%; }
      .th-card-grid { grid-template-columns: 1fr !important; }
      .th-card { padding: 18px 16px; }
    }
  </style>
</head>
<body>

${THESIS_NAV}

<!-- ═══════════ HERO ═══════════ -->
<div class="th-hero">
  <div class="th-hero-shimmer"></div>
  <div class="th-hero-dots"></div>
  <div class="th-hero-inner">

    <!-- LEFT: copy -->
    <div class="th-hero-left">
      <div class="th-eyebrow">
        <i class="fas fa-bolt" style="color:#f59e0b;font-size:0.75rem;"></i>
        <span style="font-size:0.7rem;font-weight:700;color:#f59e0b;letter-spacing:0.09em;">THOR THUNDERSCAN · THESIS</span>
      </div>
      <h1>The Data Layer<br/>Is the <em>AI Battleground</em></h1>
      <p class="th-hero-sub">AI doesn't fail at the model. <strong style="color:#1B6CA8;">It fails at the data layer</strong> — in schemas that weren't designed for cognition, databases that can't serve embeddings, SaaS pricing models that collapse under agentic load, and security postures built for a world where software couldn't act autonomously. These articles trace the fault lines: how to <strong style="color:#1B6CA8;">architect data systems that AI can reason over</strong>, how to navigate the shift from <strong style="color:#1B6CA8;">CRUD to cognitive infrastructure</strong>, and what it means to build software when the agent is the user.</p>
    </div>

    <!-- RIGHT: Houston skyline photo -->
    <div class="th-hero-right">
      <img src="/static/houston-skyline.jpg" alt="Houston skyline – clarity through insight"
           style="width:100%;max-width:420px;height:auto;display:block;border-radius:16px;box-shadow:0 8px 40px rgba(2,32,62,0.18);object-fit:cover;"/>
    </div>

  </div>
</div>
<!-- ═══════════ END HERO ═══════════ -->

<div class="th-body">
<div class="th-body-inner">

  <!-- Featured card -->
  <div class="th-featured-wrap">
    <div class="th-featured-label">
      <span class="fl-text"><i class="fas fa-bolt" style="color:#f59e0b;margin-right:5px;"></i>Featured Thesis</span>
    </div>
    ${featuredCard}
  </div>

  <div class="th-toolbar">
    <div class="th-tag-pills">${tagPills}</div>
    <div class="th-search-wrap">
      <i class="fas fa-search"></i>
      <input id="th-search" type="text" placeholder="Search theses…" oninput="filterAll()"/>
    </div>
  </div>

  <div class="th-section-label">
    <span id="th-count-label">${rest.length} Article${rest.length!==1?'s':''}</span>
  </div>

  <div class="th-grid" id="th-grid">
    ${articleCards}
  </div>

  <div id="th-empty">
    <i class="fas fa-feather-alt" style="font-size:2.8rem;color:#c8d6e8;display:block;margin-bottom:18px;"></i>
    <p style="font-size:1rem;color:#94a3b8;margin-bottom:6px;">No theses match your search.</p>
    <p style="font-size:0.85rem;color:#b0bec5;">Try a different keyword or topic.</p>
  </div>

</div>
</div>

<div class="th-footer">
  © 2026 <a href="/">Thor ThunderScan</a> · All rights reserved ·
  <a href="/app/login">Start Scanning</a>
</div>

<script>
  const articles = ${JSON.stringify(thesisArticles)};
  let activeTag = 'All';

  function filterTag(tag) {
    activeTag = tag;
    document.querySelectorAll('[id^="tag-"]').forEach(btn => {
      const isActive = btn.id === 'tag-' + tag.replace(/\\s+/g, '-');
      btn.style.background  = isActive ? '#1B6CA8' : '#fff';
      btn.style.color       = isActive ? '#fff'    : '#4D526C';
      btn.style.borderColor = isActive ? '#1B6CA8' : '#d4dce8';
      btn.dataset.active    = isActive ? '1' : '0';
    });
    filterAll();
  }

  function filterAll() {
    const q = (document.getElementById('th-search').value || '').toLowerCase().trim();
    // Featured card is always visible — search/filter only applies to grid articles
    const cards = document.querySelectorAll('#th-grid .thesis-card');
    let visible = 0;
    cards.forEach((el, i) => {
      const a = articles.filter(x => !x.featured)[i];
      if (!a) return;
      const ok = (activeTag === 'All' || a.tag === activeTag) &&
                 (!q || a.title.toLowerCase().includes(q) || (a.subtitle||'').toLowerCase().includes(q) || a.tag.toLowerCase().includes(q));
      el.style.display = ok ? 'block' : 'none';
      if (ok) visible++;
    });
    document.getElementById('th-count-label').textContent = visible + ' Article' + (visible !== 1 ? 's' : '');
    document.getElementById('th-empty').style.display = visible === 0 ? 'block' : 'none';
  }
</script>
</body>
</html>`)
})

// ═══════════════════════════════════════════════════════════════
//  /thesis-ai-wineskins  —  Magazine / Consulting-firm redesign (preview only)
//  Uses the same thesisArticles data. Zero shared CSS with /thesis.
// ═══════════════════════════════════════════════════════════════
app.get('/thesis-ai-wineskins', (c) => {
  const featured  = thesisArticles.find((a:any) => a.featured)
  const rest      = thesisArticles.filter((a:any) => !a.featured)
  const allTags   = ['All', ...Array.from(new Set(thesisArticles.map((a:any) => a.tag)))]

  // strip HTML tags for plain-text contexts
  const strip = (s:string) => s.replace(/<[^>]*>/g,'')

  // truncate description
  const trunc = (s:string, n=220) => {
    const t = strip(s)
    return t.length > n ? t.slice(0,n).trimEnd() + '…' : t
  }

  // tag color map
  const TAG_COLOR: Record<string,string> = {
    'AI Strategy':       '#b45309',
    'AI Architecture':   '#1e40af',
    'AI Infrastructure': '#1e3a8a',
    'Data Architecture': '#065f46',
    'Security':          '#6d28d9',
    'Text-to-SQL':       '#0369a1',
    'AI Security':       '#9f1239',
    'Engineering Process':'#0f766e',
  }
  const tagColor = (t:string) => TAG_COLOR[t] || '#1e40af'

  // issue number map (most recent = Vol.I No.1, etc.)
  const issueLabel = (i:number) => `No.${String(i+1).padStart(2,'0')}`

  // render tag filter pills
  const tagPills2 = allTags.map((t:any, i:number) => `
    <button onclick="f2Tag('${t}')" id="t2-${t.replace(/[\s\/]+/g,'-')}"
      class="t2-pill${i===0?' t2-pill-active':''}">${t}</button>`).join('')

  // featured hero card
  const f = featured as any
  const featHero = f ? `
  <a href="${f.href||'/thesis/'+f.slug}" class="t2-hero-link">
    <div class="t2-hero-card">
      <!-- left accent -->
      <div class="t2-hero-accent"></div>
      <div class="t2-hero-inner">
        <!-- eyebrow -->
        <div class="t2-hero-eyebrow">
          <span class="t2-issue-badge">Featured</span>
          <span class="t2-hero-tag" style="color:${tagColor(f.tag)};">${f.tag}</span>
          <span class="t2-hero-date">${f.date}</span>
        </div>
        <!-- title -->
        <h2 class="t2-hero-title">${strip(f.title)}</h2>
        <p class="t2-hero-sub">${strip(f.subtitle||'')}</p>
        <p class="t2-hero-desc">${trunc(f.description||f.subtitle,320)}</p>
        <!-- footer -->
        <div class="t2-hero-foot">
          <span class="t2-read-time"><i class="fas fa-clock"></i> ${f.readTime}</span>
          <span class="t2-cta">Read Thesis <i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
      <!-- decorative number -->
      <div class="t2-hero-bg-num">01</div>
    </div>
  </a>` : ''

  // article cards — alternating layout for visual rhythm
  const cards2 = rest.map((a:any, i:number) => {
    const tc = tagColor(a.tag)
    return `
  <a href="${a.href||'#'}" class="t2-card" data-tag="${a.tag}"
     style="${!a.href?'pointer-events:none;opacity:0.6;':''}" >
    <article class="t2-card-inner">
      <div class="t2-card-head">
        <span class="t2-card-tag" style="color:${tc};border-color:${tc}33;">${a.tag}</span>
        ${!a.href ? '<span class="t2-coming-soon">Coming Soon</span>' : ''}
      </div>
      <div class="t2-card-rule" style="background:${tc};"></div>
      <h3 class="t2-card-title">${strip(a.title)}</h3>
      <p class="t2-card-desc">${trunc(a.description||a.subtitle,200)}</p>
      <div class="t2-card-foot">
        <span class="t2-card-date"><i class="fas fa-calendar-alt"></i> ${a.date}</span>
        <span class="t2-card-rt">${a.readTime||''}</span>
      </div>
    </article>
  </a>`
  }).join('\n')

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Thesis — Thor ThunderScan</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Merriweather:ital,wght@0,400;0,700;0,900;1,400&display=swap"/>
  <style>
    /* ── RESET ── */
    .t2-root *, .t2-root *::before, .t2-root *::after { box-sizing:border-box; margin:0; padding:0; }
    .t2-root a { text-decoration:none; color:inherit; }

    /* ── PAGE SHELL ── */
    .t2-root {
      overflow-x:hidden;
      font-family:'Inter',sans-serif;
      background:#f4f7fb;
      color:#1a2a3a;
      -webkit-font-smoothing:antialiased;
      min-height:100vh;
    }

    /* ── NAV ── */
    .t2-nav {
      background:#f0f6fb;
      backdrop-filter:blur(12px);
      border-bottom:1px solid #dce8f5;
      position:sticky; top:0; z-index:200;
      padding:0 40px;
      box-shadow:0 1px 8px rgba(2,32,62,0.06);
    }
    .t2-nav-inner {
      max-width:1260px; margin:0 auto;
      height:68px; display:flex; align-items:center; justify-content:space-between;
    }
    .t2-nav-logo img { height:42px; width:auto; object-fit:contain; }
    .t2-nav-links { display:flex; align-items:center; gap:6px; }
    .t2-nav-links a {
      font-size:0.85rem; font-weight:500; color:#4D526C;
      padding:8px 14px; border-radius:8px; transition:color 0.15s, background 0.15s;
      text-decoration:none;
    }
    .t2-nav-links a:hover { color:#1a2a3a; background:#f0f4f8; }
    .t2-nav-links a.t2-nav-active {
      color:#1B6CA8; background:rgba(27,108,168,0.08);
      border:1px solid rgba(27,108,168,0.18); font-weight:700;
    }
    .t2-nav-links a.t2-nav-cta {
      color:#fff; background:linear-gradient(135deg,#4a8c6a,#6aab84);
      font-weight:700; margin-left:8px; padding:8px 18px; border-radius:8px;
    }

    /* ════════════════════════════════════════
       HERO — full-bleed wineskins bg, primary + secondary cards
    ════════════════════════════════════════ */
    .t2-hero {
      position:relative;
      min-height:59vh;
      display:flex; flex-direction:column;
      overflow:hidden;
    }
    /* Full-bleed background image */
    .t2-hero-bg {
      position:absolute; inset:0; z-index:0;
      background: url('/static/wineskins-hero.jpg') right center / 55% auto no-repeat;
      background-color: #02203E;
    }
    /* Dark cinematic overlay — heavier at left where text lives */
    .t2-hero-bg::after {
      content:'';
      position:absolute; inset:0;
      background:
        linear-gradient(105deg,
          rgba(1,10,24,0.93) 0%,
          rgba(2,20,48,0.88) 30%,
          rgba(2,25,55,0.72) 55%,
          rgba(5,18,38,0.45) 80%,
          rgba(8,20,40,0.25) 100%);
    }
    /* Warm amber vignette at right — echoes the wineskin tones */
    .t2-hero-vignette {
      position:absolute; inset:0; z-index:1; pointer-events:none;
      background:
        radial-gradient(ellipse 55% 70% at 100% 60%, rgba(180,100,20,0.12) 0%, transparent 65%);
    }
    /* Dot-grid texture */
    .t2-hero-dots {
      position:absolute; inset:0; z-index:1; pointer-events:none;
      background-image:radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px);
      background-size:32px 32px;
    }
    /* Gold shimmer top line */
    .t2-hero-shimmer {
      position:absolute; top:0; left:0; right:0; height:2px; z-index:4;
      background:linear-gradient(90deg,
        transparent 0%,
        rgba(255,209,102,0.55) 18%,
        rgba(245,158,11,0.85) 50%,
        rgba(255,209,102,0.45) 80%,
        transparent 100%);
    }

    /* ── Hero inner: full-width content over bg ── */
    .t2-hero-inner {
      position:relative; z-index:2;
      max-width:1200px; margin:0 auto; width:100%;
      padding:46px 56px 38px;
      flex:1; display:flex; flex-direction:column; justify-content:center;
    }

    /* Top eyebrow row */
    .t2-hero-eyebrow {
      display:flex; align-items:center; gap:14px;
      margin-bottom:28px;
    }
    .t2-hero-issue {
      font-size:0.6rem; font-weight:800; letter-spacing:0.22em;
      text-transform:uppercase; color:rgba(255,209,102,0.9);
      border:1px solid rgba(255,209,102,0.32);
      padding:5px 14px; border-radius:3px;
      background:rgba(255,209,102,0.07);
    }
    .t2-hero-divider {
      width:1px; height:14px; background:rgba(255,255,255,0.18);
    }
    .t2-hero-label {
      font-size:0.6rem; font-weight:700; letter-spacing:0.18em;
      text-transform:uppercase; color:#fff;
    }

    /* ── PRIMARY featured article ── */
    .t2-primary-link {
      display:block; text-decoration:none;
      max-width:640px;
      margin-bottom:32px;
    }
    .t2-primary-link:hover .t2-primary-title { color:#ffd166; }
    .t2-primary-link:hover .t2-primary-cta { gap:14px; }

    .t2-primary-tag {
      display:inline-flex; align-items:center; gap:8px;
      font-size:0.6rem; font-weight:800; letter-spacing:0.18em;
      text-transform:uppercase; color:#ffd166;
      margin-bottom:20px;
    }
    .t2-primary-tag::before {
      content:''; display:inline-block;
      width:20px; height:2px; background:#ffd166; flex-shrink:0;
    }

    .t2-primary-title {
      font-family:'Merriweather',Georgia,serif;
      font-size:clamp(2rem,4vw,3.6rem);
      font-weight:900; color:#fff;
      line-height:1.08; letter-spacing:-0.03em;
      margin-bottom:16px;
      transition:color 0.2s;
    }
    .t2-primary-sub {
      font-family:'Merriweather',Georgia,serif;
      font-size:1.15rem; font-style:italic; font-weight:400;
      color:#fff; line-height:1.65;
      margin-bottom:20px;
    }
    .t2-primary-desc {
      font-size:1rem; font-weight:300;
      color:#fff; line-height:1.78;
      max-width:580px; margin-bottom:28px;
    }
    .t2-primary-cta {
      display:inline-flex; align-items:center; gap:10px;
      font-size:0.92rem; font-weight:800; letter-spacing:0.06em;
      color:#ffd166;
      border-bottom:1px solid rgba(255,209,102,0.45); padding-bottom:3px;
      transition:gap 0.2s;
    }
    .t2-primary-meta {
      display:flex; align-items:center; gap:16px;
      margin-bottom:24px; flex-wrap:wrap;
    }
    .t2-primary-date {
      font-size:0.8rem; color:#fff; font-weight:500;
    }
    .t2-primary-rt {
      font-size:0.8rem; color:#fff; font-weight:500;
    }
    .t2-primary-rt i { margin-right:4px; }

    /* ── SECONDARY article — compact strip ── */
    .t2-secondary-link {
      display:inline-flex; align-items:center; gap:20px;
      text-decoration:none;
      background:rgba(255,255,255,0.06);
      border:1px solid rgba(255,255,255,0.1);
      border-left:3px solid #3b82f6;
      border-radius:8px;
      padding:14px 22px;
      max-width:560px;
      backdrop-filter:blur(12px);
      transition:background 0.2s, border-color 0.2s, transform 0.2s;
    }
    .t2-secondary-link:hover {
      background:rgba(255,255,255,0.1);
      border-color:rgba(59,130,246,0.6);
      transform:translateX(4px);
    }
    .t2-secondary-eyebrow {
      font-size:0.58rem; font-weight:800; letter-spacing:0.16em;
      text-transform:uppercase; color:#93c5fd;
      margin-bottom:5px; display:block;
    }
    .t2-secondary-title {
      font-family:'Merriweather',Georgia,serif;
      font-size:0.9rem; font-weight:700;
      color:#fff; line-height:1.35;
      letter-spacing:-0.01em;
    }
    .t2-secondary-arrow {
      font-size:0.75rem; color:#fff;
      flex-shrink:0; margin-left:auto;
      transition:color 0.2s, transform 0.2s;
    }
    .t2-secondary-link:hover .t2-secondary-arrow {
      color:#93c5fd; transform:translateX(3px);
    }

    /* ── SCROLL CUE ── */
    .t2-scroll-cue {
      position:absolute; bottom:24px; left:50%; transform:translateX(-50%);
      z-index:3; display:flex; flex-direction:column; align-items:center; gap:6px;
    }
    .t2-scroll-cue span {
      font-size:0.58rem; font-weight:700; letter-spacing:0.18em;
      text-transform:uppercase; color:rgba(255,255,255,0.9);
    }
    .t2-scroll-arrow {
      width:26px; height:26px; border:1px solid rgba(255,255,255,0.14);
      border-radius:50%; display:flex; align-items:center; justify-content:center;
      animation:t2bounce 2s ease-in-out infinite;
    }
    .t2-scroll-arrow i { font-size:0.6rem; color:rgba(255,255,255,0.9); }
    @keyframes t2bounce {
      0%,100% { transform:translateY(0); }
      50% { transform:translateY(5px); }
    }

    /* ── CONTENT AREA ── */
    .t2-content {
      max-width:1260px; margin:0 auto; padding:72px 40px 100px;
    }

    /* ── SECTION DIVIDER ── */
    .t2-section-head {
      display:flex; flex-direction:column; gap:14px;
      margin-bottom:36px; padding-bottom:16px;
      border-bottom:2px solid #02203E;
    }
    .t2-section-head-top {
      display:flex; align-items:baseline; gap:16px;
    }
    .t2-section-head h2 {
      font-family:'Merriweather',Georgia,serif; font-size:1.3rem; font-weight:900;
      color:#02203E; letter-spacing:-0.01em;
    }
    .t2-section-count {
      font-size:0.72rem; font-weight:700; letter-spacing:0.1em;
      text-transform:uppercase; color:#9ca3af;
    }
    .t2-section-head-right { display:contents; }

    /* ── FILTER BAR ── */
    .t2-filter-bar {
      display:flex; align-items:center; gap:6px; flex-wrap:wrap;
    }
    .t2-pill {
      font-size:0.75rem; font-weight:600; letter-spacing:0.04em;
      border:1px solid #d1d5db; border-radius:3px; padding:5px 14px;
      background:#fff; color:#4b5563; cursor:pointer;
      transition:all 0.15s;
    }
    .t2-pill:hover { border-color:#0d1117; color:#0d1117; }
    .t2-pill-active { background:#02203E; color:#fff; border-color:#02203E; }

    /* ── ARTICLE GRID ── */
    .t2-grid {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:0;
    }
    .t2-card { display:block; }
    .t2-card-inner {
      border:1px solid #e5e7eb; border-radius:0;
      background:#fff; padding:32px 28px 24px;
      margin:-1px 0 0 -1px;
      height:100%;
      display:flex; flex-direction:column;
      transition:background 0.2s, box-shadow 0.2s, transform 0.2s, z-index 0s;
      position:relative; z-index:1;
    }
    .t2-card:hover .t2-card-inner {
      background:#fff;
      box-shadow:0 8px 40px rgba(0,0,0,0.12);
      transform:translateY(-2px);
      z-index:10;
    }
    .t2-card-head {
      display:flex; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;
    }
    .t2-card-num {
      font-size:0.62rem; font-weight:700; letter-spacing:0.12em;
      text-transform:uppercase; color:#9ca3af; font-family:'Inter',sans-serif;
    }
    .t2-card-tag {
      font-size:0.62rem; font-weight:700; letter-spacing:0.08em;
      text-transform:uppercase; border:1px solid; border-radius:2px;
      padding:2px 8px;
    }
    .t2-coming-soon {
      font-size:0.6rem; font-weight:700; letter-spacing:0.08em;
      text-transform:uppercase; color:#9ca3af; background:#f3f4f6;
      padding:2px 8px; border-radius:2px; margin-left:auto;
    }
    .t2-card-rule {
      width:32px; height:2px; border-radius:1px; margin-bottom:14px; flex-shrink:0;
    }
    .t2-card-title {
      font-family:'Merriweather',Georgia,serif;
      font-size:1.2rem; font-weight:700; line-height:1.42;
      color:#02203E; margin-bottom:10px; letter-spacing:-0.01em;
    }
    .t2-card-desc {
      font-size:1.02rem; color:#6b7280; line-height:1.7;
      flex:1; margin-bottom:20px;
    }
    .t2-card-foot {
      display:flex; align-items:center; justify-content:space-between;
      border-top:1px solid #f3f4f6; padding-top:14px; margin-top:auto;
    }
    .t2-card-date {
      font-size:0.7rem; color:#9ca3af; font-weight:500;
    }
    .t2-card-date i { margin-right:4px; }
    .t2-card-rt { font-size:0.7rem; color:#9ca3af; font-weight:500; }
    .t2-card:hover .t2-card-title { color:#1B6CA8; }
    .t2-card:hover .t2-card-inner { border-color:#bdd5ec; }
    .t2-card:hover .t2-card-foot { border-top-color:#e5e7eb; }

    /* ── EMPTY STATE ── */
    #t2-empty { display:none; padding:80px 24px; text-align:center; }
    #t2-empty p { font-size:0.95rem; color:#9ca3af; }

    /* ── FOOTER ── */
    .t2-footer {
      background:#02203E; color:rgba(255,255,255,0.75);
      text-align:center; padding:36px 24px; font-size:0.78rem;
      border-top:1px solid rgba(255,255,255,0.06);
    }
    .t2-footer a { color:rgba(255,255,255,0.9); }
    .t2-footer a:hover { color:#93c5fd; }

    /* ── RESPONSIVE ── */
    @media(max-width:1100px) {
      .t2-hero-inner { padding:52px 32px 44px; }
      .t2-primary-title { font-size:2.2rem; }
      .t2-grid { grid-template-columns:repeat(2,1fr); }
    }
    @media(max-width:768px) {
      .t2-hero-inner { padding:44px 20px 40px; }
      .t2-primary-title { font-size:1.9rem; }
      .t2-primary-sub { font-size:1rem; }
      .t2-primary-desc { font-size:0.9rem; }
      .t2-grid { grid-template-columns:1fr; }
      .t2-nav { padding:0 20px; }
      .t2-nav-inner { height:58px; }
      .t2-section-head { padding:16px 0 12px; }
      .t2-filter-bar { gap:6px; }
      .t2-pill { font-size:0.7rem; padding:5px 10px; }
      .t2-content { padding:32px 20px 48px; }
      .t2-card-title { font-size:1.05rem; }
      .t2-card-desc { font-size:0.92rem; }
    }
    @media(max-width:480px) {
      .t2-primary-title { font-size:1.55rem; }
      .t2-primary-sub { font-size:0.92rem; }
      .t2-primary-cta { font-size:0.82rem; padding:10px 18px; }
      .t2-hero-eyebrow { font-size:0.55rem; }
      .t2-scroll-cue { display:none; }
      .t2-footer { font-size:0.7rem; padding:16px 20px; }
    }
  </style>
</head>
<body>
<div class="t2-root">

  <!-- NAV -->
  <nav class="t2-nav">
    <div class="t2-nav-inner">
      <div class="t2-nav-logo">
        <a href="/">
          <img src="/static/thunderscan-logo-wide.png" alt="Thor ThunderScan"
               onerror="this.onerror=null;this.src='/static/thunderscan-logo.png'"/>
        </a>
      </div>
      <div class="t2-nav-links">
        <a href="/">&#8592; Home</a>
        <a href="/thesis-ai-wineskins" class="t2-nav-active">Thesis</a>
        <a href="/app/login" class="t2-nav-cta">Scan Now</a>
      </div>
    </div>
  </nav>

  <!-- ════════════ HERO ════════════ -->
  <section class="t2-hero">
    <div class="t2-hero-bg"></div>
    <div class="t2-hero-dots"></div>
    <div class="t2-hero-vignette"></div>
    <div class="t2-hero-shimmer"></div>

    <div class="t2-hero-inner">

      <!-- Eyebrow -->
      <div class="t2-hero-eyebrow">
        <span class="t2-hero-issue">Thor ThunderScan · Thesis</span>
        <div class="t2-hero-divider"></div>
        <span class="t2-hero-label">Feb 2026 · Featured Research</span>
      </div>

      <!-- PRIMARY: New Wine Meets Old Wineskins -->
      <a href="/thesis/New-Wine-Old-Wineskins" class="t2-primary-link">
        <span class="t2-primary-tag">AI Strategy &nbsp;·&nbsp; Feb 22, 2026</span>
        <h1 class="t2-primary-title">New Wine Meets<br/>Old Wineskins</h1>
        <p class="t2-primary-sub">Creative Destruction, Nobel-Winning Economic Theory,<br/>and the AI Transformation of SaaS</p>
        <p class="t2-primary-desc">The 2025 Nobel Prize in Economic Sciences gives SaaS founders both a warning and a roadmap. Drawing on the Aghion-Howitt model, Intercom's turnaround, and Salesforce Agentforce — this synthesis reveals how <strong>creative destruction</strong> is accelerating in software and what you must do now.</p>
        <div class="t2-primary-meta">
        </div>
        <span class="t2-primary-cta">Read Thesis <i class="fas fa-arrow-right"></i></span>
      </a>


    </div><!-- .t2-hero-inner -->

    <!-- Scroll cue -->
    <div class="t2-scroll-cue">
      <span>All Theses</span>
      <div class="t2-scroll-arrow"><i class="fas fa-chevron-down"></i></div>
    </div>
  </section>
  <!-- ════════════ END HERO ════════════ -->

  <!-- CONTENT -->
  <div class="t2-content">

    <div class="t2-grid" id="t2-grid">
      ${cards2}
    </div>

    <div id="t2-empty">
      <p>No theses match this filter.</p>
    </div>

    <!-- FILTER BAR (bottom) -->
    <div class="t2-section-head" style="margin-top:40px;margin-bottom:0;border-bottom:none;border-top:2px solid #02203E;padding-top:16px;">
      <div class="t2-filter-bar">${tagPills2}</div>
    </div>

  </div>

  <!-- FOOTER -->
  <div class="t2-footer">
    &copy; 2026 <a href="/">Thor ThunderScan</a> &middot; All rights reserved &middot;
    <a href="/app/login">Start Scanning</a>
  </div>

</div><!-- .t2-root -->

<script>
  const t2articles = ${JSON.stringify(thesisArticles)};
  let t2tag = 'All';

  function f2Tag(tag) {
    t2tag = tag;
    document.querySelectorAll('.t2-pill').forEach(b => {
      const active = b.textContent.trim() === tag;
      b.classList.toggle('t2-pill-active', active);
    });
    const cards = document.querySelectorAll('#t2-grid .t2-card');
    let vis = 0;
    cards.forEach(card => {
      const show = tag === 'All' || card.dataset.tag === tag;
      card.style.display = show ? '' : 'none';
      if (show) vis++;
    });
    const cnt = document.getElementById('t2-count');
    if (cnt) cnt.textContent = vis + ' Article' + (vis !== 1 ? 's' : '');
    const empty = document.getElementById('t2-empty');
    if (empty) empty.style.display = vis === 0 ? 'block' : 'none';
  }
</script>
</body>
</html>`)
})

export default app
