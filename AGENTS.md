# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website of one KBTU IT student, three languages (kk, ru, en), hosted on InfinityFree
free hosting (Apache-compatible, PHP 8, no `mail()`, no Node on the server).
In scope: content pages, language switching, contact form, accessibility, security headers.
Out of scope: login/authentication, databases, analytics, paid services, frameworks that need a build step.

## Repository map
- `site/` — deployable files (upload the contents to `htdocs`)
- `site/assets/js/i18n.js` — **single source of all text**; keys must exist in `en`, `ru` and `kk`
- `site/assets/js/main.js` — behaviour (no libraries)
- `site/assets/css/style.css` — styles; colours are CSS variables at the top
- `site/contact.php` — form back end; saves to `site/messages/messages.log`
- `docs/diagrams/*.mmd` — Mermaid sources of the UML/sitemap diagrams
- `tests/run_tests.py` — automated checks

## Commands
```bash
php -S 127.0.0.1:8080 -t site        # local server
python3 tests/run_tests.py           # all tests must pass (19/19)
php -l site/contact.php              # PHP syntax check
```

## Conventions
- Semantic HTML: one `<h1>` per page, `<main id="main">`, labelled form fields, `aria-current` on the active nav link.
- Any new visible text → add a `data-i18n` key and write it in **all three** languages. Never leave English inside the Kazakh or Russian version.
- English fallback text stays inside the HTML so the site works without JavaScript.
- No external CDNs, fonts or trackers (privacy statement promises this).
- Keep JavaScript framework-free; wrap `localStorage` in try/catch.
- Validate every input on the server, not only in the browser. Never output saved messages as HTML.
- Never commit secrets, passwords or `site/messages/messages.log`.
- Do not invent facts about the owner (awards, grades, jobs). If information is missing, ask.

## Acceptance criteria (summary — full list in 01_Report.pdf)
- AC-01…AC-03: every page switches between kk/ru/en and keeps the language between pages.
- AC-04: no horizontal scrolling at 360, 768 and 1366 px.
- AC-05: mobile menu opens/closes with button and Escape.
- AC-06: form shows translated errors and saves valid messages; server rejects invalid data.
- AC-07: HTTPS on the public URL, no broken links or assets, 404 page works.
- AC-08: WCAG AA contrast, keyboard access, skip link, alt text.
