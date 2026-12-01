# Notas para Claude

## Videos de noticias y curiosidades de anime
- Son para la página de anime **@Podrias olvidar a tu ex pero jamás esta escena**. Esa es su marca de agua
  (constante `MARCA_ANIME` en `remotion/src/SakamotoPalitos.tsx`). **No** llevan @CortoYCurioso, que es de otra página.
- Estilo: caricatura tipo palitos (muñeco de cabeza blanca con linterna en un pasillo oscuro), vertical 1080×1920.
- Voz: ElevenLabs, "JC - News Broadcaster" (voice_id `4XUsiqPDK4UACIM2BILe`), español latino, modelo eleven_v4, 1 toma.
- Imágenes: arte oficial REAL del anime del que se habla (no redibujado). Fuente accesible desde la nube: AniList
  (`graphql.anilist.co` + `s4.anilist.co`). Crédito pequeño en pantalla.
- Música al 50 % constante.
- Contenido: noticias recientes (verificadas en varias fuentes), alternando con curiosidades poco conocidas.
- Plantilla genérica: `remotion/src/AnimePalitos.tsx` (`crearPalitos(cfg)`); cada video se configura en
  `remotion/src/anime/videos.ts` y se registra en `remotion/src/Root.tsx`.

### Flujo para un video nuevo
1. Buscar noticias recientes (o una curiosidad) y verificarlas en 2+ fuentes.
2. Imágenes oficiales: consultar AniList (GraphQL) y bajar portadas/banners a `remotion/public/<carpeta>/img/`.
3. Voz: `creative_generate_speech` (eleven_v4, voz JC, 1 toma, prefijo `[excited]`). Escribir números y siglas
   como se pronuncian ("dos mil veintisiete", "Uan" para ONE). ~85 palabras ≈ 30 s. Bajar el mp3 a la carpeta.
4. Guion `proyectos/anime/<id>.json` con frases [dicho, leído] y `python3 proyectos/anime/alinear.py proyectos/anime/<id>.json`
   (subtítulos alineados con los silencios de la voz + música).
5. Añadir la config en `videos.ts` (cuadro por bloque: frase, imagen, nota), vista previa con stills, y render:
   `npx remotion render src/index.ts <Id> ../proyectos/anime/videos/<Id>.mp4 --browser-executable=<chrome-headless-shell> --crf=18`.
