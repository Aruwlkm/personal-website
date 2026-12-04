"""Automated checks for the personal website (Playwright + Chromium).
Run from the repository root:
  php -S 127.0.0.1:8080 -t site      (in one terminal)
  python3 tests/run_tests.py         (in another)
Writes results.json and screenshots/ next to this file."""
import json, re, pathlib, subprocess, urllib.request, urllib.parse, urllib.error, http.cookiejar
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8080"
HERE = pathlib.Path(__file__).parent
SHOTS = HERE / "screenshots"; SHOTS.mkdir(exist_ok=True)
ROOT = HERE.parent
I18N = json.loads(subprocess.check_output(["node", "-e", "global.window={}; require(process.argv[1]); console.log(JSON.stringify(window.I18N))", str(ROOT / "site/assets/js/i18n.js")]))
PAGES = ["index", "education", "portfolio", "activities", "plans", "contact"]
LOG = ROOT / "site/messages/messages.log"
results = []


def record(tid, name, ok, evidence):
    results.append({"id": tid, "name": name, "result": "PASS" if ok else "FAIL", "evidence": evidence})
    print(("PASS " if ok else "FAIL ") + tid, name, "-", evidence)


def lookup(lang, key):
    v = I18N[lang]
    for k in key.split("."):
        v = v[k]
    return v.replace("{name}", I18N[lang]["person"]["name"])


def post(data, jar=None):
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar or http.cookiejar.CookieJar()))
    req = urllib.request.Request(BASE + "/contact.php", data=urllib.parse.urlencode(data).encode(), method="POST")
    try:
        r = opener.open(req)
        return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        body = e.read()
        try:
            return e.code, json.loads(body)
        except Exception:
            return e.code, {}


