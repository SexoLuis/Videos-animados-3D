---
name: estilo-instagram
description: "ESTILO INSTAGRAM del usuario para @CortoYCurioso — videos verticales de 45 s con UN solo escenario realista (corte de tejido: piel, diente…) y cámara continua, elenco kawaii (bacterias villanas oscuras, defensas lavanda), subtítulos karaoke arriba a la izquierda en minúsculas con palabra clave en recuadro azul, máximo 3 etiquetas blancas con cifra grande y cierre con tarjeta \"Seguir\" de @corto_y_curioso. Inspirado en @segundoasegundo3d. Usar cuando el usuario pida \"estilo Instagram\", \"como el de la caries\", \"como el de la astilla\", \"estilo segundo a segundo\" o la plantilla de producción."
---

# Estilo Instagram

Bautizado por el usuario el 14-dic-2026 ("guárdalo como estilo Instagram"). Nació de su "Plantilla de producción —
Corto y Curioso, estilo inspirado en @segundoasegundo3d" y se aprobó con dos videos:
- **"astilla"** (¿Cómo saca tu cuerpo una astilla?), en su v2, después de que el usuario pidió "más realista, y los subtítulos más profesionales".
- **"caries"**, en su versión de colores realistas, después de "quiero colores más realistas".

Antes de empezar mira `recursos/hoja_caries.jpg`, `recursos/hoja_astilla.jpg`, `recursos/cuadro_etiqueta.jpg` y
`recursos/cuadro_cta.jpg`. El código completo y funcionando está en `codigo/`; `ejemplo_caries.mjs` es la referencia más limpia.

## Reglas (no romperlas)
1. **Un solo escenario y cámara continua.** Es un corte realista del lugar donde pasa todo (dedo, muela…). La cámara
   hace zooms suaves por keyframes `CAMK [t, fx, fy, z]`. El **único corte duro** es al CTA, con un destello blanco.
   No hay loop al final.
2. **Zonas de pantalla (1080x1920):**
   - **0–28 % (hasta y≈540):** degradado azul marino `#0B2239` de 0 a 640 px y los subtítulos.
   - **28–72 %:** la acción.
   - **Abajo:** las etiquetas y la marca @CortoYCurioso, que pone `acabado.sh`.
   - Nada importante bajo los subtítulos, ni con la cámara acercada.
3. **Subtítulos karaoke (`subtitulos()`):**
   - Arriba a la izquierda: X0=134, Y0=368.
   - Poppins ExtraBold (PopX) a 60 px, en **minúsculas normales**, no en mayúsculas.
   - Máximo **2 líneas equilibradas**, con interlineado de 80.
   - Cada palabra pasa del 40 % de opacidad al 100 % cuando se dice.
   - **Palabra clave:** recuadro con degradado azul `#2d63d8→#1a3f9e`, con barrido.
   - Barra de acento azul `#4f8cff` a la izquierda.
   - Las frases entran y salen con fundido.
   - Datos en `subtitulos.json` como `[{s, words:[{w, s, k}]}]`.
4. **Paleta con significado:**
   - Azul marino para los subtítulos.
   - Rosa o durazno para los tejidos.
   - **Lavanda/morado para las defensas** (macrófagos, saliva).
   - **Negro u oscuro para el villano** (bacterias).
   - **Rojo solo para la alarma** (dolor, inflamación).
   - **Naranja solo para las etiquetas de datos o tiempo**.
5. **Realismo del escenario:**
   - Texturas pintadas una sola vez (`texturas()`) con `mottle`, fibras, células y núcleos.
   - Volumen, sombras y brillos.
   - **Colores reales del tejido.** Por ejemplo: esmalte marfil translúcido, dentina amarillo apagado, pulpa roja
     vascular con nervio crema, hueso trabecular con médula roja oscura, encía coral, mucosa rojo oscuro de fondo.
   - Nada de colores pastel de caricatura en los tejidos. Los personajes sí pueden ser kawaii.
6. **Elenco kawaii:**
   - Personajes con cara (`caraK`), cuerpos brillantes con borde de luz y sombra proyectada.
   - Mueven la boca y sudan (`sweatDrop`).
   - Humor físico: la ola de saliva los arrastra, defensas agotadas, gorros de fiesta.
   - Los villanos son oscuros, gris carbón, como en el microscopio electrónico.
7. **Máximo 3 etiquetas (`etiqueta()`):**
   - Píldora blanca redondeada con ancho automático, sin pasar de x=1040.
   - Barra de acento a la izquierda: naranja `#f29a2e` para datos, lavanda `#9a7ae0` para defensas.
   - Título en MAYÚSCULAS de 28 px gris, valor grande de 54 px azul marino y subtítulo de 27 px.
   - Línea guía blanca con punto hasta el objetivo; la posición se convierte con `W2S` de mundo a pantalla.
   - No hay glifo "≈" en la fuente: usar "~".
8. **CTA en los últimos 4–5 s** (`T_CTA≈40.3`):
   - Imagen resuelta (diente sano, piel curada) con el personaje bueno.
   - Subtítulo "Envíaselo a ese amigo que…".
   - **Tarjeta blanca** con avatar de "ella", **@corto_y_curioso**, el lema "Ciencia corta y curiosa" y un botón azul
     **Seguir**. Se pulsa a los 43,4 s y cambia a "Siguiendo".
