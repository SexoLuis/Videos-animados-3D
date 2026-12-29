"""Uso: python3 palabras_sensibles.py <texto.txt> [...]  Avisa de palabras que el usuario no quiere en voz, subtítulos ni títulos (regla del 29-dic-2026). Sale con 1 si encuentra alguna."""
import re, sys, unicodedata
P = r"penes?|vaginas?|vaginal(es)?|vulvas?|testiculos?|senos?|pechos|pezon(es)?|ereccion(es)?|eyacul\w*|semen|esperma\w*|orgasmos?|anos?|anal(es)?|sexo|sexual(es)?"
# quita acentos pero conserva la ñ («año» no es «ano»)
sin = lambda t: unicodedata.normalize('NFC', re.sub(r'(?<![nN])[\u0300-\u036f]', '', unicodedata.normalize('NFD', t)))
mal = 0
for f in sys.argv[1:]:
    h = [m[0] for m in re.finditer(rf"\b({P})\b", sin(open(f, encoding='utf-8').read()), re.I)]
    print(f, '→', ', '.join(h) if h else 'sin palabras sensibles'); mal |= bool(h)
sys.exit(mal)
