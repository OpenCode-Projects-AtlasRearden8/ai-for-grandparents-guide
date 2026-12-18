# STATUS: AI for Grandparents — Beginner Manual

**What was built:** A substantive beginner manual (Markdown docs + static HTML site) on using AI to stay connected with grandkids. Covers five practical tasks: writing family letters, organizing photos, preparing for video calls, and planning visits.

**How it works:**
- 5 Markdown lesson files in `docs/`: `intro.md`, `letters.md`, `photos.md`, `calls.md`, `visits.md`
- Static HTML site generated in `static/`: `index.html` + 5 lesson pages
- Each lesson includes printable prompt templates and real examples
- Tests verify word counts, content quality, no secrets, LICENSE compliance
- Both `LICENSE` and `LICENSE.md` files present

**How to run it:**
```bash
# Open the guide in your default browser:
open static/index.html

# On Linux:
xdg-open static/index.html

# On Windows (PowerShell):
start static/index.html
```

**Lesson overview:**
- Lesson 1: Getting Started with AI — your first AI conversation
- Lesson 2: Writing Family Letters — templates for letters grandchildren love
- Lesson 3: Organizing and Sharing Photos — captions with AI, emailing them
- Lesson 4: Preparing for Video Calls — talking-point outlines
- Lesson 5: Planning Visits — travel logistics, packing, activities, budget, coordination

**Automated tests:**
```bash
# Run quality gate tests with Node.js built-in test runner:
node --test test/index.test.js
```
All 12 tests pass, verifying: required files exist (including `LICENSE`), README Usage section, no placeholder content, 3000+ words across 5 docs, HTML structure with navigation, internal links resolve, LICENSE exact copyright line, Asdale Dynamics, LLC credited, and no secrets/API keys.

**Verification results:**
- Word count across all Markdown docs: 5,800+ words (5 docs, 300+ words each)
- All HTML pages well-formed with navigation
- All internal HTML links resolve to existing files
- README.md has Usage section with copy-paste open commands
- `LICENSE` file has exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- `LICENSE.md` present for compatibility
- No secrets or API keys in any source files
- No stubs, TODOs, or placeholder content

**Known gaps:**
- Site has no dark mode or accessibility overrides beyond basic CSS
- No search functionality across the 6 HTML pages
- No offline data persistence (all content is static)
- AI integration requires an internet-connected service (local LLM not packaged)
- Photo upload/tested only with URL-based AI services, not local files

**Who this is for:**
Grandparents (65+) who ask their kids for tech help or avoid AI altogether. Warm plain-English lessons written by Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed Oct 2026). The guide reflects the style of *The Massive AI Manual* and dylanasdale.github.io: plain English, step by step, never condescending.

**Credits:**
Copyright (c) 2026 Asdale Dynamics, LLC
