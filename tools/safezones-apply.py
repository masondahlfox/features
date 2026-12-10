#!/usr/bin/env python3
"""Re-cut key-lr.jpg (red) and key-portrait.jpg (green) from assets/titles/<id>/src-4096.jpg
using a settings block copied from /multihero/safezones/.  Usage: python3 tools/safezones-apply.py settings.json"""
import json, sys, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = ["memory-of-a-killer", "big-ten-championship", "jesse-watters", "fox-news-at-night"]
cfg = json.load(open(sys.argv[1]))
for tid in TITLES:
    src = Image.open(f"{ROOT}/assets/titles/{tid}/src-4096.jpg").convert("RGB")
    W, H = src.size
    for key, name in (("red", "key-lr.jpg"), ("green", "key-portrait.jpg")):
        m = cfg.get("titles", {}).get(tid, {}).get(key) or cfg[key]
        box = (m["left"], m["top"], W - m["right"], H - m["bottom"])
        w, h = box[2] - box[0], box[3] - box[1]
        size = (int(1080 * w / h), 1080) if key == "red" else (1170, round(1170 * h / w))
        src.resize(size, Image.LANCZOS, box=box).save(f"{ROOT}/assets/titles/{tid}/{name}", quality=88, optimize=True, progressive=True)
        print(tid, name, size)
