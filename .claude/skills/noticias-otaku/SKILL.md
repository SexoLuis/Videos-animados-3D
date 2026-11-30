---
name: noticias-otaku
description: Produce los 5 videos diarios de noticias de anime y del mundo otaku (estilo palitos blancos, Remotion, voz de ElevenLabs, mínimo 45 s) de principio a fin — busca las noticias del día, escribe los guiones, genera las voces, renderiza y entrega los MP4. Usar cuando una tarea programada o el usuario pida "las noticias otaku de hoy" o "/noticias-otaku".
---

# Noticias otaku diarias (estilo palitos blancos)

Todo el sistema vive en `otaku/` (ver `otaku/README.md`). Cada video es **un JSON** (`otaku/videos/<slug>/guion.json`):
no hace falta escribir código de Remotion. La plantilla (`otaku/video/src/`) dibuja los personajes, los escenarios,
las luces, el acabado de cómic, los subtítulos, la cabecera y la marca.

Por defecto: **5 videos**, **≥ 45 s** cada uno (135-160 palabras), español latino neutral, voz de `otaku/config.json`.
Es una página DISTINTA a @CortoYCurioso: no mezcles nada (ni marca, ni voz, ni estilo, ni temas). La marca de agua sale de `otaku/config.json` ("Podrás Superar a tu ex pero jamás esta escena"). No uses la skill `marca-de-agua-cortoycurioso`.

## 0 · Preparación
- `cd otaku/video && npm install` si falta `node_modules`.
- Créditos de ElevenLabs con `account_get_usage`: cada video gasta ≈ 700-900 créditos. Si no alcanzan para 5,
  haz los que alcancen y dilo en el resumen.
- Lee `otaku/registro.md` para **no repetir noticias** de los días anteriores.

## 1 · Noticias del día (nuevas y curiosas)
La red del entorno no deja abrir páginas de noticias (sí AniList y Wikipedia), pero **WebSearch sí funciona**: verifica todo con búsquedas.
Lanza varias búsquedas en paralelo (modo `extended` para lo del día), por ejemplo:
- "anime announced <fecha de ayer y hoy en inglés>" con `allowed_domains`: animenewsnetwork.com, crunchyroll.com,
  animecorner.me, anitrendz.net, us.oricon-group.com, animetv-jp.net, savepointmag.com.
- "anime noticias <fecha>" con somoskudasai.com, ramenparados.com, vandal.elespanol.com, espinof.com.
- Ventas (Oricon), estrenos de Netflix/Crunchyroll, películas, videojuegos de anime, eventos (Jump Festa, AnimeJapan,
  Comiket), récords, polémicas de la industria, curiosidades de doblaje.

Escribe 8-10 candidatas en `otaku/ideas/AAAA-MM-DD.md` (titular, por qué es curiosa, URLs) y elige 5 que:
- sean de los **últimos 3 días** (o un dato nuevo de algo en curso), variadas entre sí (no 5 anuncios de temporada);
- tengan un ángulo curioso ("un isekai protagonizado por un tiburón", "vendió 4 veces más que…");
- estén **confirmadas por al menos 2 fuentes**. Si las fuentes se contradicen en un dato, no lo uses
  (ni fechas de wikis de fans). Nunca inventes datos ni fechas.

## 2 · Guion (`otaku/videos/AAAA-MM-DD-tema/guion.json`)
- 8-10 planos; cada plano = **una frase** (`texto`) que dirá la voz, y lo que se ve mientras la dice.
- Estructura: gancho con pregunta o dato loco → qué es → 3-5 datos (uno por plano) → detalle curioso → pregunta final
  a los comentarios (`cierre`).
- Total 135-160 palabras (la voz habla ≈ 2,9 palabras por segundo). Cifras grandes escritas **con palabras** en `texto` ("doscientas cincuenta mil");
  años en número ("2027"). Nada de siglas raras sin explicar.
- `acento`: un color por video (que no se repita en el mismo día). `claves`: 5-8 palabras **tal como aparecen en el
  texto** (con su signo de puntuación pegado si lo tienen) para resaltar en los subtítulos y dar golpe de zoom.
- Escribe `fuentes.md` con las URLs que salieron en tus búsquedas (nunca de memoria).

