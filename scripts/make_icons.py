"""Generate square app icons + social image from the transparent logo."""
from PIL import Image, ImageDraw

logo = Image.open("public/jfs-logo.png").convert("RGBA")

GREEN_TOP = (46, 139, 69)
GREEN_BOT = (20, 83, 45)


def gradient_bg(size):
    bg = Image.new("RGB", (size, size))
    px = bg.load()
    for y in range(size):
        t = y / (size - 1)
        r = int(GREEN_TOP[0] * (1 - t) + GREEN_BOT[0] * t)
        g = int(GREEN_TOP[1] * (1 - t) + GREEN_BOT[1] * t)
        b = int(GREEN_TOP[2] * (1 - t) + GREEN_BOT[2] * t)
        for x in range(size):
            px[x, y] = (r, g, b)
    return bg.convert("RGBA")


def make_icon(size, pad_ratio=0.10, rounded=True):
    canvas = gradient_bg(size)
    # fit logo within padded square
    inner = int(size * (1 - 2 * pad_ratio))
    lw, lh = logo.size
    scale = min(inner / lw, inner / lh)
    nw, nh = int(lw * scale), int(lh * scale)
    resized = logo.resize((nw, nh), Image.LANCZOS)
    canvas.alpha_composite(resized, ((size - nw) // 2, (size - nh) // 2))
    if rounded:
        mask = Image.new("L", (size, size), 0)
        d = ImageDraw.Draw(mask)
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=255)
        canvas.putalpha(mask)
    return canvas


make_icon(180).save("public/apple-touch-icon.png")
make_icon(512).save("public/icon-512.png")
make_icon(192).save("public/icon-192.png")

# Social / OG image: wide 1200x630, logo centered on green gradient.
og = gradient_bg(1200)
og = og.resize((1200, 630))
lw, lh = logo.size
scale = min((1200 * 0.6) / lw, (630 * 0.72) / lh)
nw, nh = int(lw * scale), int(lh * scale)
res = logo.resize((nw, nh), Image.LANCZOS)
og.alpha_composite(res, ((1200 - nw) // 2, (630 - nh) // 2))
og.convert("RGB").save("public/og-image.jpg", quality=88)

print("icons generated")
