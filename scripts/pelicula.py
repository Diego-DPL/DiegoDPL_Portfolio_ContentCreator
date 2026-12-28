#!/usr/bin/env python3
"""Genera las texturas de la identidad 2027: el grano y el velo (la luz que quema el final de un rollo)."""
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(2027)
# Grano: monocromo, con grumo de 16 mm, en alfa para poder ir encima de cualquier color
g = rng.normal(0, 1, (240, 240)); w = np.pad(g, 2, mode='wrap')
g = sum(w[2 + i:242 + i, 2 + j:242 + j] * k for (i, j, k) in [(0, 0, 1), (0, 1, .4), (1, 0, .4)]); g /= g.std()
a = np.clip(np.abs(g) * 10, 0, 34).astype('uint8'); c = np.where(g > 0, 255, 0).astype('uint8')
Image.fromarray(np.dstack([c, a]), 'LA').save('public/media/grano.png', optimize=True)
# Velo: ruido lento -> rampa de película quemada
H, W = 700, 1600
def ruido(n):
    r = Image.fromarray((rng.random((n, int(n * W / H) + 2)) * 255).astype('uint8')); return np.asarray(r.resize((W, H), Image.BICUBIC)).astype(float) / 255
f = ruido(2) * .8 + ruido(4) * .2
y, x = np.mgrid[0:H, 0:W]; y = y / H; x = x / W
rampa = [(0, (125, 36, 17)), (.3, (200, 56, 26)), (.55, (236, 122, 46)), (.78, (246, 178, 95)), (1, (255, 240, 214))]
q = np.clip(y ** 1.25 * 1.1 + (f - .5) * .55 * np.sin(y * np.pi) + (x - .55) * .45 * y, 0, 1)
im = np.dstack([np.interp(q, [p for p, _ in rampa], [c[k] for _, c in rampa]) for k in range(3)])
Image.fromarray(np.clip(im, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(9)).save('src/assets/fotos/velo.webp', quality=82)