9. **Guion:**
   - 45 s, **105–118 palabras**, frases cortas y con humor.
   - El gancho nombra el tema en la primera frase.
   - Estructura: gancho, dato, mecanismo, giro o problema, alarma, solución y CTA.
10. **Datos verificados con búsqueda**; si una cifra varía entre fuentes, usar "~" y el valor más citado, y dar las
    fuentes al usuario.
11. Sin voz salvo que la pidan; si hay narración, audio a −16 LUFS (decir que se mide, no que se oye). Marca
    @CortoYCurioso abajo.
12. **No renderizar si el usuario no pidió el video.** Si solo manda un guion, revisarlo y preguntar.

## Estructura del video de la caries (45 s)
| Tiempo | Qué pasa |
|---|---|
| 0–3 s | Gancho en primer plano del surco con azúcar cayendo (z≈2) |
| 3–9 s | Zoom hacia atrás a la muela completa; etiqueta ESMALTE |
| 6–19 s | Las bacterias comen y escupen ácido; etiqueta PH CRÍTICO ~5,5; mancha blanca |
| 19–27 s | Ola de saliva que se lleva a las bacterias; las gotas reparan con minerales; etiqueta SALIVA |
| 27–38 s | Giro: picar dulce todo el día; la saliva no alcanza; se forma el hueco |
| 38–40 s | "¡Duele!": pulpa roja, rayos, anillos de alarma, temblor de cámara |
| 40,3–45 s | Corte duro al CTA: muela sana, gota de saliva y tarjeta Seguir |

## Arquitectura del código (`ejemplo_caries.mjs`)
- Una sola escena `MAIN` con `START=[0]`, `DUR=45`, `CAM=[()=>[540,1100,1]]` y `TRANS=[null]`. La cámara propia
  la dan `camAt(t)` y `keyed(CAMK,t)`, con la transformación `translate(540,960) scale(z) translate(-fx,-fy)`.
- `estado(t)`: todo lo que depende del tiempo, como cantidades de 0 a 1 con `ss()`.
- `texturas()` → `escenario(g,t,E)` → `reparto(g,t,E)`; después, fuera de la cámara, las etiquetas, la tarjeta y los subtítulos.
- Geometría con `spline` y `closed`; `pathOf` para recortar. Ojo: `pathOf` llama a `beginPath`, así que para recortar con
  "evenodd" hay que escribir el trazado a mano.
- Piezas: `caraK`, `mutans`, `gotaSaliva`, `cristal`, `azucar`, `acido`, `placa`, `etiqueta`, `tarjeta`, `subtitulos`.
  En `ejemplo_astilla.mjs` están `dermisTex`, `grasaTex`, `maderaTex`, `macrofagoL` (lavanda), `bacteriaChef` con
  `gorroFiesta`, `caidita` (pus) y las células de piel que empujan.
- `lamina.mjs`: `mottle`, `glowDot`, `callout`, `bgDark`. `cartoon.mjs`: `sweatDrop`, `ink`, `halo`.

## Cómo hacer uno nuevo
1. Crea `proyectos/<tema>/` y copia ahí el contenido de `codigo/` (incluidos `kit/` y `fuentes/`). En `kit/` corre
   `npm install`, que solo instala @napi-rs/canvas. También se pueden enlazar `kit` y `fuentes` a un proyecto que ya los tenga.
2. Copia `ejemplo_caries.mjs` como `<tema>.mjs`. Renombra `subtitulos_caries.json` a `subtitulos.json`, porque el código
   lee ese nombre, y cámbiale las frases. Crea `.gitignore` con `out/`.
3. Busca y verifica los datos. Escribe un guion de 105–118 palabras y pon los tiempos de cada palabra en
   `subtitulos.json`. Si hay narración: `transcribir.py`.
4. Rehaz la geometría, `texturas()`, `escenario`, el elenco, `estado`, `CAMK`, las 3 etiquetas y el subtítulo del CTA.
5. Fotos fijas: `node <tema>.mjs sheet 2,7,15,23,35,39,43` → `out/sheet.png`. Revisa que los subtítulos queden libres,
   que nada se corte, que las etiquetas no se encimen y que los colores sean reales.
6. Render en paralelo:
   `(for a in 0 340 680 1020; do b=$((a+340)); [ $b -gt 1350 ] && b=1350; VAR=1 node <tema>.mjs jpg $a $b & done; wait)`
   → `out/f1/`.
7. `ffmpeg -framerate 30 -i out/f1/%04d.jpg -c:v libx264 -crf 19 -pix_fmt yuv420p out/<tema>.mp4`
8. `bash acabado.sh out/<tema>.mp4 - <tema>.mp4`. Con audio, pon el .wav en lugar de "-".
9. Hoja de contacto final:
   `ffmpeg -i <tema>.mp4 -vf "select='not(mod(n\,85))',scale=216:384,tile=8x2" -frames:v 1 out/hoja.jpg`.
   Envía el video y las fuentes.
