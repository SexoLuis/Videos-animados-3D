# Noticias otaku diarias (estilo caricatura tipo palitos)

Fábrica de 5 videos verticales al día (1080×1920, ≥ 45 s) con noticias de anime y del mundo otaku.
Estilo cómic: personaje de cabeza blanca enorme y cuerpo de líneas negras, escenarios detallados, luces cálidas,
polvo, grano y tinta. Voz de ElevenLabs y montaje en Remotion. El procedimiento completo está en
`.claude/skills/noticias-otaku/SKILL.md`.

| Ruta | Qué es |
|---|---|
| `config.json` | marca de agua, etiqueta, voz y modelo de ElevenLabs, videos por día |
| `videos/<slug>/guion.json` | el video entero: planos (texto + escenario + toma + gestos + pantalla) |
| `videos/<slug>/` | `guion.txt`, `fuentes.md`, `narracion.mp3`, `tiempos.json`, `hoja.png` y el MP4 final |
| `video/src/` | plantilla Remotion: `Palito.tsx` (personaje y peinados), `Escenarios.tsx` (11 escenarios), `Plano.tsx` (cámara, luces, efectos, viñetas con imagen), `Video.tsx` (subtítulos, acabado) |
| `scripts/imagenes.py` | descarga las imágenes reales de cada noticia (AniList y Wikipedia) |
| `scripts/producir.sh <slug> [--prueba]` | alinea voz y texto, mezcla música + efectos y renderiza (o solo hoja de contacto) |
| `scripts/producir_varios.sh <slugs…>` | renderiza varios a la vez |
| `scripts/voz.sh` | voz por API (si no hay conector de ElevenLabs) |
| `registro.md`, `ideas/` | noticias ya usadas y candidatas de cada día |