### Cómo se describe cada plano (estilo "caricatura tipo palitos")
El estilo es el de la skill `caricatura-tipo-palitos` (cómic oscuro: cabeza blanca enorme con sombreado, cuerpo de
líneas negras, escenarios muy detallados, luces cálidas, polvo, grano y tinta que hierve). Ya está hecho en la
plantilla: tú solo eliges escenario, toma, gestos y lo que aparece en la pantalla del escenario.

| campo | valores |
|---|---|
| `escenario` | `cuarto` (cuarto otaku, monitor), `calle` (Akihabara de noche, pantalla gigante), `cine`, `tienda` (tienda de manga, cartel), `estudio` (estudio de animación), `evento` (convención, pantalla LED), `sala` (sala con TV), `azotea` (atardecer, anuncio en el edificio de al lado), `salon` (salón de clases, proyector), `tren` (vagón, pantalla sobre la puerta), `ramen` (local de ramen, TV en la esquina) |
| `toma` | `general`, `medio`, `cara` (primer plano de la reacción), `pantalla` (solo la pantalla: títulos, cifras o imagen), `hombro` (cabeza gigante en primer plano mirando la pantalla), `imagen` (viñeta de cómic con la imagen real de referencia) |
| `pantalla` | `{ "titulo", "sub" }`, `{ "valor": "253.866", "etiqueta" }` (contador) o `{ "imagen": "<id>", "titulo" }` (la imagen real dentro de la pantalla). Textos ≤ 5 palabras, sin "º" |
| `imagen` (toma imagen) | id o lista de ids de `imagenes`; `estilo`: `panel` (una grande), `tarjeta` (una con el palito señalándola), `collage` (2-3 imágenes: personajes, comparaciones); `titulo` = cintillo corto |
| `pose` | neutral, brazos_arriba, celebrar, manos_cabeza, senalar, senalar_izq, senalar_arriba, saludar, pensar, leer, sostener, encoger, victoria, correr, sentado, llorar, jalar_pelo, cruzado, agacharse, defensa, mirar_lejos |
| `expr` | neutral, feliz, sorpresa, shock, miedo, alerta, emocion, llora, enojo, pensativo, nervioso, enamorado, serio, triste, orgullo |
| `otros` | personajes extra: `[{ "pose": "...", "expr": "...", "accesorio": [...] }]` (si no llevan accesorio usan `reparto`) |
| `accesorio` | peinados: puntas, melena, chongo, flequillo, coleta; cabeza: gorra, gorro, banda, moño, audifonos, lentes; cuerpo: mochila, bufanda |
| `efecto` | alerta (marcas "!"), impacto (líneas radiales), ondas, sudor, brillos, confeti, corazones |
| `hora` | `dia` (por defecto: luminoso, cielo azul), `tarde`, `noche`. El usuario NO quiere que todo parezca de noche: usa `noche` solo si la noticia lo pide (terror, "sin sol", un estreno nocturno), máximo 1-2 planos por video |
| otros | `caminar` (px que avanza), `x`, `mira` (-1 a 1), `oscuridad` (0-1, solo para oscurecer a propósito), `transicion` (corte por defecto, destello, barrido, fundido) |

Campos del video (arriba de `planos`):
- `protagonista`: accesorios del protagonista de ese video (p. ej. `["puntas", "mochila"]`), `reparto`: lista de looks
  para los secundarios (p. ej. `[["melena", "moño"]]`), `tono`: giro de color de los escenarios en grados (-60 a 60),
  `acento`: color del video, `imagenes`: imágenes de referencia (abajo).

### Imágenes reales de lo que se habla (OBLIGATORIO)
Si la noticia habla de One Piece, se tiene que ver One Piece. Declara en `guion.json`:
```json
"imagenes": [
  {"id": "portada", "anilist": "One Piece", "tipo": "ANIME"},                      // portada oficial
  {"id": "banner",  "anilist": "One Piece", "tipo": "ANIME", "campo": "banner"},   // banner horizontal
  {"id": "luffy",   "anilist": "One Piece", "tipo": "ANIME", "personaje": "Luffy"},  // personaje POR NOMBRE
  {"id": "manga",   "anilist": "One Piece", "tipo": "MANGA"},                      // portada del manga
  {"id": "poster",  "wiki": "One_Piece_Film:_Red", "idioma": "en"}                 // imagen principal de Wikipedia
]
```
- `producir.sh` las descarga solo (`otaku/scripts/imagenes.py`) a `video/public/imagenes/<slug>/`. Revisa la salida:
  si una dice AVISO, quítala o busca con otro nombre (el título en romaji suele funcionar mejor: "Isekai Kuimetsu no Same").
