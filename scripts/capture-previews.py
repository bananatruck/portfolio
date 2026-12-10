#!/usr/bin/env python3
"""Capture preview images for the projects section.

Each live demo is opened in headless Chrome at 1280x800, left to settle
(network idle plus 1.5s), and the visible viewport is saved to
public/project-previews/<slug>.webp at quality 80. Projects whose README
already has a good screenshot are converted from that image instead.

Usage:
    python3 scripts/capture-previews.py            # every target
    python3 scripts/capture-previews.py luyten cyno  # only these slugs

Needs the Python `playwright` package, Pillow and Chrome at
/usr/bin/google-chrome (override with CHROME_PATH).
"""

import io
import os
import sys
import urllib.request

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "project-previews")
CHROME = os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")

VIEWPORT = {"width": 1280, "height": 800}
MAX_BYTES = 150 * 1024
QUALITY = 80

# slug -> live page to screenshot, optionally scrolled to an element
PAGES = {
    "gates": ("https://www.bananatruck.site/research", "#gates"),
    "luyten": "https://3nvyx.github.io/luyten/",
    "cyno": "https://bananatruck.github.io/Cyno/",
    "csulb-tracker": "https://bananatruck.github.io/CSULB-tracker/",
    "agent-passport": "https://bananatruck.github.io/agent-passport/",
    "pii-router": "https://bananatruck.github.io/pii-router/",
    "show-me-where": "https://bananatruck.github.io/show-me-where/",
    "bin-it-right": "https://bananatruck.github.io/bin-it-right/",
}

# slug -> screenshot published in the project's README
IMAGES = {
    "nervtop": "https://raw.githubusercontent.com/bananatruck/nervtop/main/docs/screenshots/overview.png",
}


def save_webp(img: Image.Image, slug: str) -> str:
    """Save as WebP, shrinking the image until it is under MAX_BYTES."""
    img = img.convert("RGB")
    if img.width > VIEWPORT["width"]:
        ratio = VIEWPORT["width"] / img.width
        img = img.resize((VIEWPORT["width"], round(img.height * ratio)), Image.LANCZOS)
    path = os.path.join(OUT_DIR, f"{slug}.webp")
    while True:
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=QUALITY, method=6)
        if buf.tell() <= MAX_BYTES or img.width <= 640:
            break
        img = img.resize((int(img.width * 0.85), int(img.height * 0.85)), Image.LANCZOS)
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    return f"{path} {img.width}x{img.height} {buf.tell() // 1024} KB"


def capture_pages(slugs):
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, args=["--hide-scrollbars"])
        context = browser.new_context(viewport=VIEWPORT, device_scale_factor=1, color_scheme="light")
        # This site's own pages: light theme, and skip the intro animation.
        context.add_init_script(
            "if (location.hostname.endsWith('bananatruck.site')) {"
            " localStorage.setItem('theme-dark-default', 'light');"
            " sessionStorage.setItem('loadingDone', '1'); }"
        )
        for slug in slugs:
            target = PAGES[slug]
            url, anchor = target if isinstance(target, tuple) else (target, None)
            page = context.new_page()
            try:
                page.goto(url, wait_until="networkidle", timeout=45000)
                if anchor:
                    # Hide the fixed site header and park the anchor near the top.
                    page.add_style_tag(content="header { display: none !important; }")
                    page.evaluate(
                        "(sel) => { const el = document.querySelector(sel);"
                        " window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 48); }",
                        anchor,
                    )
                page.wait_for_timeout(1500)
                png = page.screenshot(type="png")
                print(save_webp(Image.open(io.BytesIO(png)), slug))
            except Exception as exc:  # keep going; report the failure
                print(f"FAILED {slug}: {exc}", file=sys.stderr)
            finally:
                page.close()
        browser.close()


def convert_images(slugs):
    for slug in slugs:
        with urllib.request.urlopen(IMAGES[slug], timeout=30) as resp:
            img = Image.open(io.BytesIO(resp.read()))
        print(save_webp(img, slug))


def main():
    wanted = set(sys.argv[1:]) or set(PAGES) | set(IMAGES)
    unknown = wanted - set(PAGES) - set(IMAGES)
    if unknown:
        sys.exit(f"unknown slug(s): {', '.join(sorted(unknown))}")
    os.makedirs(OUT_DIR, exist_ok=True)
    capture_pages([s for s in PAGES if s in wanted])
    convert_images([s for s in IMAGES if s in wanted])


if __name__ == "__main__":
    main()
