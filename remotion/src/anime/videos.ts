// Videos de la página de anime (estilo palitos). Cada uno: tiempos (proyectos/anime/alinear.py) + cuadros.
import { crearAnime } from '../AnimeEscenas';
import tEva from '../../public/evangelion/tiempos.json';
import tOpmN from '../../public/opm/tiempos_noticia.json';
import tOpmC from '../../public/opm/tiempos_curiosidad.json';

export const EvaNetflix = crearAnime({
  escena: 'cine',
  T: tEva, carpeta: 'evangelion', voz: 'voz.mp3', musica: 'musica.wav',
  credito: 'Imágenes: arte oficial de Evangelion (khara) vía AniList',
  est: [
    { frase: 0, img: 'img/e1_banner.jpg', ancho: true, pos: '50% 30%' },
    { frase: 2, img: 'img/e4_poster.jpg', nota: ['18 DIC', 'NETFLIX'] },
    { frase: 3, img: 'img/e3_poster.png', nota: ['1.11 · 2.22', '3.33'] },
    { frase: 4, img: 'img/e4_banner.jpg', ancho: true, pos: '60% 50%', nota: ['3.0+1.01', 'EL FINAL'] },
    { frase: 5, img: 'img/e2_banner.jpg', ancho: true, pos: '50% 40%', nota: ['+ SERIE', 'Y THE END'] },
    { frase: 7, img: 'img/e1_poster.jpg' },
  ],
  luzFrase: 1, finFrase: 7, sorpresas: [1, 4], sobresaltos: [[4, 0]], sombra: null,
});

export const OpmNoticia = crearAnime({
  escena: 'azotea',
  T: tOpmN, carpeta: 'opm', voz: 'voz_noticia.mp3', musica: 'musica_noticia.wav',
  credito: 'Imágenes: arte oficial de One-Punch Man vía AniList',
  est: [
    { frase: 0, img: 'img/s1_banner.jpg', ancho: true, pos: '50% 25%' },
    { frase: 2, img: 'img/s3p2_poster.png', nota: ['9 ENE 2027', 'JAPÓN'] },
    { frase: 3, img: 'img/s3_banner.jpg', ancho: true, pos: '50% 40%', nota: ['SAITAMA', 'VS GAROU'] },
    { frase: 5, img: 'img/s1_poster.jpg', nota: ['OPENING', 'JAM PROJECT'] },
    { frase: 6, img: 'img/s3_poster.jpg', nota: ['NUEVO CAST', 'PSYKOS · UGLY'] },
    { frase: 7, img: 'img/s3p2_poster.png' },
  ],
  luzFrase: 1, finFrase: 7, sorpresas: [1], sobresaltos: [[4, 0]], sombra: [3, 5],
});

export const OpmCuriosidad = crearAnime({
  escena: 'cuarto', etiqueta: 'CURIOSIDADES ANIME',
  T: tOpmC, carpeta: 'opm', voz: 'voz_curiosidad.mp3', musica: 'musica_curiosidad.wav',
  credito: 'Imágenes: arte oficial de One-Punch Man (ONE / Yusuke Murata) vía AniList',
  est: [
    { frase: 0, img: 'img/s1_banner.jpg', ancho: true, pos: '50% 25%' },
    { frase: 1, img: 'img/web_poster.jpg', nota: ['2009', 'WEBCÓMIC DE ONE'] },
    { frase: 3, img: 'img/web_banner.jpg', ancho: true, pos: '50% 30%', nota: ['8 MILLONES', 'DE VISITAS'], contador: 7900000 },
    { frase: 4, img: 'img/manga_poster.jpg', nota: ['Y. MURATA', 'EYESHIELD 21'], modo: 'libro' },
    { frase: 5, img: 'img/manga_banner.jpg', ancho: true, pos: '50% 40%', nota: ['JUNIO', '2012'] },
    { frase: 6, img: 'img/web_poster.jpg', nota: ['SIGUE', 'EN LÍNEA'] },
    { frase: 7, img: 'img/s1_poster.jpg' },
  ],
  luzFrase: 0, finFrase: 7, sorpresas: [0, 4], sobresaltos: [[4, 0]], sombra: null,
});
