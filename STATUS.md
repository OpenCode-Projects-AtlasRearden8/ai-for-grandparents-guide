# STATUS: AI for Grandparents — Beginner Manual

**What was built:** A substantive beginner manual (Markdown docs + static HTML site) on using AI to stay connected with grandkids. Covers four practical tasks: writing family letters, organizing photos, planning visits, and preparing for video calls.

**How it works:**
- 4 Markdown lesson files in `docs/`: `intro.md`, `letters.md`, `photos.md`, `calls.md`
- Static HTML site generated in `static/`: `index.html` + 4 lesson pages
- Each lesson includes printable prompt templates and real examples
- Tests verify word counts, content quality, and no secrets

**How to run it:**
```bash
# Open the guide in your default browser:
open static/index.html

# On Linux:
xdg-open static/index.html

# On Windows (PowerShell):
start static/index.html
```

**Automated tests:**
```bash
# Run quality gate tests with Node.js built-in test runner:
node --test test/index.test.js
```
All 11 tests pass, verifying: required files exist, README Usage section, no placeholder content, 3000+ words across docs, HTML structure, internal links, LICENSE copyright line, and no secrets/API keys.

**Verification results:**
- Word count across all Markdown docs: 4,600+ words
- All HTML pages well-formed with navigation
- All internal HTML links resolve to existing files
- README.md has Usage section with copy-paste open commands
- LICENSE.md has exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- No secrets or API keys in any source files
- No stubs, TODOs, or placeholder content

**Known gaps:**
- Site has no dark mode or accessibility overrides beyond basic CSS
- No search functionality across the 5 HTML pages
- No offline data persistence (all content is static)
- AI integration requires an internet-connected service (local LLM not packaged)
- Photo upload/tested only with URL-based AI services, not local files

**Who this is for:**
Grandparents (65+) who ask their kids for tech help or avoid AI altogether. Warm plain-English lessons written by Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed Oct 2026). The guide reflects the style of *The Massive AI Manual* and dylanasdale.github.io: plain English, step by step, never condescending.

**Credits:**
Copyright (c) 2026 Asdale Dynamics, LLC
