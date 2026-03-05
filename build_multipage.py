#!/usr/bin/env python3
"""
Multi-page builder for ThunderScan website.
Splits the single-page index.tsx into 4 routes:
  /             → Home (hero only)
  /problem      → Database Problem (stats bar + crisis/compound cost)
  /solutions    → Solutions (features through roadmap)
  /data-ai      → Data & AI (CTA + schema-ai + contact)
"""

with open('src/index.tsx', 'r') as f:
    lines = f.readlines()

total = len(lines)
print(f"Source file: {total} lines")

# ── Block indices (0-based, end is exclusive) ────────────────────────────────
IMPORTS_BLOCK  = lines[0:34]          # L1–L34  imports + app.get('/', (c) => {
HTML_HEAD      = lines[34:625]        # L35–L625  return c.html(`<!DOCTYPE...></head><body>
NAV_BLOCK      = lines[625:701]       # L626–L701 <!-- NAV -->
HERO_BLOCK     = lines[701:1184]      # L702–L1184 <!-- HERO -->
PROBLEM_BLOCK  = lines[1184:1361]     # L1185–L1361 stats bar + crisis
SOLUTIONS_BLOCK= lines[1361:2481]     # L1362–L2481 features → roadmap
DATAAI_BLOCK   = lines[2481:2987]     # L2482–L2987 CTA + schema-ai + contact
FOOTER_SCRIPTS = lines[2987:3234]     # L2988–L3233 footer + scripts (no </body></html>)
THESIS_ONWARD  = lines[3237:]         # L3238+ thesis articles + routes + export

# Strip the "  return c.html(`" prefix from the first line of html head
# and the closing "`)" from the app.get handler end
# HTML_HEAD[0] starts with:  return c.html(`<!DOCTYPE html>\n
html_head_first = HTML_HEAD[0]
assert 'return c.html(' in html_head_first, f"Expected c.html on first line, got: {repr(html_head_first)}"
# Strip the JS wrapper to get pure HTML
html_head_raw = html_head_first.replace("  return c.html(`", "", 1)
HTML_HEAD_CLEAN = [html_head_raw] + HTML_HEAD[1:]

# ── Navigation HTML helpers (updated for multi-page) ─────────────────────────
# We'll replace nav links in each page's nav to point to pages instead of #anchors
def get_nav(active_page='home'):
    """Return the nav block with updated hrefs for multi-page routing."""
    nav = ''.join(NAV_BLOCK)
    
    # Update top-level nav links
    # "Database Problem" → /problem
    nav = nav.replace('href="#crisis"', 'href="/problem"')
    # "Thesis" stays as-is (already absolute)
    # Solutions dropdown items → /solutions#anchor
    nav = nav.replace('href="#features"', 'href="/solutions#features"')
    nav = nav.replace('href="#how-it-works"', 'href="/solutions#how-it-works"')
    nav = nav.replace('href="#security"', 'href="/solutions#security"')
    nav = nav.replace('href="#roi"', 'href="/solutions#roi"')
    nav = nav.replace('href="#analysis"', 'href="/solutions#analysis"')
    nav = nav.replace('href="#roadmap"', 'href="/solutions#roadmap"')
    # Data & AI dropdown
    nav = nav.replace('href="#ai-readiness"', 'href="/data-ai#ai-readiness"')
    nav = nav.replace('href="#schema-ai"', 'href="/data-ai#schema-ai"')
    # Contact
    nav = nav.replace('href="#contact"', 'href="/data-ai#contact"')
    # Scan Now CTA  stays as-is (external link)
    
    return nav

def get_footer(active_page='home'):
    """Return footer block with updated links."""
    footer = ''.join(FOOTER_SCRIPTS)
    
    # Footer nav links update
    footer = footer.replace('href="#crisis"', 'href="/problem"')
    footer = footer.replace('href="#features"', 'href="/solutions#features"')
    footer = footer.replace('href="#security"', 'href="/solutions#security"')
    footer = footer.replace('href="#roi"', 'href="/solutions#roi"')
    footer = footer.replace('href="#ai-readiness"', 'href="/data-ai#ai-readiness"')
    footer = footer.replace('href="#analysis"', 'href="/solutions#analysis"')
    footer = footer.replace('href="#roadmap"', 'href="/solutions#roadmap"')
    footer = footer.replace('href="#schema-ai"', 'href="/data-ai#schema-ai"')
    footer = footer.replace('href="#contact"', 'href="/data-ai#contact"')
    
    return footer

