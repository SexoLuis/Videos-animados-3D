---
name: estilo-principal
description: ESTILO PRINCIPAL del usuario para sus videos de @CortoYCurioso — videos verticales con narración que mezclan caricatura con acabado realista (el barbudo, "ella", objetos y fondos con volumen, iris, pelaje y pase de luz) en las partes cómicas e ilustración científica realista (láminas oscuras con cuadrícula, órganos con volumen, etiquetas con línea guía y cifras verificadas) en los datos, con gancho de planos rápidos, subtítulos palabra a palabra con clave verde lima y marca @CortoYCurioso. Usar cuando el usuario pida "el estilo principal", "como el de la diarrea", "ese tipo de edición", o cualquier explicativo de salud/curiosidades a partir de un audio sin indicar otro estilo.
---

# Estilo principal

Bautizado por el usuario el 6-dic-2026 ("guarda ese estilo de edición y ponle de nombre estilo principal") con el
video **"¿Por qué te da diarrea cuando estás nervioso?"** (59,8 s, voz ElevenLabs "Dan"). Es la evolución de
`cartoon-ciencia-ella`: mismas reglas, pero la caricatura lleva **acabado realista** para casar con las láminas.

Antes de empezar mira `recursos/referencia_hoja.jpg` (video completo), `recursos/barbudo_realista.jpg` y
`recursos/ella_realista.jpg`. Código completo y funcionando en `codigo/` (`ejemplo_diarrea.mjs` = video aprobado).

## Reglas del usuario (no romperlas)
1. **Dos estilos según la parte del guion**
   - Partes **cómicas** → caricatura del barbudo con **acabado realista** (`cartoon.mjs`).
   - **Datos e ilustraciones** → ilustración científica realista (`lamina.mjs`): fondo `#111113` con cuadrícula,
     órganos con volumen y sombra proyectada, `callout` (punto + línea guía + texto), `readout` (cifras), escalas solo verificadas.
2. **Acabado realista de la caricatura** (lo pidió para que "se vea bien con el otro estilo"):
   - Todas las formas con volumen: `ink()` ya aplica `vol()` (sombra interna abajo-derecha y brillo arriba-izquierda difuminados).
   - Contornos finos y suaves (`INK #2a1a18`, 0,6× del grosor original); trazos gruesos (`thick`) con sombra y brillo.
   - Ojos con **iris café con estrías**, pupila, dos brillos y sombra del párpado; mejillas con rubor difuminado.
   - Pelo, barba y playera con sombreado radial (`shadeR`) y cientos de mechones; tigre/animales con pelaje (trazos cortos) y borde peludo.
   - Fondos de viñeta **menos saturados** (capa neutra encima) con luz suave arriba-izquierda; bokeh sutil.
   - **Pase de luz + grano en TODAS las escenas** (no solo las láminas), para que todo parezca la misma película.
3. **El personaje es de quien se habla**: tema general → el barbudo; tema de mujeres → **ella** (`ella()`, opciones
   `hair`, `shirt`, `skin` para varias chicas).
4. **Gancho**: abrir directo con el tema (la primera frase ya nombra el problema, p. ej. "¿Por qué te da diarrea…?")
   y partir los primeros 5-8 s en **planos rápidos** (corte duro + destello blanco 0,09 s + whoosh). Nunca 5 s con el mismo plano.
5. **Sin pie "FIG. n"** en las láminas.
6. Subtítulos **en canvas** (`subtitulos()`): arriba (top 210), Poppins ExtraBold 64 px, mayúsculas, palabra a palabra
   (pendientes al 45 %), 1-2 palabras clave en recuadro verde lima `#aef04e`/`#14210a`; nada importante sobre y≈430.
