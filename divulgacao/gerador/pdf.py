import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
html, out, prev = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
prev.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); pg = b.new_page(viewport={'width':1280,'height':720})
    pg.goto(html.as_uri()); pg.wait_for_load_state('networkidle')
    pg.pdf(path=out, width='1280px', height='720px', print_background=True, prefer_css_page_size=True)
    for i, s in enumerate(pg.locator('section.pg').all()): s.screenshot(path=str(prev / f'p{i+1:02d}.png'))
    b.close()
