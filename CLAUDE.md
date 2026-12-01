# Notas para Claude

## Videos de noticias y curiosidades de anime
- Son para la página de anime **@Podrias olvidar a tu ex pero jamás esta escena**. Esa es su marca de agua
  (constante `MARCA_ANIME` en `remotion/src/AnimePalitos.tsx`). **No** llevan @CortoYCurioso, que es de otra página.
- Estilo: caricatura tipo palitos (muñeco de cabeza blanca), vertical 1080×1920.
- **No repetir la misma escena**: cada video usa un escenario y acciones distintos según el tema. Escenarios hechos
  (`escena` en la config, `remotion/src/AnimeEscenas.tsx`): `pasillo` (linterna, Sakamoto), `cine` (butaca y palomitas,
  Evangelion), `azotea` (pantalla gigante en la ciudad, puñetazo en cada cambio, One-Punch Man), `cuarto` (monitor CRT,
  contador de visitas, tomo que cae; curiosidades). Alternarlos y crear escenarios nuevos cuando encajen mejor con el anime
  (p. ej. dojo, tren, aula, cocina, estadio).
- Voz: ElevenLabs, "JC - News Broadcaster" (voice_id `4XUsiqPDK4UACIM2BILe`), español latino, modelo eleven_v4, 1 toma.
- Imágenes: arte oficial REAL del anime del que se habla (no redibujado). Fuente accesible desde la nube: AniList
  (`graphql.anilist.co` + `s4.anilist.co`). Crédito pequeño en pantalla.
- Música de fondo baja: 18 % (`VOL_MUSICA` en `AnimePalitos.tsx`). El usuario pidió bajarla del 50 %.
- Contenido: noticias recientes (verificadas en varias fuentes), alternando con curiosidades poco conocidas.
  **Preferir animes muy populares** (One Piece, Jujutsu Kaisen, Demon Slayer, Chainsaw Man, Solo Leveling, Dragon Ball,
  SPY x FAMILY, Dandadan…): el usuario rechazó temas menos llamativos.
- **Las imágenes oficiales deben dominar la pantalla** (el usuario se quejó de "poca imagen del anime"). Formato preferido:
  `crearGaleria` en `remotion/src/AnimeGaleria.tsx` — póster/banner/trío de personajes casi a pantalla completa, un plano
  nuevo cada 2-4 s con transiciones variadas, rótulos grandes, y el muñeco de palitos pequeño en una esquina reaccionando.
  Las imágenes se bajan con `python3 proyectos/anime/imagenes.py <carpeta> <prefijo>:<id_anilist>[:<n_personajes>] …`
  y se escalan 2x con nitidez a `remotion/public/<carpeta>/hd/` (ver comando ffmpeg en el historial: lanczos + unsharp).
  Ejemplos: `remotion/src/anime/noticias2.ts`. No etiquetar una imagen con algo que no muestra (p. ej. un arco con arte de otra película).
- Plantilla: `crearAnime(cfg)` en `remotion/src/AnimeEscenas.tsx` (usa el muñeco y el pasillo de `AnimePalitos.tsx`); cada video se configura en
  `remotion/src/anime/videos.ts` y se registra en `remotion/src/Root.tsx`.

### Flujo para un video nuevo
1. Buscar noticias recientes (o una curiosidad) y verificarlas en 2+ fuentes.
2. Imágenes oficiales: consultar AniList (GraphQL) y bajar portadas/banners a `remotion/public/<carpeta>/img/`.
3. Voz: `creative_generate_speech` (eleven_v4, voz JC, 1 toma, prefijo `[excited]`). Escribir números y siglas
   como se pronuncian ("dos mil veintisiete", "Uan" para ONE). ~85 palabras ≈ 30 s. Bajar el mp3 a la carpeta.
4. Guion `proyectos/anime/<id>.json` con frases [dicho, leído] y `python3 proyectos/anime/alinear.py proyectos/anime/<id>.json`
   (subtítulos alineados con los silencios de la voz + música).
5. Añadir la config en `videos.ts` (`escena`, y por bloque: frase, imagen, nota; opcional `contador` o `modo: 'libro'`), vista previa con stills, y render:
   `npx remotion render src/index.ts <Id> ../proyectos/anime/videos/<Id>.mp4 --browser-executable=<chrome-headless-shell> --crf=18`.
