---
name: animacion-chico-lentes
description: Estilo de animación "chico lentes" — personajes cartoon de cuerpo entero con contorno negro grueso, colores planos y sombras en planos angulares, animados como títeres vectoriales en Remotion (el chico de gafas redondas y playera raglán roja, más su reparto original Profe Inés, Vale, Tomi y Bruno). Usar cuando el usuario pida un video, escena o personaje en "animación chico lentes", "estilo chico lentes", "el chico de lentes" o con ese reparto.
---

# Animación chico lentes

Estilo bautizado por el usuario el 1-dic-2026. Nació de su ilustración de referencia
(`recursos/referencia_personaje.jpg`): un chico de gafas redondas grandes, pelo negro en picos,
playera raglán roja con panel blanco, pantalón cargo gris holgado y tenis. Mira también
`recursos/hoja_reparto.jpg` para ver el reparto completo antes de dibujar nada.

Este skill es autocontenido: el código listo para usar está en `codigo/` y los recursos en `recursos/`.

## Rasgos del estilo (no romperlos)
- **Contorno negro grueso** (`#111`, 6 px en líneas internas + contorno exterior engrosado con un filtro `feMorphology`).
- **Color plano + sombras en planos angulares**, nunca degradados en los personajes. La tela lleva
  luces y sombras en polígonos rectos, dobleces quebrados en los bajos y costuras punteadas.
- **Cara**: ojos grandes (gafas, u ojos con iris de color, dos brillos y párpado marcado), boca abierta
  con dientes y lengua, rubor suave, nariz de una línea y sombra del flequillo sobre la frente.
- **Brazos y manos como una sola silueta**: primero el contorno de todas las piezas del brazo y luego
  el relleno, para que NO se vean uniones en el codo ni en la muñeca (el usuario lo pidió así).
- **Mucho detalle** (el usuario lo pidió dos veces): parches, chapas, costuras, remaches, cordones,
  ojales, arrugas en codos y rodillas, mechones sueltos. Un personaje nuevo tiene que llegar a ese nivel.
- **Fondo**: crema `#f3ede2` con trama de puntos y un halo de color suave detrás del personaje.
- **Marca de agua** `@CortoYCurioso` en todo video (skill `marca-de-agua-cortoycurioso`).
- Formato vertical 1080×1920, 30 fps.

## Montaje en un proyecto Remotion
1. Si el repositorio `Videos-animados-3D` ya tiene `remotion/src/Muneco.tsx`, usar esos archivos
   (son la versión viva). Si no, copiar los de este skill:
   ```bash
   SKILL_DIR="<directorio base de este skill>"
   cp "$SKILL_DIR"/codigo/*.tsx <proyecto>/src/
   mkdir -p <proyecto>/public/fuentes
   cp "$SKILL_DIR"/recursos/poppins-latin-800-normal.woff2 <proyecto>/public/fuentes/
   cp "$SKILL_DIR"/recursos/referencia_personaje.jpg <proyecto>/public/referencia_personaje.jpg
   ```
2. Registrar las composiciones en `Root.tsx`:
   ```tsx
   import { Personaje } from './Personaje';
   import { HojaReparto, VideoReparto, DURACION_REPARTO } from './Reparto';
   <Composition id="Personaje" component={Personaje} durationInFrames={240} fps={30} width={1080} height={1920} />
   <Composition id="HojaReparto" component={HojaReparto} durationInFrames={1} fps={30} width={3000} height={1600} />
   <Composition id="Reparto" component={VideoReparto} durationInFrames={DURACION_REPARTO} fps={30} width={1080} height={1920} />
   ```
   Dependencias: `remotion`, `@remotion/cli`, `react`, `react-dom` (Remotion 4).

## Archivos
| Archivo | Qué es |
|---|---|
| `codigo/Personaje.tsx` | El chico de lentes original, calcado de la referencia (prueba animada de 8 s). Props `pose` (pose fija) y `calco` (superpone la referencia para comparar). |
| `codigo/Muneco.tsx` | Muñeco configurable: misma estructura, articulaciones y estilo para cualquier personaje. Tipos `Def` (ficha) y `Pose`. |
| `codigo/Reparto.tsx` | Fichas del reparto, gestos (`poseAccion`), hoja de personajes (`HojaReparto`) y video de presentación (`VideoReparto`). |

## Reparto
| Ficha | Personaje |
|---|---|
| `PROTAGONISTA` | El chico de lentes. Todavía sin nombre propio: preguntar al usuario si hace falta. |
| `INES` | Profe Inés: científica mayor, moño gris con lápiz, gafas rectangulares rojas, labios pintados, bata con credencial, jersey morado, botas. |
| `VALE` | Vale: rizos en coleta alta, aros dorados, chaqueta mostaza con chapas y parche de rayo, camiseta turquesa con estrella, cinturón, vaquero roto, tenis rosas de plataforma. |
| `TOMI` | Tomi: grandote, rapado con diseño lateral, auriculares naranjas, sudadera verde con parche musical y franjas, bermudas cargo con cordón, calcetines altos. |
| `BRUNO` | Bruno: el hermano pequeño, gorro azul con pompón, pecas, ojos azules, camiseta de rayas, peto vaquero con piruleta, tirita en la rodilla. |

Los nombres y personalidades fueron propuestas; el usuario puede cambiarlos.

## Cómo usarlo
- **Personaje en escena**: `<Muneco k={FICHA} pose={pose} />` dentro de un `<svg>`; colocarlo con el
  componente `Situar` de `Reparto.tsx` (escala, línea de suelo, salto, entrada).
- **Gestos** (`poseAccion`): `saludo`, `salto`, `saltitos`, `puno`, `explica`, `reposo`. Una pose son solo
  números (ángulos de brazo y antebrazo, mano abierta o puño, inclinación de cabeza, ojos, boca,
  mirada, cejas, rebote del pelo), así que se pueden crear gestos nuevos combinándolos.
- **Personaje nuevo**: añadir otra ficha `Def` (piel, complexión, cabeza, cara, ojos, peinado, ropa,
  pantalón, calzado, extras). Para un peinado o prenda nueva, añadir un `case` en `Muneco.tsx`
  dibujado en las coordenadas de la referencia (887×1577, pose con las manos en la cadera).
- **Hablar**: la boca se abre con `pose.boca` (0..1); para sincronizar con narración, sacar `boca`
  de la envolvente del audio o de los tiempos de las palabras.

## Render (importante)
Renderizar SIEMPRE con `--concurrency=1`. Con varias pestañas en paralelo, Chromium pinta mal el
filtro del contorno exterior en algunos fotogramas y el personaje sale cortado en franjas.

```bash
npx remotion render src/index.ts Reparto salida.mp4 --concurrency=1
npx remotion still src/index.ts HojaReparto hoja.png
```
(En el entorno en la nube de Claude Code, añadir `--browser-executable=/opt/pw-browsers/chromium`.)

Antes de entregar, revisar una hoja de contacto con varios fotogramas del video.