- Mira las imágenes descargadas con Read antes de usarlas: que sean de la serie y del personaje correctos
  (la salida de imagenes.py dice el nombre de cada personaje descargado). Pide los personajes siempre por nombre.
- Cada video lleva **al menos 3 planos con imagen real** (toma `imagen` o `pantalla` con `imagen`) y nunca dos
  planos seguidos con la misma imagen.

### Variedad: que ningún video se parezca al anterior (OBLIGATORIO)
- **Protagonista distinto en cada video del día** (combina peinado + accesorio; no repitas combinación en el día) y
  `tono` distinto en cada video (p. ej. -50, -25, 0, 20, 40).
- **Escenarios**: 3-5 por video, y que cada video del día tenga una combinación diferente. Elige escenarios que
  tengan que ver con la noticia (tren o calle para algo urbano, cine para películas, tienda para ventas de manga,
  evento para anuncios en convenciones, salón para historias escolares, ramen o sala para cosas cotidianas).
- **Primer plano distinto** en cada video: alterna entre `imagen` (panel con la portada), `hombro`, `general` con
  `alerta`, `cara` con `impacto`… No abras dos videos del día igual.
- **Último plano distinto**: cambia escenario, pose y quién acompaña; la pregunta final siempre es diferente.
- No repitas la misma toma dos planos seguidos ni el mismo escenario más de 2 planos seguidos.
- Las cifras van en `toma: "pantalla"` con `valor`; las comparaciones en `collage` o con dos personajes.

- Ejemplos completos: `otaku/videos/2026-11-28-*/guion.json` (cópialos como estructura, no como contenido).

## 3 · Voz (ElevenLabs)
- `python3 otaku/scripts/preparar.py texto otaku/videos/<slug>` crea `guion.txt` (y avisa si quedan < 135 palabras).
- **Vía A, conector** (`mcp__ElevenLabs__*`, cárgalo con ToolSearch "elevenlabs speech"): `creative_generate_speech`
  con `voice_id` y `model_id` de `otaku/config.json`, `generations_count: 1` y como `prompt` el texto EXACTO de
  `guion.txt`. Lanza los 5 a la vez. Espera con `creative_get_flow_run_status`; **nunca** repitas la generación
  para reintentar (cobra otra vez). Descarga cada `content_url` con `curl -sSf -o narracion.mp3 "<url>"`.
- **Vía B, clave de API** (secreto de red para api.elevenlabs.io): `otaku/scripts/voz.sh otaku/videos/<slug>`.
- Si ninguna funciona, NO inventes audio ni uses otra voz: deja guiones listos y dilo en el resumen.

## 4 · Revisión y render
- `otaku/scripts/producir.sh <slug> --prueba` (alinea, mezcla y hace `videos/<slug>/hoja.png`). Mira la hoja con Read:
  texto cortado, objetos tapando caras, subtítulos encima de algo importante, planos vacíos. Si `alineacion.txt`
  tiene "AVISO", revisa que `guion.txt` coincida con lo que dice el audio.
- Cuando las 5 hojas estén bien: `otaku/scripts/producir_varios.sh <slug1> … <slug5>` en segundo plano
  (≈ 15-25 min). Cada línea final debe decir `sospechosos: ninguno` y una duración ≥ 45 s.

## 5 · Entrega
- Añade cada video a `otaku/registro.md` (fecha, slug, titular, fuente principal).
- Commit y push a la rama de la sesión (los MP4 no se suben al repositorio: se entregan con SendUserFile).
- Envía cada MP4 con `SendUserFile` (status `proactive`, display `render`) con un pie de una línea con el titular.
- Resumen final corto: los 5 titulares, rutas de los MP4, créditos de ElevenLabs gastados y restantes, y lo que no salió.