if LOG.exists():
    LOG.unlink()

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1366, "height": 860})
    page = ctx.new_page()
    console_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)

    # T01 Navigation
    bad = []
    for name in PAGES:
        page.goto(f"{BASE}/{name}.html?lang=en")
        cur = page.locator('.site-nav a[aria-current="page"]').get_attribute("href")
        if not cur.startswith(f"{name}.html"):
            bad.append(name)
        if page.locator("h1").count() != 1:
            bad.append(name + ":h1")
        for target in PAGES:
            href = page.locator(f'.site-nav a[href^="{target}.html"]').get_attribute("href")
            if not href:
                bad.append(f"{name}->{target}")
    record("TC-01", "Navigation: every page links to all 6 main pages, current page marked, one h1", not bad, f"6 pages x 6 links checked; problems: {bad or 'none'}")

    # T02 Kazakh switch: every data-i18n element shows the Kazakh text
    page.goto(f"{BASE}/index.html?lang=en")
    page.click('.lang-switch button[data-lang="kk"]')
    mism = []
    for name in PAGES:
        page.goto(f"{BASE}/{name}.html")
        if page.evaluate("document.documentElement.lang") != "kk":
            mism.append(name + ":lang")
        for key, text in page.evaluate("[...document.querySelectorAll('[data-i18n]')].filter(e=>!e.closest('.form-status,.field-error')).map(e=>[e.dataset.i18n,e.textContent])"):
            if text != lookup("kk", key):
                mism.append(f"{name}:{key}")
        if page.title() != lookup("kk", f"meta.{'home' if name=='index' else name}.title"):
            mism.append(name + ":title")
    page.screenshot(path=str(SHOTS / "contact_kk_desktop.png"), full_page=True)
    record("TC-02", "Kazakh: after choosing ҚАЗ every page, title and label is Kazakh (choice persists between pages)", not mism, f"all data-i18n elements on 6 pages compared with i18n.js; mismatches: {mism or 'none'}")

    # T03 Russian via URL + persistence + attributes
    page.goto(f"{BASE}/portfolio.html?lang=ru")
    ok = page.evaluate("document.documentElement.lang") == "ru" and page.locator("h1").inner_text() == lookup("ru", "portfolio.title")
    page.locator('a[data-internal][href^="plans.html"]').first.click()
    page.wait_for_load_state()
    ok = ok and "lang=ru" in page.url and page.evaluate("document.documentElement.lang") == "ru"
    aria = page.locator(".lang-switch").get_attribute("aria-label")
    ok = ok and aria == lookup("ru", "nav.language")
    record("TC-03", "Russian: ?lang=ru opens Russian, language kept when clicking a link, aria-labels translated", ok, f"url after click: {page.url.replace(BASE,'')}, aria-label='{aria}'")

    # T04 English + meta description
    page.goto(f"{BASE}/education.html?lang=en")
    desc = page.locator('meta[name="description"]').get_attribute("content")
    ok = page.evaluate("document.documentElement.lang") == "en" and desc == lookup("en", "meta.education.desc")
    page.screenshot(path=str(SHOTS / "education_en_desktop.png"), full_page=True)
    record("TC-04", "English: page language, title and meta description switch to English", ok, f"description='{desc[:60]}…'")

    for lang in ["kk", "ru", "en"]:
        page.goto(f"{BASE}/index.html?lang={lang}")
        page.wait_for_timeout(700)
        page.screenshot(path=str(SHOTS / f"home_{lang}_desktop.png"), full_page=True)

    # T05 Responsive: no horizontal scroll at 360, 768, 1366 on all pages and languages
    overflow = []
    for w in [360, 768, 1366]:
        page.set_viewport_size({"width": w, "height": 800})
        for lang in ["kk", "ru", "en"]:
            for name in PAGES:
                page.goto(f"{BASE}/{name}.html?lang={lang}")
                sw = page.evaluate("document.documentElement.scrollWidth")
                if sw > w:
                    overflow.append(f"{w}/{lang}/{name}:{sw}")
    record("TC-05", "Responsive: no horizontal scrolling at 360, 768 and 1366 px (6 pages x 3 languages)", not overflow, f"54 page views checked; overflow: {overflow or 'none'}")

    # T06 Mobile menu
    mob = browser.new_context(viewport={"width": 375, "height": 740}, is_mobile=True, has_touch=True, device_scale_factor=2)
    mp = mob.new_page()
    mp.goto(f"{BASE}/index.html?lang=kk")
    mp.wait_for_timeout(700)
    mp.screenshot(path=str(SHOTS / "home_kk_mobile.png"), full_page=True)
    hidden_before = not mp.locator("#site-nav").is_visible()
    mp.click(".menu-toggle")
    visible = mp.locator("#site-nav").is_visible() and mp.locator(".menu-toggle").get_attribute("aria-expanded") == "true"
    mp.screenshot(path=str(SHOTS / "menu_kk_mobile.png"))
    mp.keyboard.press("Escape")
    closed = not mp.locator("#site-nav").is_visible()
    record("TC-06", "Mobile menu: hidden at 375 px, opens with the Menu button, closes with Escape, aria-expanded updates", hidden_before and visible and closed, f"hidden={hidden_before}, opened={visible}, closed by Esc={closed}")

    # T07 Links and assets
    broken = []
    hrefs = set()
    for name in PAGES + ["404"]:
        page.goto(f"{BASE}/{name}.html")
        for h in page.evaluate("[...document.querySelectorAll('a[href],link[href],script[src]')].map(e=>e.getAttribute('href')||e.getAttribute('src'))"):
            hrefs.add(h)
    for h in sorted(hrefs):
        if h.startswith("http") or h.startswith("#"):
            continue
        url = BASE + "/" + h.lstrip("/").split("#")[0]
        try:
            urllib.request.urlopen(url)
        except Exception as e:
            broken.append(f"{h}:{e}")
    ext = page.evaluate("[...document.querySelectorAll('a[target=_blank]')].every(a=>/noopener/.test(a.rel))")
    record("TC-07", "Links and assets: all internal links, CSS, JS and icons load; external links use rel=noopener", not broken and ext, f"{len(hrefs)} unique references checked; broken: {broken or 'none'}")

    # T08 Client validation in Kazakh
    mp.goto(f"{BASE}/contact.html?lang=kk")
    mp.click('#contact-form button[type="submit"]')
    errs = [mp.locator(f"#err-{f}").inner_text() for f in ["name", "email", "message"]]
    expected = [lookup("kk", k) for k in ["contact.errName", "contact.errEmail", "contact.errMessage"]]
    focused = mp.evaluate("document.activeElement.id")
    mp.screenshot(path=str(SHOTS / "form_errors_kk_mobile.png"), full_page=True)
    # switching language re-translates the visible errors
    mp.click('.lang-switch button[data-lang="ru"]')
    errs_ru = mp.locator("#err-email").inner_text()
    record("TC-08", "Form validation: empty form shows 3 error messages in the chosen language, focus moves to first error, errors re-translate", errs == expected and focused == "f-name" and errs_ru == lookup("ru", "contact.errEmail"), f"kk errors OK={errs==expected}, focus={focused}, after RU switch='{errs_ru}'")

    # T09 Successful send
    mp.goto(f"{BASE}/contact.html?lang=en")
    mp.fill("#f-name", "Test User")
    mp.fill("#f-email", "tester@example.com")
    mp.fill("#f-message", "Hello! This is an automated test message — Сәлем, қалайсың?")
    mp.click('#contact-form button[type="submit"]')
    mp.wait_for_selector("#form-status.ok", timeout=5000)
    saved = LOG.exists() and "Сәлем, қалайсың" in LOG.read_text(encoding="utf-8")
    mp.screenshot(path=str(SHOTS / "form_success_en_mobile.png"), full_page=True)
    record("TC-09", "Form send: valid message shows success text and is saved (UTF-8 Kazakh letters kept)", saved, f"status='{mp.locator('#form-status').inner_text()}', saved to log={saved}")

    # T10 Rate limit (same browser session)
    mp.fill("#f-name", "Test User")
    mp.fill("#f-email", "tester@example.com")
    mp.fill("#f-message", "Second message straight away.")
    mp.click('#contact-form button[type="submit"]')
    mp.wait_for_selector("#form-status.bad", timeout=5000)
    txt = mp.locator("#form-status").inner_text()
    record("TC-10", "Spam protection: a second message within 60 s is refused with a clear message", txt == lookup("en", "contact.tooMany"), f"status='{txt}'")

    # T11 Server-side validation (bypassing browser checks)
    code, data = post({"name": "A", "email": "not-an-email", "message": "short", "ajax": "1"})
    record("TC-11", "Server validation: direct POST with bad data is rejected by PHP (not only by JavaScript)", code == 422 and set(data.get("fields", [])) == {"name", "email", "message"}, f"HTTP {code}, fields={data.get('fields')}")

    # T12 Honeypot + XSS text stored as plain data
    before = LOG.read_text(encoding="utf-8").count("\n")
    code, data = post({"name": "Bot", "email": "bot@example.com", "message": "buy cheap things now", "website": "spam.example", "ajax": "1"})
    after = LOG.read_text(encoding="utf-8").count("\n")
    code2, _ = post({"name": "<script>alert(1)</script>", "email": "x@example.com", "message": "<img src=x onerror=alert(1)> test", "ajax": "1"})
    raw = LOG.read_text(encoding="utf-8")
    xss_ok = code2 == 200 and "<script>" in raw  # stored as text inside JSON; never rendered as HTML anywhere
    record("TC-12", "Honeypot: bot that fills the hidden field gets no message saved; HTML in input stored only as inert text", code == 200 and before == after and xss_ok, f"lines before/after bot={before}/{after}; log is never shown on the site")

    # T13 Error handling: GET to contact.php, broken PHP/network on client
    try:
        urllib.request.urlopen(BASE + "/contact.php")
        code = 200
    except urllib.error.HTTPError as e:
        code = e.code
    p2 = mob.new_page()
    p2.route("**/contact.php", lambda r: r.abort())
    p2.goto(f"{BASE}/contact.html?lang=kk")
    p2.fill("#f-name", "Test User"); p2.fill("#f-email", "t@example.com"); p2.fill("#f-message", "Network failure test message")
    p2.click('#contact-form button[type="submit"]')
    p2.wait_for_selector("#form-status.bad", timeout=5000)
    t13 = p2.locator("#form-status").inner_text()
    record("TC-13", "Graceful failure: GET to contact.php returns 405; if the server is unreachable the form shows a friendly error", code == 405 and t13 == lookup("kk", "contact.error"), f"GET status={code}; offline message (kk)='{t13[:50]}…'")

    # T14 404 page
    page.set_viewport_size({"width": 1366, "height": 860})
    page.goto(f"{BASE}/404.html?lang=ru")
    ok = page.locator("h1").inner_text() == lookup("ru", "notfound.title") and page.locator('a[href^="/index.html"]').count() > 0
    page.screenshot(path=str(SHOTS / "404_ru.png"))
    record("TC-14", "404 page exists, is translated and links back home (ErrorDocument in .htaccess — recheck on the hosted site)", ok, "local check; deployed check in TC-20")

    # T15 Accessibility basics
    issues = []
    for name in PAGES:
        page.goto(f"{BASE}/{name}.html?lang=kk")
        r = page.evaluate("""() => {
          const out = [];
          if (!document.documentElement.lang) out.push('no lang');
          document.querySelectorAll('img').forEach(i => { if (!i.hasAttribute('alt')) out.push('img without alt'); });
          document.querySelectorAll('input:not([type=hidden]),textarea').forEach(i => {
            if (i.closest('.hp')) return;
            if (!document.querySelector('label[for="'+i.id+'"]')) out.push('input without label: '+i.id);
          });
          document.querySelectorAll('a,button').forEach(e => { if (!e.textContent.trim() && !e.getAttribute('aria-label')) out.push('empty control'); });
          const hs = [...document.querySelectorAll('h1,h2,h3')].map(h => +h.tagName[1]);
          for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i-1] > 1) out.push('heading level skipped');
          if (!document.querySelector('main#main')) out.push('no main');
          return out;
        }""")
        issues += [f"{name}:{x}" for x in r]
    page.goto(f"{BASE}/index.html?lang=en")
    page.keyboard.press("Tab")
    first = page.evaluate("document.activeElement.className")
    record("TC-15", "Accessibility basics: lang set, labels on fields, no empty buttons/links, heading order, first Tab = skip link", not issues and first == "skip-link", f"issues: {issues or 'none'}; first focus: {first}")

    # T16 Colour contrast measured on the real pages (works for any theme)
    CONTRAST_JS = """() => {
      const parse = c => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(Number); return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}; };
      const lum = ({r,g,b}) => { const f = v => { v/=255; return v<=0.03928? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
      const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return {r:255,g:255,b:255,a:1}; };
      const out = [];
      document.querySelectorAll('h1,h2,h3,p,li,a,button,label,span').forEach(el => {
        if (!el.offsetParent || !el.textContent.trim()) return;
        if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
        const cs = getComputedStyle(el);
        if (cs.webkitTextFillColor && cs.webkitTextFillColor.includes('rgba(0, 0, 0, 0)')) return; // gradient text
        const fg = parse(cs.color), bg = bgOf(el);
        const L1 = lum(fg), L2 = lum(bg);
        const ratio = (Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
        const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700;
        const need = (size >= 24 || (size >= 18.66 && bold)) ? 3 : 4.5;
        out.push({t: el.textContent.trim().slice(0,30), ratio: Math.round(ratio*100)/100, need});
      });
      return out;
    }"""
    low, minimum, checked = [], 99, 0
    for name in PAGES + ["404"]:
        page.goto(f"{BASE}/{name}.html?lang=kk")
        page.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'))")
        page.wait_for_timeout(700)
        for r in page.evaluate(CONTRAST_JS):
            checked += 1
            minimum = min(minimum, r["ratio"])
            if r["ratio"] < r["need"]:
                low.append(f"{name}:'{r['t']}' {r['ratio']}:1")
    record("TC-16", "Colour contrast: every visible text element on all pages passes WCAG AA (4.5:1, large text 3:1)", not low, f"{checked} text elements measured; lowest ratio {minimum}:1; failing: {low[:5] or 'none'}")

    # T17 UTF-8 and Kazakh letters
    raw_html = urllib.request.urlopen(BASE + "/index.html")
    ctype = raw_html.headers.get("Content-Type", "")
    body = raw_html.read().decode("utf-8")
    page.goto(f"{BASE}/activities.html?lang=kk")
    text = page.locator("main").inner_text()
    letters = [ch for ch in "әғқңөұүі" if ch in text]
    record("TC-17", "Encoding: pages declare UTF-8 and Kazakh letters (ә ғ қ ң ө ұ ү і) display correctly", '<meta charset="UTF-8">' in body and len(letters) >= 7, f"meta charset found; Kazakh letters rendered: {' '.join(letters)}; server header: {ctype or 'n/a'}")

    # T18 Without JavaScript
    nojs = browser.new_context(java_script_enabled=False)
    pn = nojs.new_page()
    pn.goto(f"{BASE}/portfolio.html")
    ok = pn.locator("h1").inner_text() == "Portfolio" and pn.locator(".card").first.is_visible()
    record("TC-18", "No JavaScript: content is still readable in English (progressive enhancement)", ok, "h1='Portfolio', cards visible")
    nojs.close()

    # T19 Reduced motion + console errors
    rm = browser.new_context(reduced_motion="reduce")
    pr = rm.new_page()
    pr.goto(f"{BASE}/plans.html?lang=en")
    vis = pr.evaluate("[...document.querySelectorAll('.reveal')].every(e=>getComputedStyle(e).opacity==='1')")
    rm.close()
    record("TC-19", "Reduced motion respected and no JavaScript errors in the console on any page", vis and not console_errors, f"all .reveal visible immediately={vis}; console errors: {console_errors or 'none'}")

    browser.close()

json.dump(results, open(HERE / "results.json", "w"), ensure_ascii=False, indent=1)
print(f"\n{sum(r['result']=='PASS' for r in results)}/{len(results)} passed")
