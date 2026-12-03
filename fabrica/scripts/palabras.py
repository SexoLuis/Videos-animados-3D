"""Uso: python3 palabras.py <carpeta_del_video> "s1 e1 s2 e2 ..."
Guarda palabras_elevenlabs.json con los tiempos por palabra que devuelve ElevenLabs (inicio y fin, en orden).
Comprueba que haya tantas palabras como en guion.txt."""
import json, sys
d, nums = sys.argv[1], [float(x) for x in sys.argv[2].replace(',', ' ').split()]
pares = list(zip(nums[0::2], nums[1::2]))
n = len(open(f'{d}/guion.txt', encoding='utf-8').read().split())
json.dump([{'start': a, 'end': b, 'type': 'word'} for a, b in pares], open(f'{d}/palabras_elevenlabs.json', 'w'))
print(f'{len(pares)} palabras (guion: {n})' + ('' if len(pares) == n else '  ¡NO COINCIDE!'))
