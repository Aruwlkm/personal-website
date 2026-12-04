# Personal website — TSIS #01 (Software Engineering, KBTU)

A trilingual (Kazakh / Russian / English) personal website of a 3rd-year Information Technology student
at KBTU (School of Information Technology and Engineering). Built through a documented vibe-coding workflow
and hosted on InfinityFree.

- **Public URL:** https://aruzhan-zhumabay.freedev.app
- **Release tag:** `v1.0`
- **AI tool used:** Claude (Anthropic), model Claude Opus 5.5, in the claude.ai app

## What is inside

```
site/                     ← everything that is uploaded to InfinityFree "htdocs"
  index.html              Home
  education.html          Education (KBTU, major, school)
  portfolio.html          Completed subjects + projects
  activities.html         Hobbies, futsal team, milestones
  plans.html              Future plans
  contact.html            GitHub link, contact form, privacy statement
  404.html                Error page (used by .htaccess)
  contact.php             Server side of the contact form
  .htaccess               HTTPS redirect, 404 page, security headers, blocks hidden files
  robots.txt
  messages/.htaccess      Blocks web access to saved messages
  assets/css/style.css    All styles (minimalist white and blue theme, responsive)
  assets/js/i18n.js       ALL website text in kk / ru / en
  assets/js/main.js       Language switching, mobile menu, animations, form logic
  assets/img/favicon.svg
docs/diagrams/            Mermaid sources (.mmd) + rendered PNGs, wireframes
tests/run_tests.py        19 automated checks (Playwright + Chromium); contrast is measured on the real pages
tests/shots.py            Screenshots for the report
AGENTS.md                 Instructions for AI coding agents working on this repo
LICENSE
```

## How it works (short)

- Pages are plain HTML. Every translatable element has `data-i18n="key"`.
- `main.js` chooses the language in this order: `?lang=` in the URL → saved choice in `localStorage`
  → browser language → English. It then replaces the text, `<html lang>`, `<title>` and meta description.
- Internal links keep `?lang=…`, so a visitor never loses the chosen language.
- Without JavaScript the pages still show English text.
- The contact form is validated in the browser **and** in `contact.php`. Messages are saved to
  `site/messages/messages.log` (InfinityFree free hosting does not allow PHP `mail()`), and that folder is
  closed to the web.

## Run locally

Requirements: PHP 8 (for the form). Python 3 + Playwright + Node.js only for tests.

```bash
php -S 127.0.0.1:8080 -t site
# open http://127.0.0.1:8080
```

Opening `site/index.html` directly also works, except the form (needs PHP).

## Tests

```bash
php -S 127.0.0.1:8080 -t site          # terminal 1
python3 tests/run_tests.py             # terminal 2 → tests/results.json
```

## Edit text

Open `site/assets/js/i18n.js` and change the text in **all three** languages (`en`, `ru`, `kk`).
Keep the keys the same. Your name is in `person.name` for each language.

## Deploy (InfinityFree)

1. InfinityFree → Hosting Accounts → *Manage* → **File Manager**.
2. Open `htdocs`, delete the default `index2.html` file if there is one.
3. Upload the **contents** of `site/` (not the folder itself), including `.htaccess` and `messages/`.
4. Hosting account → **SSL Certificates** → install the free certificate for the subdomain, then open the
   `https://` address.

## Licenses

- Code (HTML, CSS, JS, PHP): MIT — see `LICENSE`.
- Personal text content: © the author, all rights reserved.
- Icons: drawn by hand as inline SVG for this project (no third-party icon set).
- No CSS framework, no JavaScript library, no external fonts — nothing third-party to license.
