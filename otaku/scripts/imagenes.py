"""Uso: python3 imagenes.py <carpeta_del_video>
Descarga las imágenes de referencia declaradas en guion.json -> "imagenes":
  [{"id": "portada", "anilist": "One Piece", "tipo": "ANIME", "campo": "portada"},   # portada | banner
   {"id": "luffy",   "anilist": "One Piece", "personaje": "Luffy"},                 # personaje por nombre (o n.º 0, 1, 2…)
   {"id": "poster",  "wiki": "Fool_Night", "idioma": "en"},                          # imagen principal del artículo de Wikipedia
   {"id": "x",       "url": "https://upload.wikimedia.org/..."}]                    # URL directa (solo hosts permitidos)
Las guarda en video/public/imagenes/<slug>/<id>.jpg y escribe imagenes.json (ruta, ancho, alto, fuente) en la carpeta del video.
"""
import json, os, sys, subprocess, urllib.request, urllib.parse
D = sys.argv[1].rstrip('/'); slug = os.path.basename(D)
AQUI = os.path.dirname(os.path.abspath(__file__))
DEST = os.path.join(AQUI, '..', 'video', 'public', 'imagenes', slug); os.makedirs(DEST, exist_ok=True)
g = json.load(open(os.path.join(D, 'guion.json'), encoding='utf-8'))
UA = {'User-Agent': 'noticias-otaku-video-bot/1.0'}

def get(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers={**UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as r: return r.read()

def anilist(busq, tipo=None):
    q = '''query($s:String,$t:MediaType){Page(perPage:6){media(search:$s,type:$t,sort:[SEARCH_MATCH,POPULARITY_DESC]){id type title{romaji english}
      coverImage{extraLarge} bannerImage characters(sort:[ROLE,RELEVANCE],perPage:25){nodes{name{full} image{large}}}}}}'''
    r = json.loads(get('https://graphql.anilist.co', json.dumps({'query': q, 'variables': {'s': busq, 't': tipo}}).encode(), {'Content-Type': 'application/json'}))
    return r['data']['Page']['media']

def wiki(titulo, idioma='en'):
    u = f'https://{idioma}.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': titulo, 'prop': 'pageimages', 'format': 'json', 'pithumbsize': 1400, 'redirects': 1})
    pages = json.loads(get(u))['query']['pages']
    for p in pages.values():
        if 'thumbnail' in p: return p['thumbnail']['source']
    return None

info = {}
for it in g.get('imagenes', []):
    destino = os.path.join(DEST, it['id'] + '.jpg')
    try:
        url = it.get('url')
        if 'anilist' in it:
            media = anilist(it['anilist'], it.get('tipo'))
            # si la portada pedida no tiene banner o personajes, probar con el siguiente resultado
            for m in media:
                if 'personaje' in it:
                    nodes = [n for n in m['characters']['nodes'] if n['image'] and 'default' not in n['image']['large']]
                    pj = it['personaje']
                    if isinstance(pj, str):  # por nombre (recomendado): "Battler", "Mash"
                        hit = [n for n in nodes if pj.lower() in n['name']['full'].lower()]
                        if hit: url = hit[0]['image']['large']; it.setdefault('nombre', hit[0]['name']['full']); break
                    elif len(nodes) > pj: url = nodes[pj]['image']['large']; it.setdefault('nombre', nodes[pj]['name']['full']); break
                elif it.get('campo') == 'banner':
                    if m['bannerImage']: url = m['bannerImage']; break
                elif m['coverImage']['extraLarge']: url = m['coverImage']['extraLarge']; break
        elif 'wiki' in it:
            url = wiki(it['wiki'], it.get('idioma', 'en'))
        if not url: print(f"AVISO: sin imagen para {it['id']}"); continue
        raw = get(url)
        tmp = destino + '.src'; open(tmp, 'wb').write(raw)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-vf', "scale='min(1400,iw)':-2", '-q:v', '3', destino], check=True)
        os.remove(tmp)
        wh = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', destino], capture_output=True, text=True).stdout.strip().split(',')
        info[it['id']] = {'src': f'imagenes/{slug}/{it["id"]}.jpg', 'w': int(wh[0]), 'h': int(wh[1]), 'fuente': url, 'nombre': it.get('nombre')}
        print(f"ok {it['id']}: {wh[0]}x{wh[1]}  {it.get('nombre') or ''}  {url}")
    except Exception as e:
        print(f"AVISO: falló {it['id']}: {e}")
json.dump(info, open(os.path.join(D, 'imagenes.json'), 'w'), ensure_ascii=False, indent=1)
