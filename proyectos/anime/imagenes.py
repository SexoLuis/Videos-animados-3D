"""Descarga arte oficial de AniList (portada, banner y personajes) por ID de anime.

Uso: python3 proyectos/anime/imagenes.py <carpeta> <prefijo>:<id_anilist>[:<n_personajes>] ...
Guarda en remotion/public/<carpeta>/img/ como <prefijo>_cover.*, <prefijo>_banner.*, <prefijo>_pj<k>_<nombre>.*
"""
import json, re, sys, time, urllib.request
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
dest = RAIZ / "remotion/public" / sys.argv[1] / "img"; dest.mkdir(parents=True, exist_ok=True)
Q = """query($id:Int){ Media(id:$id){ title{romaji english} coverImage{extraLarge} bannerImage
  characters(perPage:8, sort:[ROLE, FAVOURITES_DESC]){ nodes{ name{full} image{large} } } } }"""
def baja(url, nombre):
    ext = Path(url.split("?")[0]).suffix or ".jpg"
    p = dest / f"{nombre}{ext}"
    if not p.exists():
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "curl/8.5.0"}), timeout=30) as r: p.write_bytes(r.read())
    print("  ", p.relative_to(RAIZ / "remotion/public"))
for arg in sys.argv[2:]:
    time.sleep(2.5)  # AniList permite ~30 consultas por minuto
    pre, id_, *n = arg.split(":"); n = int(n[0]) if n else 0
    req = urllib.request.Request("https://graphql.anilist.co", data=json.dumps({"query": Q, "variables": {"id": int(id_)}}).encode(),
                                 headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "curl/8.5.0"})
    m = json.loads(urllib.request.urlopen(req, timeout=30).read())["data"]["Media"]
    print(pre, "=", m["title"]["english"] or m["title"]["romaji"])
    baja(m["coverImage"]["extraLarge"], f"{pre}_cover")
    if m["bannerImage"]: baja(m["bannerImage"], f"{pre}_banner")
    for k, c in enumerate(m["characters"]["nodes"][:n]):
        baja(c["image"]["large"], f"{pre}_pj{k}_" + re.sub(r"[^a-z0-9]+", "", c["name"]["full"].lower())[:14])
