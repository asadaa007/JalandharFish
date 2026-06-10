"""Remove the light textured-wall background from the Jalandhar Fish logo photo.

Strategy: region-growing flood fill seeded from every border pixel. A pixel is
added to the "background" region if it is colour-similar to an already-visited
neighbour (so the soft vignette / lighting gradient on the wall is followed),
but growth stops at the sharp edges of the fish + green badge artwork.
"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

SRC = "public/JFS.png"
OUT = "public/jfs-logo.png"

# How different a neighbouring pixel may be and still count as "wall".
NEIGHBOUR_TOL = 26
# Hard ceiling: never treat clearly dark/coloured artwork as wall.
# (wall is light grey, > ~150 in every channel)
MIN_WALL_LUMA = 150

img = Image.open(SRC).convert("RGB")
arr = np.asarray(img).astype(np.int16)
h, w, _ = arr.shape
print(f"size: {w}x{h}")

visited = np.zeros((h, w), dtype=bool)
is_bg = np.zeros((h, w), dtype=bool)
q = deque()


def seed(y, x):
    if not visited[y, x]:
        visited[y, x] = True
        is_bg[y, x] = True
        q.append((y, x))


# Seed from the whole image border.
for x in range(w):
    seed(0, x)
    seed(h - 1, x)
for y in range(h):
    seed(y, 0)
    seed(y, w - 1)

neighbours = ((1, 0), (-1, 0), (0, 1), (0, -1))
while q:
    y, x = q.popleft()
    cy = arr[y, x]
    for dy, dx in neighbours:
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
            visited[ny, nx] = True
            cn = arr[ny, nx]
            # must be light (wall) AND similar to the pixel we came from
            if cn.min() >= MIN_WALL_LUMA and int(np.abs(cn - cy).max()) <= NEIGHBOUR_TOL:
                is_bg[ny, nx] = True
                q.append((ny, nx))

alpha = np.where(is_bg, 0, 255).astype(np.uint8)
print(f"removed {is_bg.mean()*100:.1f}% as background")

# Drop tiny isolated speckles (leftover wall-texture dots) via connected
# components: any opaque blob smaller than MIN_BLOB px is treated as noise.
MIN_BLOB = 600
fg = ~is_bg
labels = np.zeros((h, w), dtype=np.int32)
cur = 0
for sy in range(h):
    for sx in range(w):
        if fg[sy, sx] and labels[sy, sx] == 0:
            cur += 1
            stack = [(sy, sx)]
            labels[sy, sx] = cur
            comp = []
            while stack:
                yy, xx = stack.pop()
                comp.append((yy, xx))
                for dy, dx in neighbours:
                    ny, nx = yy + dy, xx + dx
                    if 0 <= ny < h and 0 <= nx < w and fg[ny, nx] and labels[ny, nx] == 0:
                        labels[ny, nx] = cur
                        stack.append((ny, nx))
            if len(comp) < MIN_BLOB:
                for yy, xx in comp:
                    alpha[yy, xx] = 0

# Smooth the alpha edge slightly to avoid jaggies / halo.
alpha_img = Image.fromarray(alpha, mode="L").filter(ImageFilter.MedianFilter(3))
alpha_img = alpha_img.filter(ImageFilter.GaussianBlur(0.6))

rgba = img.convert("RGBA")
rgba.putalpha(alpha_img)

# Auto-crop to the artwork bounding box (with small padding).
bbox = rgba.getbbox()
if bbox:
    pad = 8
    l, t, r, b = bbox
    l = max(0, l - pad)
    t = max(0, t - pad)
    r = min(w, r + pad)
    b = min(h, b + pad)
    rgba = rgba.crop((l, t, r, b))
    print(f"cropped to: {rgba.size}")

rgba.save(OUT)
print(f"saved -> {OUT}")