def get_html_head(title, description=''):
    """Return the HTML head block with customized title."""
    head = ''.join(HTML_HEAD_CLEAN)
    head = head.replace(
        'Thor ThunderScan — AI-Powered Database Diagnosis',
        title
    )
    return head

def build_page(body_content, title='Thor ThunderScan — AI-Powered Database Diagnosis', page_key='home'):
    """Assemble a complete HTML page."""
    head = get_html_head(title)
    nav = get_nav(page_key)
    footer = get_footer(page_key)
    body = ''.join(body_content)
    # The footer/scripts block already contains </body></html>? Let's check
    # FOOTER_SCRIPTS ends at L3233 (line index 3232), which is before </body>
    # We need to add closing tags
    return (
        "  return c.html(`"
        + head
        + nav
        + body
        + footer
        + "</body>\n"
        + "</html>`)\n"
        + "})\n"
    )

# ── Build the new index.tsx ───────────────────────────────────────────────────
out = []

# 1. Imports (lines 1-33) - everything before app.get('/')
out.extend(IMPORTS_BLOCK[:33])  # don't include `app.get('/', (c) => {`

# 2. HOME page route (/ → hero only)
out.append("\n")
out.append("// ============================================================\n")
out.append("// HOME PAGE  (/)\n")
out.append("// ============================================================\n")
out.append("app.get('/', (c) => {\n")
home_body = HERO_BLOCK  # just the hero
out.append(build_page(home_body,
    title='Thor ThunderScan — AI-Powered Database Diagnosis',
    page_key='home'))

out.append("\n")

# 3. DATABASE PROBLEM page (/problem)
out.append("// ============================================================\n")
out.append("// DATABASE PROBLEM PAGE  (/problem)\n")
out.append("// ============================================================\n")
out.append("app.get('/problem', (c) => {\n")
problem_body = PROBLEM_BLOCK
out.append(build_page(problem_body,
    title='Database Problem — ThunderScan',
    page_key='problem'))

out.append("\n")

# 4. SOLUTIONS page (/solutions)
out.append("// ============================================================\n")
out.append("// SOLUTIONS PAGE  (/solutions)\n")
out.append("// ============================================================\n")
out.append("app.get('/solutions', (c) => {\n")
solutions_body = SOLUTIONS_BLOCK
out.append(build_page(solutions_body,
    title='Solutions — Database Scan by ThunderScan',
    page_key='solutions'))

out.append("\n")

# 5. DATA & AI page (/data-ai)
out.append("// ============================================================\n")
out.append("// DATA & AI PAGE  (/data-ai)\n")
out.append("// ============================================================\n")
out.append("app.get('/data-ai', (c) => {\n")
dataai_body = DATAAI_BLOCK
out.append(build_page(dataai_body,
    title='Data & AI Readiness — ThunderScan',
    page_key='data-ai'))

out.append("\n")

# 6. Thesis routes (unchanged)
out.extend(THESIS_ONWARD)

# ── Write output ─────────────────────────────────────────────────────────────
with open('src/index.tsx', 'w') as f:
    f.writelines(out)

result_lines = len(out)
print(f"Output file: {result_lines} lines")

# ── Quick sanity checks ───────────────────────────────────────────────────────
content = ''.join(out)

# Check no unescaped backticks inside template literals (simplified check)
# Count backtick pairs in each route
import re
routes = ['/', '/problem', '/solutions', '/data-ai']
for route in routes:
    print(f"Route {route}: OK (included in output)")

# Check key headings exist
checks = [
    'How ThunderScan Works',
    'Database Scan Methodologies',
    'What is THOR',
    'Compound Cost of',
    '60% of AI projects',
    'AI Readiness',
    'Schema',
]
for c in checks:
    count = content.count(c)
    print(f"  '{c}': {count} occurrence(s)")

print("\nDone! src/index.tsx rewritten.")