7. **Datos verificados con búsqueda**; si la cifra exacta varía entre fuentes, usar el rango más citado (ej. "200 a 600
   millones" de neuronas entéricas) y que la narración diga algo compatible ("cientos de millones").
8. Marca @CortoYCurioso abajo (`acabado.sh`), audio −16 LUFS (decir que se mide, no se oye).

## Guion (cuando el usuario pide uno)
- ~45-60 s, tono con humor, frases cortas. **Empieza con el tema** (no con una situación genérica).
- Tabla con narración + estilo (cartoon/científico) + escena por frase; luego el texto limpio para ElevenLabs
  (siglas escritas como se leen: "la ce erre efe").
- Lista de datos verificados con fuentes y lo que es hipótesis.

## Estructura del video aprobado (59,8 s)
| Tiempo | Estilo | Escena |
|---|---|---|
| 0-8 s | cartoon | retortijón (espirales en la panza) → examen / entrevista / cita (3 cortes) → corre al baño, portazo |
| 8-17 s | científico | intestino delgado + colon; se enciende la red de neuronas; `readout` 200 a 600 millones |
| 17-24 s | científico | cerebro ↔ nervio vago ↔ intestino; el estrés suelta CRF que baja por la sangre |
| 24-27 s | cartoon | el colon con tenis y la CRF con megáfono: "¡acelera!" |
| 27-35 s | científico | corte del colon: tránsito normal (agua a los capilares) vs rápido (contenido líquido) |
| 35-37 s | cartoon | cara de horror ("sale aguado") |
| 37-43 s | científico | silueta en modo pelear o huir: corazón, músculos, digestión en pausa |
| 43-50 s | cartoon | huye del tigre y "vacía el tanque"; el tigre se convierte en examen monstruo |
| 50-60 s | cartoon | maletín del médico; remate con guiño junto a la puerta del baño; loop |

Transición entre escenas: la anterior "atraviesa" la cámara (0,7 s). Viñeta en todo; subtítulos encima de todo.

## Piezas disponibles
- `cartoon.mjs`: `barbudo` (look, brows, tilt, lid, mouth flat/smirk/O/open/smile/grin/wavy, wide, wink, sweat, body,
  arms{L,R}, holdL/holdR, cover), `ella` (mouth pain/smile/flat/O/clench, vein), `uteroToon`, `bolsaToon`, `chocoToon`,
  `maletin`, `recamara`, `cobija`, `bgToon`, `bokeh`, `halo`, `sweatDrop`, `ink`, `thick`, `vol`, `shadeR`.
  Cejas: `tilt` **positivo = dolor/preocupación**, **negativo = enojo**.
- `ejemplo_diarrea.mjs`: `gurgle`, `speedLines`, `puff`, `puerta` (baño con pictograma), `examen` (y examen monstruo),
  `lapiz`, `corbata`, `rosa`, `tigre`, `colonToon`, `crfToon`, `gut` (intestinos con red neuronal), `crfMol`,
  `colonSection`, `flash`, `spline`.
- `lamina.mjs`: `bgDark`, `callout`, `readout`, `makeBrain`/`brainAt`/`brainPt`, `nerve`, `impulses`, `tube`,
  `glowDot`, `makeBody`/`BODY` (silueta), `makeHeart`, `vesselSection`.

## Cómo hacer uno nuevo
1. Copia `codigo/` a `proyectos/<tema>/`; en `kit/` corre `npm install` (solo @napi-rs/canvas).
2. `HF_HUB_DISABLE_XET=1 python3 transcribir.py narracion.mp3 palabras.json` (corrige palabras mal oídas a mano).
3. `python3 subtitulos.py palabras.json subtitulos.json "CLAVE1,CLAVE2"` y reagrupa a mano (cortes en comas, ≤5 palabras).
4. Copia `ejemplo_diarrea.mjs`: `DUR` = audio + 2 s, `START` por frases, escenas nuevas, `SCN`, `ZM`, índices cartoon en `toon`.
5. `node X.mjs sheet 1.5,4,7,...` y revisa (cejas, nada cortado, subtítulos libres, etiquetas sin encimarse).
6. Render por tramos: `for a in $(seq 0 150 N); do node X.mjs jpg $a $((a+150)); done` → `out/f`; ffmpeg
   `-framerate 30 -crf 18 -pix_fmt yuv420p` (≈5 min por 60 s).
7. `sonido.py`: START, DUR y efectos (whoosh en cortes, tripas, pasos, portazo, blips, latidos, rugidos, pops, ding)
   + música suave con ducking → `python3 sonido.py narracion.mp3 out/audio.wav`.
8. `bash acabado.sh out/video.mp4 out/audio.wav final.mp4`; mide con `ebur128` y revisa hoja de contacto final.
