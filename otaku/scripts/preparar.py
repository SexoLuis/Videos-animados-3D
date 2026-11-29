"""Uso:
  python3 preparar.py texto <carpeta>   -> escribe guion.txt (lo que dirá la voz) a partir de guion.json
  python3 preparar.py datos <carpeta>   -> junta guion.json + tiempos.json en video/public/datos/<slug>.json,
                                           crea eventos.json (efectos en cada corte) e imprime la duración total en s
"""
import json, os, sys, re, math
modo, D = sys.argv[1], sys.argv[2].rstrip('/')
slug = os.path.basename(D)
g = json.load(open(os.path.join(D, 'guion.json'), encoding='utf-8'))
AQUI = os.path.dirname(os.path.abspath(__file__))
CONF = json.load(open(os.path.join(AQUI, '..', 'config.json'), encoding='utf-8'))
if modo == 'texto':
    txt = '\n'.join(p['texto'].strip() for p in g['planos'])
    open(os.path.join(D, 'guion.txt'), 'w', encoding='utf-8').write(txt + '\n')
    n = len(txt.split())
    print(f'guion.txt: {n} palabras, {len(txt)} caracteres (≈{n / 2.9:.0f} s de voz)')
    if n < 135: print('AVISO: menos de 135 palabras; el video puede quedar por debajo de 45 s')
    sys.exit(0)
t = json.load(open(os.path.join(D, 'tiempos.json'), encoding='utf-8'))
n_guion = sum(len(p['texto'].split()) for p in g['planos'])
assert n_guion == len(t['palabras']), f'el guion tiene {n_guion} palabras y tiempos.json {len(t["palabras"])}'
img_path = os.path.join(D, 'imagenes.json')
imgs = json.load(open(img_path)) if os.path.exists(img_path) else {}
datos = {**g, 'imagenes': imgs, 'slug': slug, 'palabras': t['palabras'], 'duracion': t['duracion'], 'audio': f'audio/{slug}.wav',
         'marca': g.get('marca', CONF.get('marca')), 'etiqueta': g.get('etiqueta', CONF.get('etiqueta', 'NOTICIAS OTAKU'))}
destino = os.path.join(AQUI, '..', 'video', 'public', 'datos', f'{slug}.json')
os.makedirs(os.path.dirname(destino), exist_ok=True)
json.dump(datos, open(destino, 'w', encoding='utf-8'), ensure_ascii=False)
# efectos en cada corte (misma lógica que tiemposPlanos en Video.tsx)
ev, idx = [], 0
for i, p in enumerate(g['planos']):
    ini = 0 if i == 0 else max(0, t['palabras'][idx]['start'] - 0.1)
    idx += len(p['texto'].split())
    ef = p.get('efecto') or []
    ef = ef if isinstance(ef, list) else [ef]
    if p.get('transicion') == 'destello': ev.append({'t': round(ini, 2), 'sfx': 'whoosh', 'g': 0.8})
    if 'alerta' in ef: ev.append({'t': round(ini + 0.15, 2), 'sfx': 'pop', 'g': 0.9})
    if 'impacto' in ef: ev.append({'t': round(ini + 0.05, 2), 'sfx': 'golpe', 'g': 0.9})
    if 'confeti' in ef or 'brillos' in ef: ev.append({'t': round(ini + 0.2, 2), 'sfx': 'campanita', 'g': 0.6})
    if (p.get('pantalla') or {}).get('valor'): ev.append({'t': round(ini + 1.3, 2), 'sfx': 'ding', 'g': 0.7})
    if p.get('caminar'): ev.append({'t': round(ini + 0.1, 2), 'sfx': 'boing', 'g': 0.5})
ev = [e for e in ev if e['g'] > 0]
json.dump(ev, open(os.path.join(D, 'eventos.json'), 'w'), indent=0)
total = math.ceil((t['duracion'] + 2.0) * 30) / 30
print(f'{total:.3f}')
