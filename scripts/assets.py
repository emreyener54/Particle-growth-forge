"""Pictures for the site, made from the two apps' own artwork.

    python scripts/assets.py [--earthsafe ../react_native_restate] [--slicer ../StarSlicer]

Run it again after either app's store pictures change; the site has no other copy of them.
"""
import argparse
import os
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "public", "img")
ap = argparse.ArgumentParser()
ap.add_argument("--earthsafe", default=os.path.join(HERE, "..", "..", "react_native_restate"))
ap.add_argument("--slicer", default=os.path.join(HERE, "..", "..", "StarSlicer"))
a = ap.parse_args()
E, S = a.earthsafe, a.slicer


def save(im: Image.Image, name: str, q: int = 80) -> None:
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, quality=q, method=6)


def shot(job) -> None:
    src, name = job
    im = Image.open(src).convert("RGB")
    # 300 and 600 for the row, 1000 for the enlarged picture.
    for w in (300, 600, 1000):
        save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), f"{name}-{w}.webp", 80)


jobs = []
for lang in ("en", "tr"):
    jobs += [(f"{E}/docs/app-store/screens/out/{lang}/{n:02d}-{n}.png", f"earthsafe/{lang}/{n}") for n in range(1, 11)]
    jobs += [(f"{S}/docs/appstore/v4/{lang}/1206x2622/{n:02d}.jpg", f"starslicer/{lang}/{n}") for n in range(1, 9)]
with ThreadPoolExecutor(4) as pool:
    list(pool.map(shot, jobs))

# The four layers of EarthSafe's home screen: one crop for all, sky and land moved back over the others.
for n in ("earth", "land", "water", "sky"):
    im = Image.open(f"{E}/docs/app-store/assets/.cache/layers/{n}.png").convert("RGBA")
    dx = 103 if n in ("sky", "land") else 0
    im = im.crop((131 + dx, 300, 1567 + dx, 1350))
    save(im.resize((900, round(1050 * 900 / 1436)), Image.LANCZOS), f"layer-{n}.webp", 84)

ship = Image.open(f"{S}/docs/appstore/v4/src/ship-hero.png").convert("RGBA")
save(ship.resize((1100, round(ship.height * 1100 / ship.width)), Image.LANCZOS), "ship.webp", 84)
save(Image.open(f"{E}/assets/images/icon-quakesafe.png").convert("RGB").resize((192, 192), Image.LANCZOS), "icon-earthsafe.webp", 90)
save(Image.open(f"{S}/mobile/assets/icon.png").convert("RGB").resize((192, 192), Image.LANCZOS), "icon-starslicer.webp", 90)
print(sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs) // 1024, "KB")
