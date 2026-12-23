#!/usr/bin/env python3
"""Re-cut key-lr.jpg (red) and key-portrait.jpg (green) for every Safezones title from its master,
using a settings block copied from /multihero/safezones/.  Usage: python3 tools/safezones-apply.py settings.json
Settings: {"4096x2160": {red, green}, "6000x4000": {red, green}, "titles": {<id>: {red?, green?}}}
(older blocks with red/green at the top level are read as the 4096x2160 group)."""
import json, sys, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = {  # id -> (size group, master file)
    "memory-of-a-killer": ("4096x2160", "src-4096.jpg"),
    "big-ten-championship": ("4096x2160", "src-4096.jpg"),
    "ucla-indiana-3x2": ("6000x4000", "src-6000x4000.jpg"),
    "will-cain": ("6000x4000", "src-6000x4000.jpg"),
    "hannity": ("6000x4000", "src-6000x4000.jpg"),
    "baywatch-3x2": ("6000x4000", "src-6000x4000.jpg"),
    "daytona-500": ("6000x4000", "src-6000x4000.jpg"),
    "jesse-watters": ("4096x2160", "src-4096.jpg"),
    "fox-news-at-night": ("4096x2160", "src-4096.jpg"),
}
cfg = json.load(open(sys.argv[1]))
if "red" in cfg or "green" in cfg:
    cfg = {"4096x2160": cfg, "titles": cfg.get("titles", {})}
for tid, (group, fname) in TITLES.items():
    if group not in cfg and tid not in cfg.get("titles", {}):
        continue
    src = Image.open(f"{ROOT}/assets/titles/{tid}/{fname}").convert("RGB")
    W, H = src.size
    for key, name in (("red", "key-lr.jpg"), ("green", "key-portrait.jpg")):
        m = cfg.get("titles", {}).get(tid, {}).get(key) or cfg.get(group, {}).get(key)
        if not m:
            continue
        box = (m["left"], m["top"], W - m["right"], H - m["bottom"])
        w, h = box[2] - box[0], box[3] - box[1]
        size = (int(1080 * w / h), 1080) if key == "red" else (1170, round(1170 * h / w))
        src.resize(size, Image.LANCZOS, box=box).save(f"{ROOT}/assets/titles/{tid}/{name}", quality=88, optimize=True, progressive=True)
        print(tid, name, size)
