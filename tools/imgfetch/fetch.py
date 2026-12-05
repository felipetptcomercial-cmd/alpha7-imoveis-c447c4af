# Temporário: baixa as fotos oficiais listadas em manifest.tsv para public/imoveis/<slug>/
# capa.webp + gNN.webp (máx 1920px) e plantas pNN.webp (máx 1600px), WebP q80.
import csv, io, json, os, re, urllib.request
from collections import OrderedDict
from PIL import Image, ImageOps
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
base = os.path.dirname(os.path.abspath(__file__))
root = os.path.abspath(os.path.join(base, "..", ".."))
by = OrderedDict()
singles = []
for r in csv.reader(open(os.path.join(base, "manifest.tsv")), delimiter="\t"):
    if r and r[1].startswith("f:"): singles.append(r)
    elif r: by.setdefault(r[0], {"g": [], "p": []})[r[1]].append(r[2])
_pages = {}
def resolve(url):
    # "tenda:<page>|<path>": as URLs da Tenda são assinadas; pega a versão atual no HTML da página
    if not url.startswith("tenda:"): return url
    page, path = url[6:].split("|", 1)
    if page not in _pages:
        html = get(page).decode("utf-8", "replace")
        _pages[page] = html.replace("\\u0026", "&").replace("&amp;", "&").replace("\\/", "/")
    m = re.search(r"https://tenda-admin-api\.s3\.amazonaws\.com/" + re.escape(path) + r"\?[^\"'\s<>\\]+", _pages[page])
    if not m: raise RuntimeError("link assinado não encontrado na página")
    return m.group(0)
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": "/".join(url.split("/")[:3]) + "/"})
    with urllib.request.urlopen(req, timeout=60) as r: return r.read()
def conv(data, maxpx):
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(data)))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (255, 255, 255)); bg.paste(im, mask=im.split()[3]); im = bg
    elif im.mode != "RGB": im = im.convert("RGB")
    im.thumbnail((maxpx, maxpx), Image.LANCZOS); return im
report = {}
for slug, k in by.items():
    d = os.path.join(root, "public", "imoveis", slug); os.makedirs(d, exist_ok=True)
    imgs, plans, errs = [], [], []
    for u in k["g"]:
        try: imgs.append(conv(get(resolve(u)), 1920))
        except Exception as e: errs.append(f"{u}: {e}")
    for u in k["p"]:
        try: plans.append(conv(get(resolve(u)), 1600))
        except Exception as e: errs.append(f"{u}: {e}")
    if imgs:
        for f in os.listdir(d):
            if re.fullmatch(r"(capa|g\d+|p\d+)\.webp", f): os.remove(os.path.join(d, f))
        for i, im in enumerate(imgs): im.save(os.path.join(d, "capa.webp" if i == 0 else f"g{i:02d}.webp"), "WEBP", quality=80, method=6)
        for i, im in enumerate(plans, 1): im.save(os.path.join(d, f"p{i:02d}.webp"), "WEBP", quality=80, method=6)
    report[slug] = {"galeria": max(len(imgs) - 1, 0), "plantas": len(plans), "erros": errs}
for slug, kind, url in singles:
    d = os.path.join(root, "public", "imoveis", slug); os.makedirs(d, exist_ok=True)
    try:
        conv(get(resolve(url)), 1920).save(os.path.join(d, kind[2:]), "WEBP", quality=85, method=6); report[slug + "/" + kind[2:]] = "ok"
    except Exception as e: report[slug + "/" + kind[2:]] = str(e)
print(json.dumps(report, indent=1))
