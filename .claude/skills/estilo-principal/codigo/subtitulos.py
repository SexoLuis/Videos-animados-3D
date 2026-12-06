# uso: python3 subtitulos.py palabras.json subtitulos.json "palabra1,palabra2,..."
# Agrupa las palabras de faster-whisper en trozos de máx. 5 palabras cortando en comas/puntos (estilo barbudo)
# y marca como clave (recuadro verde lima) las palabras de la lista. Revisa a mano el resultado: 1-2 claves por trozo.
import json, sys, re
W = json.load(open(sys.argv[1])); keys = {k.strip().upper() for k in (sys.argv[3] if len(sys.argv) > 3 else "").split(",") if k.strip()}
out, cur = [], []
for w in W:
    t = w["w"].strip().upper(); cur.append({"w": t, "s": round(w["s"], 2), "k": re.sub(r"[^\wÁÉÍÓÚÑÜ]", "", t) in keys})
    if len(cur) >= 5 or re.search(r"[,.;:?!]$", t): out.append({"s": cur[0]["s"], "words": cur}); cur = []
if cur: out.append({"s": cur[0]["s"], "words": cur})
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False, indent=1); print(len(out), "trozos")
