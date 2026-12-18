# AI for Nurses — Beginner Guide

A plain-English, step-by-step beginner manual that helps nurses use AI tools for everyday paperwork — shift notes, patient teaching materials, rounds prep, and protocol review — without giving medical advice. Includes Markdown documentation, printable templates, and a static HTML site.

Built by **Asdale Dynamics, LLC**.

## Contents

- docs/ — Markdown documentation (Getting Started, Shift Notes, Patient Teaching, Rounds Prep, Protocol Review, Templates)
- site/ — Static HTML website (index.html + one page per guide section)
- test/ — Automated tests (Node.js, runs offline)
- LICENSE — MIT License

## Usage

Open the static site locally:

```bash
# Option 1: open index.html directly in your browser
open site/index.html

# Option 2: serve with Python (no install needed)
python3 -m http.server 8000 --directory site
# then visit http://localhost:8000

# Option 3: serve with Node.js (if you have npx)
npx http-server site -p 8000
# then visit http://localhost:8000
```

Read the Markdown docs in `docs/` directly, or print any template page from `site/templates.html`.

### Run the automated tests

```bash
# Install dependencies once
npm install

# Run tests offline (Node.js built-in test runner)
npm test
```

## What this guide covers

1. Getting Started — choosing a free AI tool, your first conversation, safety rules
2. Shift Notes & SBAR Handoffs — copy-paste prompts, printable SBAR template
3. Patient Teaching Materials — plain-language handouts at 6th-grade level
4. Preparing for Rounds — one-page prep sheet with vitals, labs, questions
5. Reviewing Protocols — summarize long protocols, verify against the original
6. Printable Templates — all templates in one place plus an AI safety checklist

## Safety & disclaimer

This guide is **education only — never medical advice**. Never enter real patient names, birthdates, medical record numbers, or other identifying information into any AI tool. Verify every medication, dose, lab value, and clinical step against your facility's MAR, chart, and protocols. You are responsible for all documentation and patient-care decisions.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: This guide is produced by **Asdale Dynamics, LLC**, Indiana (formed October 2026), founded by Dylan Asdale, registered nurse turned AI author. More at dylanasdale.github.io.