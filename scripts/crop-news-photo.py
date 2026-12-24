"""Κόβει μια φωτογραφία από στιγμιότυπο οθόνης όπου εμφανίζεται πάνω αριστερά.
Χρήση: python3 scripts/crop-news-photo.py ΣΤΙΓΜΙΟΤΥΠΟ ΕΞΟΔΟΣ.jpg ΠΛΑΤΟΣ_ΟΘΟΝΗΣ ΠΛΑΤΟΣ_ΕΙΚΟΝΑΣ ΥΨΟΣ_ΕΙΚΟΝΑΣ"""
import os
import sys
from PIL import Image

src, out = sys.argv[1:3]
view, w, h = map(float, sys.argv[3:6])
im = Image.open(src).convert('RGB')
k = im.width / view
os.makedirs(os.path.dirname(out), exist_ok=True)
im.crop((0, 0, int(w * k) - 1, int(h * k) - 1)).save(out, quality=86, progressive=True)
