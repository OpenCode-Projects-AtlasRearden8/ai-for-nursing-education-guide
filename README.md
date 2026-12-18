# AI for Nurses — Beginner Guide

A plain-English, step-by-step beginner manual that helps nurses use AI tools for everyday paperwork — shift notes, patient teaching materials, rounds prep, and protocol review — without ever giving medical advice. Includes Markdown documentation, printable templates, and a static HTML site you can open right in your browser.

Built with care by **Asdale Dynamics, LLC**.

---

## Who this is for

You're a nurse — maybe a new grad, maybe a seasoned RN — and you're curious about AI but you don't want a computer science degree to use it. You want to spend less time on paperwork and more time with your patients. This guide assumes no technical background. If you can open a web browser and type, you can use it.

---

## What's inside

| Section | What you'll learn |
|---------|-------------------|
| 1. Getting Started | Pick a free AI tool, start your first conversation, follow safety rules |
| 2. Shift Notes & SBAR Handoffs | Copy-paste prompts and a printable SBAR template for fast, structured notes |
| 3. Patient Teaching Materials | Draft plain-language handouts at a 6th-grade reading level |
| 4. Preparing for Rounds | Build a one-page prep sheet with vitals, labs, medications, and questions |
| 5. Reviewing Protocols | Summarize long protocols into checklists — always verified against the original |
| 6. Printable Templates | All templates in one place, plus an AI safety checklist to post at your workstation |

---

## Usage

Open the static site directly in your browser — no install, no server, no internet needed after you have the files:

```bash
# Option 1: open directly (macOS / Linux)
open site/index.html

# Option 2: open directly (Windows, double-click in File Explorer)
# site\index.html

# Option 3: serve locally with Python (no install needed)
python3 -m http.server 8000 --directory site
# then visit http://localhost:8000

# Option 4: serve locally with Node.js (if you have npx)
npx http-server site -p 8000
# then visit http://localhost:8000
```

You can also read the Markdown docs in `docs/` directly, or print any template page from `site/templates.html`.

### Run the automated tests

```bash
# Install dependencies once (no internet needed after install)
npm install

# Run tests offline using Node.js built-in test runner
npm test
```

---

## Safety & disclaimer

This guide is **education only — never medical advice**. AI tools can make mistakes, invent facts, and miss important details about your patients. You are responsible for every decision you make about patient care.

**Never** enter real patient names, birthdates, medical record numbers, room numbers, or photos into any AI tool. Use fake labels like "Patient A" or "Mr. Smith, 68, post-op day 2."

Verify every medication, dose, lab value, and clinical step against your facility's MAR, chart, and protocols. Know your facility's policy on AI use before using it on the clock.

---

## License

MIT License. **Copyright (c) 2026 Asdale Dynamics, LLC.**

Credit: This guide is produced by **Asdale Dynamics, LLC**, Indiana (formed October 2026), founded by Dylan Asdale, registered nurse turned AI author. Dylan explains AI "like a friend would" — plain English, step by step, never condescending. More at dylanasdale.github.io.