# Temporário: baixa as PLANTAS listadas em manifest.tsv para public/imoveis/<slug>/pNN.webp
# (máx 1600px, WebP q80). Não mexe em capa/galeria. Apague tools/imgfetch depois de rodar.
import csv, io, json, os, re, urllib.request
from collections import OrderedDict
from PIL import Image, ImageOps
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
base = os.path.dirname(os.path.abspath(__file__))
root = os.path.abspath(os.path.join(base, "..", ".."))
by = OrderedDict()
for r in csv.reader(open(os.path.join(base, "manifest.tsv")), delimiter="\t"):
    if r: by.setdefault(r[0], []).append(r[1])
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": "/".join(url.split("/")[:3]) + "/"})
    with urllib.request.urlopen(req, timeout=60) as r: return r.read()
def conv(data):
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(data)))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (255, 255, 255)); bg.paste(im, mask=im.split()[3]); im = bg
    elif im.mode != "RGB": im = im.convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS); return im
report = {}
for slug, urls in by.items():
    d = os.path.join(root, "public", "imoveis", slug); os.makedirs(d, exist_ok=True)
    plans, errs = [], []
    for u in urls:
        try: plans.append(conv(get(u)))
        except Exception as e: errs.append(f"{u}: {e}")
    if plans:
        for f in os.listdir(d):
            if re.fullmatch(r"p\d+\.webp", f): os.remove(os.path.join(d, f))
        for i, im in enumerate(plans, 1): im.save(os.path.join(d, f"p{i:02d}.webp"), "WEBP", quality=80, method=6)
    report[slug] = {"plantas": len(plans), "erros": errs}
print(json.dumps(report, indent=1))
