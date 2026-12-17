"""Draws the footer's mountain range: a height field lit from the left and cut to pure ink.

    python3 -I scripts/footer-ridge.py OUT_DIR

Writes footer-ridge-wide.webp and footer-ridge-narrow.webp: ink on transparent, used as CSS masks so
the drawing always takes the footer's own ink colour. The named summits sit exactly where the labels
in components/footer.tsx stand, so move them together with --x and --h in app/globals.css. The rest of
the range carries the drawing out to both edges of the page. The fade at the foot is done in CSS.
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, label, map_coordinates

OUT = sys.argv[1]
S = 3  # drawn at three times the CSS size
INK = 0.20  # more is darker


def noise(y, x, rng, n=512):
    g = rng.standard_normal((n, n))
    return map_coordinates(g, [y % n, x % n], order=1 if y.size > 4e6 else 3, mode="grid-wrap")


def mountain(x, z, px, ph, half, lean, rng):
    """One mountain. lean: where its front ridge comes down, in radians left or right of the viewer."""
    dx, dz = x - px, z * 1.9
    r = np.hypot(dx, dz)
    near = np.clip(r / 22, 0, 1)
    wob = noise(z / 20 + 40, x / 20 + 40, rng) * 0.30 + noise(z / 8, x / 8, rng) * 0.12
    ang = np.arctan2(dz, dx) + np.pi / 2 - lean + wob * near          # 0 is the ridge that faces the viewer
    rib = np.abs(np.sin(ang * 2.5))                                    # five ridges with gullies between
    sub = np.abs(np.sin(ang * 6.5 + 0.6))
    gully = 0.34 * rib + 0.13 * sub * np.clip(r / 45, 0, 1)
    return ph * (1 - (r * (1 + gully * near) / half) ** 0.80), ang, r


def draw(name, w, h, peaks, seed, back, depth=150, ends=0):
    rng = np.random.default_rng(seed)
    W, D, H = w * S, depth * S, h * S
    zz, xx = np.mgrid[0:D, 0:W]
    x, z = xx / S, zz / S - depth * 0.6
    hgt, streak = np.full(x.shape, -60.0), np.zeros(x.shape)
    # shoulders: lower summits beside each one, so no mountain is a plain triangle
    crowd = list(peaks)
    for px, ph, half, lean in peaks:
        for side in (-1, 1):
            if rng.random() < 0.25:
                continue
            off = half * rng.uniform(0.22, 0.5) * side
            crowd.append((px + off, ph * rng.uniform(0.42, 0.74), half * rng.uniform(0.42, 0.6), lean + rng.uniform(-0.3, 0.3)))
    for px, ph, half, lean in crowd:
        m, ang, r = mountain(x, z, px, ph, half, lean, rng)
        win = m > hgt
        hgt = np.where(win, m, hgt)
        fall = noise(ang * 9 + 200, np.log(r + 6) * 2.2 + 50, rng)    # runs down the slope, like snow in gullies
        streak = np.where(win, fall, streak)
    calm = np.clip(np.min([np.hypot(x - p[0], z) for p in peaks], 0) / 14, 0.05, 1)
    for cell, amp in ((17, 2.6), (8, 1.3), (3.6, 0.55)):
        hgt += noise(z / cell + 7, x / cell + 3, rng) * amp * calm
    hgt = gaussian_filter(hgt, 0.6 * S / 3)
    gz, gx = np.gradient(hgt, 1 / S)
    lam = (gx * 0.80 + gz * 0.30 + 0.42) / np.sqrt(gx ** 2 + gz ** 2 + 1)  # light from the left
    rock = lam + streak * 0.10 * np.clip(calm * 1.5, 0, 1) < INK

    # From the front and a little above: nearer slopes hide farther ones.
    seen = np.maximum.accumulate(hgt + (zz / S) * 0.10 - depth * 0.06, 0)
    rows = (H - 1 - np.arange(H)) / S
    img, dep = np.zeros((H, W), bool), np.full((H, W), D)
    for c in range(W):
        k = np.searchsorted(seen[:, c], rows)
        on = k < D
        img[on, c], dep[:, c] = rock[k[on], c], k
    # clear specks: ink smaller than a pen would make, and the same for holes
    for v in (True, False):
        lab, n = label(img == v)
        small = np.bincount(lab.ravel()) < (9 if v else 7) * S * S
        small[0] = False
        img[small[lab]] = not v
    sky = np.where((dep < D).any(0), H - 1 - np.argmax(dep < D, 0), 0)
    img &= dep < D
    # where one slope passes behind another, and the skyline, a hairline
    edge = np.zeros_like(img)
    jump = (dep[:-1] - dep[1:]) > 9 * S
    edge[1:] |= jump
    line = edge.copy()
    line[1:] |= edge[:-1]
    top = H - 1 - sky
    yy = np.arange(H)[:, None]
    lo, hi = np.minimum(top, np.roll(top, 1)), np.maximum(top, np.roll(top, 1))
    line |= (yy >= lo) & (yy <= hi + int(1.05 * S))
    a = gaussian_filter((img | line).astype(float), 0.5)

    # a second, farther range: only its skyline, in a lighter line
    bx = np.arange(W) / S
    by = np.full(W, -20.0)
    for px, ph, half in back:
        by = np.maximum(by, ph * (1 - (np.abs(bx - px) / half) ** 0.9))
    for cell, amp in ((24, 3.0), (9, 1.8), (4, 0.8)):
        by += np.interp(bx / cell, np.arange(1200), rng.standard_normal(1200)) * amp
    t2 = np.clip(H - 1 - (gaussian_filter(by, 1.2) * S), 0, H - 1).astype(int)
    l2, h2 = np.minimum(t2, np.roll(t2, 1)), np.maximum(t2, np.roll(t2, 1))
    far = ((yy >= l2) & (yy <= h2 + int(0.8 * S)) & (yy < top - 2 * S)).astype(float)
    a = np.maximum(a, gaussian_filter(far, 0.5) * 0.42)

    if ends:
        a *= np.clip(bx / ends, 0, 1) * np.clip((w - bx) / ends, 0, 1)
    rgba = np.zeros((H, W, 4), np.uint8)
    rgba[..., 3] = (np.clip(a, 0, 1) * 255).astype(np.uint8)
    im = Image.fromarray(rgba).resize((w * 2, h * 2), Image.LANCZOS)
    im.save(f"{OUT}/{name}.webp", quality=50, alpha_quality=55, method=6)
    print(name, [(p[0], round(float(sky[int(p[0] * S)]) / S, 1)) for p in peaks[:4]])
    return im


# (x, height, half width, lean). The four named summits are evenly spaced so the labels keep a rhythm,
# but no two mountains share a height, a width or a shape.
C = 1280
wide = [(C - 396, 100, 205, -0.25), (C - 132, 64, 118, 0.25), (C + 132, 86, 150, -0.05), (C + 396, 58, 118, 0.3),
        (C - 262, 47, 70, 0.1), (C - 58, 40, 60, -0.2), (C + 14, 33, 78, 0.1), (C + 232, 58, 84, 0.2), (C + 318, 34, 60, -0.1),
        (C - 592, 50, 90, 0.2), (C - 700, 78, 150, -0.1), (C - 905, 42, 120, 0.1), (C - 1090, 88, 190, -0.2),
        (C + 520, 70, 105, -0.2), (C + 640, 41, 90, 0.1), (C + 815, 94, 185, 0.15), (C + 1010, 48, 110, -0.1), (C + 1180, 66, 130, 0.2)]
wide_back = [(C + d, hh, r) for d, hh, r in ((-1200, 50, 160), (-960, 74, 210), (-560, 70, 150), (-210, 80, 190), (30, 58, 120), (290, 76, 170),
                                            (600, 66, 190), (960, 72, 160), (1130, 60, 150))]
narrow = [(46, 80, 92, -0.25), (128, 52, 58, 0.25), (210, 69, 72, -0.05), (292, 42, 62, 0.3),
          (88, 37, 36, 0.1), (172, 33, 34, -0.2), (254, 47, 42, 0.2), (350, 58, 70, -0.2), (-18, 44, 60, 0.1)]
narrow_back = [(0, 58, 70), (104, 64, 74), (170, 48, 50), (262, 60, 70), (330, 50, 60), (390, 62, 70)]

if __name__ == "__main__":
    a = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    draw("footer-ridge-wide", 2560, 118, wide, a, wide_back, ends=160)
    draw("footer-ridge-narrow", 390, 96, narrow, a, narrow_back, depth=110)
