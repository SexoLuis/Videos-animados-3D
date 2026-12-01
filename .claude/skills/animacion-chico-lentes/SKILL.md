---
name: animacion-chico-lentes
description: Estilo de animación "chico lentes" — personajes cartoon de cuerpo entero con contorno negro grueso, colores planos y sombras en planos angulares, animados como títeres vectoriales en Remotion (protagonista de gafas redondas y playera raglán roja, más su reparto original). Usar cuando el usuario pida un video, escena o personaje en "animación chico lentes", "estilo chico lentes" o con "el chico de lentes" y su reparto.
---

# Animación chico lentes

Estilo bautizado por el usuario el 1-dic-2026. Nació de su ilustración de referencia
(`proyectos/personaje/referencia.jpg`): un chico de gafas redondas grandes, pelo negro en picos,
playera raglán roja con panel blanco, pantalón cargo gris holgado y tenis.

## Rasgos del estilo (no romperlos)
- **Contorno negro grueso** (`#111`, 6 px internos + contorno exterior engrosado con un filtro `feMorphology`).
- **Color plano + sombras en planos angulares** (nunca degradados en personajes). Tela con luces y
  sombras en polígonos rectos, dobleces quebrados en los bajos, costuras punteadas.
- **Cara**: ojos grandes (gafas o ojos con iris de color, dos brillos y párpado marcado), boca abierta
  con dientes y lengua, rubor suave, nariz de una línea, sombra del flequillo sobre la frente.
- **Brazos y manos como una sola silueta**: se dibuja el contorno de todas las piezas del brazo y
  luego el relleno, para que no se vean uniones en el codo ni en la muñeca (el usuario lo pidió así).
- **Fondo**: crema `#f3ede2` con trama de puntos y un halo de color suave detrás del personaje.
- **Marca de agua** `@CortoYCurioso` en todo video (ver skill de marca de agua).
- Formato vertical 1080×1920, 30 fps.

## Archivos
| Archivo | Qué es |
|---|---|
| `remotion/src/Personaje.tsx` | El protagonista original, calcado de la referencia (composiciones `Personaje`, `PersonajePose`, `PersonajeCalco`). |
| `remotion/src/Muneco.tsx` | Muñeco configurable: misma estructura, articulaciones y estilo para cualquier personaje. Tipos `Def` (ficha) y `Pose`. |
| `remotion/src/Reparto.tsx` | Fichas del reparto, acciones animadas (`poseAccion`), hoja de personajes (`HojaReparto`) y video de presentación (`Reparto`). |
| `proyectos/personaje/` | Referencia, comparación y prueba animada del protagonista. |
| `proyectos/reparto/` | `hoja_reparto.png` y `presentacion_reparto.mp4`. |

## Reparto
| Ficha | Personaje |
|---|---|
| `PROTAGONISTA` | El chico de lentes (sin nombre propio todavía: preguntar al usuario si hace falta). |
| `INES` | Profe Inés: científica mayor, moño gris con lápiz, gafas rectangulares rojas, bata con credencial. |
| `VALE` | Vale: rizos en coleta alta, aros dorados, chaqueta mostaza con chapas y parche, vaquero roto, tenis de plataforma. |
| `TOMI` | Tomi: grandote, rapado con diseño lateral, auriculares naranjas, sudadera verde con franjas, bermudas cargo. |
| `BRUNO` | Bruno: el hermano pequeño, gorro azul con pompón, pecas, camiseta de rayas, peto vaquero, tirita en la rodilla. |

Nombres y personalidades son propuestas; el usuario puede cambiarlos.

## Cómo usarlo
- **Personaje en escena**: `<Muneco k={FICHA} pose={pose} />` dentro de un `<svg>`; colocar con el
  componente `Situar` de `Reparto.tsx` (escala, suelo, salto, entrada).
- **Gestos disponibles** (`poseAccion`): `saludo`, `salto`, `saltitos`, `puno`, `explica`, `reposo`.
  Una pose es solo números (ángulos de brazo/antebrazo, mano abierta o puño, inclinación de cabeza,
  ojos, boca, mirada, cejas, rebote del pelo), así que se pueden crear gestos nuevos combinándolos.
- **Personaje nuevo**: añadir otra ficha `Def` (piel, complexión, cabeza, cara, ojos, peinado, ropa,
  pantalón, calzado, extras). Si hace falta un peinado o prenda nueva, añadir un `case` en
  `Muneco.tsx` dibujado en las coordenadas de la referencia (887×1577, pose de manos en la cadera).
- **Hablar**: la boca se abre con `pose.boca` (0..1); para sincronizar con narración, derivar `boca`
  de la envolvente del audio o de los tiempos de palabras.

## Render (importante)
Renderizar SIEMPRE con `--concurrency=1`: con varias pestañas en paralelo, Chromium pinta mal el
filtro del contorno exterior en algunos fotogramas (personaje cortado en franjas).

```bash
cd remotion
npx remotion render src/index.ts Reparto salida.mp4 --browser-executable=/opt/pw-browsers/chromium --concurrency=1
npx remotion still src/index.ts HojaReparto hoja.png --browser-executable=/opt/pw-browsers/chromium
```
Revisar siempre una hoja de contacto de varios fotogramas antes de entregar.
