"""Sinh hình minh họa 214 bộ thủ vào public/images/radicals.

Chạy từ thư mục gốc dự án:  python scripts/radical-art/gen.py public/data/radicals.json public/images/radicals
Sửa một hình: tìm số bộ thủ trong art1.py (1-50), art2.py (51-110), art3.py (111-165), art4.py (166-214), rồi chạy lại.
Chữ và tên Hán Việt lấy từ radicals.json để luôn khớp dữ liệu app.
"""
import importlib, os, re, sys

sys.path.insert(0, os.path.dirname(__file__))
from lib import frame

data_dir, out = sys.argv[1], sys.argv[2]  # data_dir: đường dẫn radicals.json
preview = sys.argv[3] if len(sys.argv) > 3 else None

import json

info = {r["id"]: (r["radical"], r["sinoVietnamese"], r["meaning"]) for r in json.load(open(data_dir, encoding="utf-8"))}

art = {}
for mod in ("art1", "art2", "art3", "art4"):
    try:
        art.update(importlib.import_module(mod).A)
    except ModuleNotFoundError:
        pass

os.makedirs(out, exist_ok=True)
for rid, a in sorted(art.items()):
    glyph, name, meaning = info[rid]
    with open(os.path.join(out, f"{rid:03d}.svg"), "w", encoding="utf-8") as f:
        f.write(frame(glyph, a, f"Minh họa bộ thủ {glyph} - {name}"))

if preview:
    os.makedirs(preview, exist_ok=True)
    cells = "".join(
        f'<div><img src="{out_rel}/{rid:03d}.svg" style="width:100%"><div style="font-size:12px">#{rid} {info[rid][1]}: {info[rid][2]}</div></div>'
        for rid in sorted(art) for out_rel in ["n"]
    )
    html = f'<!doctype html><meta charset=utf-8><body style="font-family:Segoe UI;background:#f0f2f5;margin:10px"><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">{cells}</div>'
    open(os.path.join(preview, "index.html"), "w", encoding="utf-8").write(html)

missing = sorted(set(info) - set(art))
print(f"wrote {len(art)} svgs; missing {len(missing)}: {missing[:12]}{'...' if len(missing) > 12 else ''}")
