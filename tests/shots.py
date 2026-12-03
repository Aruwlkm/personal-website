from playwright.sync_api import sync_playwright
import pathlib
OUT = pathlib.Path(__file__).parent / "screenshots"; OUT.mkdir(exist_ok=True)
B = "http://127.0.0.1:8080"
def reveal(p):
    p.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0);}""")
    p.wait_for_timeout(800)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    d = b.new_context(viewport={"width":1366,"height":860}).new_page()
    m = b.new_context(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True, device_scale_factor=2).new_page()
    for lang in ["kk","ru","en"]:
        d.goto(f"{B}/index.html?lang={lang}"); reveal(d); d.screenshot(path=str(OUT/f"desk_home_{lang}.png"))
    for name in ["education","portfolio","activities","plans","contact"]:
        d.goto(f"{B}/{name}.html?lang=en"); reveal(d); d.screenshot(path=str(OUT/f"desk_{name}_en.png"), full_page=True)
    for name in ["index","portfolio","contact"]:
        m.goto(f"{B}/{name}.html?lang=kk"); reveal(m); m.screenshot(path=str(OUT/f"mob_{name}_kk.png"))
    m.goto(f"{B}/index.html?lang=ru"); reveal(m); m.click(".menu-toggle"); m.wait_for_timeout(300); m.screenshot(path=str(OUT/"mob_menu_ru.png"))
    m.goto(f"{B}/contact.html?lang=kk"); reveal(m); m.locator("#contact-form").scroll_into_view_if_needed(); m.click("#contact-form button[type=submit]"); m.wait_for_timeout(300)
    m.locator("#form-title").scroll_into_view_if_needed(); m.screenshot(path=str(OUT/"mob_form_errors_kk.png"))
    b.close()
print("ok")
