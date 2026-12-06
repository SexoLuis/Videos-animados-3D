---
name: cartoon-ciencia-ella
description: Videos verticales con narración que mezclan dos estilos — caricatura plana estilo barbudo cartoon para las partes cómicas (protagonista femenina "ella" cuando el tema es de mujeres) e ilustración científica realista para datos e ilustraciones — con gancho de 3 planos rápidos, subtítulos palabra a palabra con clave verde lima y marca @CortoYCurioso. Usar cuando el usuario pida "el estilo mixto", "como el video de la regla", "ese tipo de edición", combinar barbudo cartoon con ilustración científica, o un explicativo de salud con humor a partir de un audio.
---

# Cartoon + ciencia, centrado en ella

Edición aprobada por el usuario el 6-dic-2026 ("Perfecto, guarda ese tipo de edición") con el video
de la regla (dolor menstrual, 47,6 s, voz ElevenLabs). Mira `recursos/referencia_hoja.jpg` antes de empezar.
El código completo y funcionando está en `codigo/` (`ejemplo_regla.mjs` es el video aprobado).

## Reglas que pidió el usuario (no romperlas)
1. **Dos estilos según la parte del guion**:
   - Partes **cómicas** → estilo barbudo cartoon (`cartoon.mjs`): caricatura plana, contorno grueso `#1a1218`,
     fondos oscuros con viñeta radial (ciruela, azul noche, gris-morado, rojo) y bokeh naranja.
   - **Datos e ilustraciones** → ilustración científica realista (`lamina.mjs`): fondo `#111113` con cuadrícula,
     órganos con volumen y sombra, etiquetas con línea guía (`callout`), cifras verificadas, pase de luz y grano.
2. **El personaje es de quien se habla.** Si el tema es de mujeres, la protagonista es **ella** (`ella()`),
   no el barbudo ("enfócate en la mujer ya que de ella estamos hablando"). Puede haber varias chicas distintas
   (opciones `hair`, `shirt`, `skin`) cuando el guion dice "ellas".
3. **Gancho sin plano fijo**: los primeros ~5 s se parten en **3 planos rápidos**, uno por frase, con corte
   duro + destello blanco (0,09 s) + whoosh. Ej.: primer plano con dolor → grupo de "ellas" → mirada firme con
   cámara inclinada (≈ −5°) y golpe de zoom. Nunca 5 s mirando el mismo personaje.
4. **Sin pie "FIG. n"** debajo de las láminas científicas (`figCap` comentado). Las etiquetas `callout` y
   los rótulos con la fuente del dato dentro de la lámina sí se quedan.
5. Subtítulos estilo barbudo **dibujados en canvas** (`subtitulos()`): arriba (top 210), Poppins ExtraBold 64 px,
   mayúsculas, palabra a palabra (pendientes al 45 %), palabra clave en recuadro verde lima `#aef04e`/`#14210a`.
   No poner arte importante por encima de y≈430.
6. Datos solo verificados con búsqueda. Si la narración dice una cifra distinta a la fuente, en pantalla va la
   verificada y se le avisa al usuario.
7. Marca @CortoYCurioso abajo al centro (`acabado.sh` sin textos), audio a −16 LUFS (decir que se mide, no se oye).

## Expresiones de "ella" (ojo con el signo de las cejas)
- Dolor / preocupación / súplica: `tilt` **positivo** (`[.35,.35]`–`[.45,.45]`), `mouth: "pain"` o `"wavy"`, `sweat`, `lid` .3–.45.
- Enojo / mirada firme: `tilt` **negativo** (`[-.3,-.3]`), `brows` negativos, `mouth: "flat"` o `"clench"`, `vein` (marca de enojo).
- Feliz: `mouth: "smile"`, `wink`, corazones (`heart`). Sorpresa: `mouth: "O"`.
- Otras piezas: `uteroToon(lvl 1..4)` (órgano con ojitos que se enoja), `painBolts`, `bolsaToon`, `chocoToon`,
  `maletin`, `recamara` + `cobija`, `armIn` (brazos con manga roja que le ofrecen cosas desde el borde).

## Estructura que funcionó (47 s)
| Parte | Estilo | Contenido |
|---|---|---|
| Gancho 0–5 s | cartoon | 3 planos rápidos (regla 3) |
| Dato "curioso" | cartoon | tarjetas de ella en niveles 1–4 con badge y barra; zoom al nivel 4 |
| Mecanismo | científico | órgano en corte con etiquetas → vista al microscopio |
| Cifras | científico | figuras humanas + contadores; estudios (cerebros) |
| Causa médica | científico | órgano con focos (endometriosis) |
| Consejo | cartoon | ella en la cama, maletín de médico |
| Remate | cartoon | súplica → mirada asesina (fondo se pone rojo, el órgano también se enoja) |
| Cierre | cartoon | le ofrecen bolsa caliente y chocolate, sonríe, guiña, corazones; loop al inicio |

Transiciones entre escenas: la anterior "atraviesa" la cámara (0,7 s). Pase de luz y grano solo en las láminas
científicas; viñeta en todo; subtítulos al final, encima de todo.

## Cómo hacer uno nuevo
1. Copia `codigo/` a `proyectos/<tema>/` y en `kit/` corre `npm install` (solo @napi-rs/canvas).
2. Transcribe el audio con faster-whisper (small, CPU int8, `HF_HUB_DISABLE_XET=1`, audio pasado como numpy
   f32 16 kHz decodificado con ffmpeg) → `palabras.json` ([{w,s,e}]).
3. `python3 subtitulos.py palabras.json subtitulos.json "DOLER,DRAMA,..."` y ajusta a mano.
4. En la copia de `ejemplo_regla.mjs`: `DUR` = audio + ~2 s, `START` = inicio de cada escena según las frases,
   reescribe las escenas (`ELLA_*` cartoon, `OLD[]` científicas), `SCN`, `FOC`/`ZM`, y la lista de índices
   cartoon en `toon = (kk) => [...]`.
5. Hoja de prueba: `node X.mjs sheet 1.5,3,4.6,...` y mírala (cejas, subtítulos sin chocar, nada cortado).
6. Render por tramos (si no, se queda sin memoria): `for a in $(seq 0 150 N); do node X.mjs jpg $a $((a+150)); done`
   → frames en `out_<nombre>/f`; codifica con ffmpeg (`-framerate 30 -crf 18 -pix_fmt yuv420p`).
7. Sonido: edita `sonido.py` (START, DUR y tiempos de efectos: whoosh en cortes, blips, rugido, palmada, pops,
   ding; música suave con ducking) → `python3 sonido.py narracion.mp3 audio.wav`.
8. `bash acabado.sh video.mp4 audio.wav final.mp4` (marca + loudnorm −16 LUFS); mide con `ebur128` y revisa
   una hoja de contacto del video final antes de entregar.
