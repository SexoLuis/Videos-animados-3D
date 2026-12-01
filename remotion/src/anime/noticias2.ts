// Tanda 2 de noticias de anime (formato galería: imágenes oficiales a pantalla casi completa).
import { crearGaleria } from '../AnimeGaleria';
import tOp from '../../public/onepiece/tiempos.json';
import tJf from '../../public/jumpfesta/tiempos.json';
import tSl from '../../public/sololeveling/tiempos.json';

export const OnePiecePausa = crearGaleria({
  T: tOp, carpeta: 'onepiece', voz: 'voz.mp3', musica: 'musica.wav', color: '#ffd400',
  credito: 'Imágenes: arte oficial de ONE PIECE (Toei Animation) vía AniList',
  planos: [
    { frase: 0, tipo: 'cartel', imgs: ['op_cover'], reac: 'salta' },
    { frase: 1, tipo: 'banner', imgs: ['op_banner'], nota: ['EP. 1180', 'EN PAUSA'], reac: 'senala' },
    { frase: 2, tipo: 'cartel', imgs: ['red_cover'], nota: ['2027', 'REGRESA (SIN FECHA)'] },
    { frase: 2, d: 3.2, tipo: 'trio', imgs: ['op_pj0_luffymonkey', 'op_pj1_zorororonoa', 'op_pj2_sanji'] },
    { frase: 3, tipo: 'cartel', imgs: ['op_cover'], pos: '50% 20%', nota: ['ARCO DE ELBAF', 'A MITAD DEL ARCO'], reac: 'susto' },
    { frase: 3, d: 2.7, tipo: 'banner', imgs: ['stampede_banner'] },
    { frase: 4, tipo: 'trio', imgs: ['op_pj4_nami', 'op_pj3_robinnico', 'op_pj5_choppertonyton'], nota: ['26 EPISODIOS', 'MÁXIMO POR AÑO'] },
    { frase: 5, tipo: 'banner', imgs: ['red_banner'], nota: ['20 DIC', 'JUMP FESTA'], reac: 'salta' },
    { frase: 5, d: 3.2, tipo: 'trio', imgs: ['op_pj6_usopp', 'op_pj0_luffymonkey', 'op_pj7_brook'], nota: ['50 MIN', 'LOS 10 SOMBRERO DE PAJA'] },
    { frase: 5, d: 6.4, tipo: 'cartel', imgs: ['op_cover'], pos: '50% 60%', reac: 'senala' },
    { frase: 6, tipo: 'final', imgs: ['op_cover', 'red_cover', 'stampede_cover'] },
  ],
});

export const JumpFesta2027 = crearGaleria({
  T: tJf, carpeta: 'jumpfesta', voz: 'voz.mp3', musica: 'musica.wav', color: '#ff8a00',
  credito: 'Imágenes: arte oficial de cada serie (Shueisha / estudios) vía AniList',
  planos: [
    { frase: 0, tipo: 'trio', imgs: ['jjk_cover', 'ds_cover', 'csm_cover'], reac: 'salta' },
    { frase: 1, tipo: 'banner', imgs: ['ds_banner'], nota: ['19 Y 20 DIC', 'JUMP FESTA · JAPÓN'] },
    { frase: 1, d: 3.6, tipo: 'banner', imgs: ['jjk1_banner'], nota: ['EN VIVO', 'SE ESPERA TRANSMISIÓN MUNDIAL'], reac: 'senala' },
    { frase: 2, tipo: 'cartel', imgs: ['jjk_cover'], nota: ['JUJUTSU KAISEN'] },
    { frase: 2, d: 2.6, tipo: 'cartel', imgs: ['ds_cover'], nota: ['DEMON SLAYER'] },
    { frase: 2, d: 3.5, tipo: 'cartel', imgs: ['csm_cover'], nota: ['CHAINSAW MAN'], reac: 'salta' },
    { frase: 3, tipo: 'trio', imgs: ['spy_cover', 'dan_cover', 'hq_cover'] },
    { frase: 3, d: 2.9, tipo: 'cartel', imgs: ['mha_cover'], nota: ['MY HERO ACADEMIA'] },
    { frase: 4, tipo: 'cartel', imgs: ['dsic2_cover'], nota: ['CASTILLO INFINITO 2', 'NO ANTES DE 2027'], reac: 'susto' },
    { frase: 4, d: 3.4, tipo: 'trio', imgs: ['ds_pj0_tanjiroukamado', 'ds_pj2_nezukokamado', 'ds_pj1_inosukehashibi'] },
    { frase: 5, tipo: 'cartel', imgs: ['csmasesinos_cover'], nota: ['ARCO DE ASESINOS', 'EN PRODUCCIÓN · MAPPA'], reac: 'salta' },
    { frase: 5, d: 2.3, tipo: 'trio', imgs: ['csm_pj1_denji', 'csm_pj0_makima', 'csm_pj2_power'] },
    { frase: 6, tipo: 'final', imgs: ['jjk_cover', 'dsic2_cover', 'csmasesinos_cover'] },
  ],
});

export const SoloLevelingT3 = crearGaleria({
  T: tSl, carpeta: 'sololeveling', voz: 'voz.mp3', musica: 'musica.wav', color: '#4db8ff',
  credito: 'Imágenes: arte oficial de Solo Leveling (A-1 Pictures) vía AniList',
  planos: [
    { frase: 0, tipo: 'cartel', imgs: ['sl1_cover'], reac: 'salta' },
    { frase: 1, tipo: 'banner', imgs: ['sl2_banner'], nota: ['TEMPORADA 3', 'CONFIRMADA'], reac: 'salta' },
    { frase: 2, tipo: 'trio', imgs: ['sl1_pj0_jinuseong', 'sl1_pj2_igris', 'sl1_pj1_haeincha'], nota: ['D&C MEDIA', 'INFORME A INVERSIONISTAS'] },
    { frase: 2, d: 4.4, tipo: 'cartel', imgs: ['sl2_cover'], nota: ['2027 – 2028', 'ESTRENO ESTIMADO'] },
    { frase: 3, tipo: 'cartel', imgs: ['film_cover'], nota: ['PELÍCULA', 'BEYOND THE SYSTEM'], reac: 'senala' },
    { frase: 4, tipo: 'banner', imgs: ['sl1_banner'], nota: ['A-1 PICTURES', 'TRAS LA TEMPORADA 2'] },
    { frase: 4, d: 2.4, tipo: 'trio', imgs: ['sl1_pj3_juhuilee', 'sl1_pj4_jinaseong', 'sl1_pj5_geonhuigo'] },
    { frase: 5, tipo: 'cartel', imgs: ['film_cover'], pos: '50% 70%', nota: ['SIN FECHA', 'YA HAY PÓSTER Y TEASER'], reac: 'susto' },
    { frase: 6, tipo: 'final', imgs: ['film_cover', 'sl2_cover', 'sl1_cover'] },
  ],
});
