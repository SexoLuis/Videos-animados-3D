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
- Plantilla: `remotion/src/SakamotoPalitos.tsx` + `proyectos/sakamoto_days/audio_eleven.py`.
