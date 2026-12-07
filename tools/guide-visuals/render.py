import sys, os, io
sys.path.insert(0, os.path.dirname(__file__))
from playwright.sync_api import sync_playwright
from PIL import Image
from base import page
from figs import FIGS
OUT = sys.argv[1]
only = sys.argv[2] if len(sys.argv) > 2 else None
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 675})
    for slug, figs in FIGS.items():
        if only and only not in slug: continue
        for fid, fn in figs:
            for lang in ("en", "pl"):
                pg.set_content(page(fn(lang)))
                pg.evaluate("document.fonts.ready")
                png = pg.screenshot(type="png")
                im = Image.open(io.BytesIO(png)).convert("RGB")
                im.save(f"{OUT}/{slug}--{fid}--{lang}.webp", "WEBP", quality=84, method=6)
    b.close()
print("done")
