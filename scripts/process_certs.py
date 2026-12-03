#!/usr/bin/env python3
"""Extract text from certificate PDFs and convert first page to WebP."""
import os, sys, json

SRC = r"C:\Users\Sneha\OneDrive\Desktop\certification"
OUT = r"C:\Users\Sneha\portfolio\public\images\certificates"

os.makedirs(OUT, exist_ok=True)

import fitz  # PyMuPDF

results = {}
for fname in sorted(os.listdir(SRC)):
    if not fname.lower().endswith(".pdf"):
        continue
    path = os.path.join(SRC, fname)
    doc = fitz.open(path)
    text = ""
    for page in doc:
        text += page.get_text()
    meta = doc.metadata or {}
    # Render first page to PNG at high DPI, then we'll convert to WebP with PIL
    page = doc[0]
    zoom = 3.0
    mat = fitz.Matrix(zoom, zoom)
    pix = page.get_pixmap(matrix=mat, alpha=False)
    base = os.path.splitext(fname)[0].lower()
    # sanitize filename
    safe = "".join(c if c.isalnum() or c in "-_" else "_" for c in base)
    safe = "_".join(filter(None, safe.split("_")))
    png_path = os.path.join(OUT, safe + ".png")
    pix.save(png_path)
    results[fname] = {
        "text": text[:3000],
        "meta": {k: v for k, v in meta.items() if v},
        "png": safe + ".png",
        "pages": doc.page_count,
        "size": (pix.width, pix.height),
    }
    doc.close()

with open(r"C:\Users\Sneha\portfolio\scripts\cert_extract.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print(json.dumps({k: {"pages": v["pages"], "png": v["png"]} for k, v in results.items()}, indent=2))
