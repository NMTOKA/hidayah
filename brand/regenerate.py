#!/usr/bin/env python3
"""Regenerate the served brand assets from badge-master.png.

badge-master.png is the business's badge with the "Aged Care &
Disability Support" line removed (19 Dec 2026) -- the organisation is
NDIS only, and the line contradicted every other surface. The removal
was done by painting the cream ground back over the two lines of type;
the wordmark, the emblem, the ring and the motto are untouched.

If the business supplies amended artwork, replace badge-master.png and
run this. Do not scale one served asset from another: the emblem is a
different crop, not a smaller badge.

    python3 -I brand/regenerate.py
"""
from PIL import Image, ImageDraw
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "brand" / "badge-master.png"
OUT = ROOT / "public" / "brand"
SS = 4  # supersample factor for the alpha circles

im = Image.open(SRC).convert("RGB")

# 1. The full badge, masked to its own circle. Without this the square
#    cream corners show as a block on any coloured ground.
S, R = 1024, 488
mask = Image.new("L", (S * SS, S * SS), 0)
ImageDraw.Draw(mask).ellipse(
    [(512 - R) * SS, (512 - R) * SS, (512 + R) * SS, (512 + R) * SS], fill=255
)
badge = im.copy().convert("RGBA")
badge.putalpha(mask.resize((S, S), Image.LANCZOS))
badge.resize((640, 640), Image.LANCZOS).save(OUT / "logo.png", optimize=True)

# 2. The emblem alone -- two figures around a home -- cropped above the
#    wordmark and padded to a square on the badge's own cream. This is
#    what the header, the footer and the favicon use: the badge's type
#    is illegible below about 120px.
crop = im.crop((221, 196, 801, 616))
canvas = Image.new("RGB", (620, 620), (243, 234, 217))
canvas.paste(crop, ((620 - 580) // 2, (620 - 420) // 2))
canvas = canvas.convert("RGBA")
m = Image.new("L", (620 * SS, 620 * SS), 0)
ImageDraw.Draw(m).ellipse([0, 0, 620 * SS, 620 * SS], fill=255)
canvas.putalpha(m.resize((620, 620), Image.LANCZOS))
canvas.resize((512, 512), Image.LANCZOS).save(OUT / "icon.png", optimize=True)
canvas.resize((180, 180), Image.LANCZOS).save(OUT / "apple-icon.png", optimize=True)

print(f"wrote logo.png, icon.png, apple-icon.png to {OUT}")
