---
name: videos-diarios
description: Produce los videos diarios de @CortoYCurioso (curiosidades del cuerpo humano, estilo barbudo cartoon) de principio a fin — elige temas del día, escribe el guion, genera la voz con ElevenLabs, anima en Remotion con la fábrica del repo, sincroniza subtítulos y entrega los MP4. Usar cuando una tarea programada o el usuario pida "los videos de hoy" o "/videos-diarios".
---

# Videos diarios de @CortoYCurioso

Tú haces TODO: temas, guion, escenas, animación y montaje. ElevenLabs solo pone la voz.
Por defecto: **3 videos SIEMPRE** (regla del usuario, 29-dic-2026: «deben ser 3 videos siempre»; manda sobre cualquier texto anterior que diga 2, incluido el punto 3 del encargo de la rutina), tema **cuerpo humano**, estilo **barbudo cartoon** (skill `estilo-barbudo-cartoon`,
más la skill `marca-de-agua-cortoycurioso`). Lee las dos skills antes de empezar si están disponibles.

El video de referencia (plantilla a imitar) es `fabrica/video/src/videos/2026-11-28-sueno-despues-de-comer/Video.tsx`.
La biblioteca está en `fabrica/video/src/lib/`: `base.tsx` (cámara, fondos, subtítulos, marca, plantilla `Video`),
`Barbudo.tsx` (el barbudo y sus expresiones), `Reparto.tsx` (el resto del reparto), `Cuerpo.tsx` (cerebro operador,
estómago, corazón, pulmones, intestino, mensajeros, rayos, ojitos), `Escenarios.tsx` (comedor, recámara, sala de
control, ventana, reloj, platos) y `Utileria.tsx` (Bacteria, Gas, Hormona con accesorios —gorro, corona, capa, casco,
lentes, moño—, Corazon/Corazones, Cifra para números grandes, BurbujaSueno, Cobija, CamaPareja y Nieve) y `Nadador.tsx`
(espermatozoide caricatura con gorro de natación/googles y hélice de ADN).
`Invierno.tsx` tiene escenarios con mucho detalle (pedido del usuario el 2-dic-2026: "todas las escenas más detalladas"):
NocheNevada, CalleNavidad, CasaNevada, Sala + Sillon, Consultorio, TejidoCuerpo (interior del cuerpo con vasos y células),
Posada, Playa y utilería (Vaho, Carambanos, Pino, MunecoNieve, Farol, Corona, LucesNavidad, Farolito, Pinata, Nochebuena, OllaPonche).
`Escenas2.tsx`: Bano, Parque, SalaTomografia, Aula (pizarrón), Lab3D + Bacilo, Gardnerella, PlacaPetri, Robot, Esqueleto,
Balanza, Grasita, Musculito, Columna, CorteTomografia, RayoDolor, Lupa e Icono (íconos de sistemas del cuerpo).
`Piezas.tsx`: Pers (persona con piernas, para que nadie quede como busto flotante), Piernas, Tubo, Celular, Flama, Gotita, BebeEnvuelto, Flechota, HojaCal, Tarj y Mosquito.
`Una.tsx`: DedoArriba, DedoCorte (corte del dedo con matriz), Mancha, Celu (queratinocito) y FabricaUna.
`Oido.tsx`: OidoCorte (oído medio con trompa de Eustaquio), TimpanoFrente, TrompaCerca, CabezaOidoNariz, Airito (molécula de aire), Cabina, Avion, Cielo y Aeropuerto.
`Comezon.tsx`: Durazno (metáfora del trasero, con carita), Rollo, Jabon, Toallitas, Perfume, Prohibido, Oxiuro, HuevoO y PielBarrera (muro de la piel que se rompe, con nervio).
`Reflujo.tsx`: EstEso (esófago, esfínter y estómago que gira y el ácido se queda abajo), Acidito, ParedMoco, Pavo, Tamal, Crono, CamaLado (se inclina), Refri y Ambulancia.
`Espuma.tsx`: Espumita (montón de burbujas), Chorro, Tarro, Proteina (corona VIP), RinonReal (riñón en corte), Filtro (barrera del riñón), Tazon, Frasco, Limpiador, Coladera y Cafetera.
`Ojo.tsx`: OjoReal (ojo en corte, con `aplasta` y `chispas`), Lucecitas, Fosfenos, Foco, Puno, Celulita/Retinita (conos y bastones) y CorneaLado.
`Cafe.tsx`: Taza (personaje; `alarma`, `descaf`, `patas`), Timbre, PuertaColon, BarrigaReal (esófago, estómago y colon), CelulaG, Gastrina, Cafeina, GraficaColon, Bascula y Casco.
`Voz.tsx`: PlieguesArriba (cuerdas vocales vistas desde arriba, horizontales y con anillo azul: no ponerlas verticales ni rosas, se malinterpretan), TopesCorte (pliegues con cara que chocan), GargantaLado, Micro, NotaM, PantallaKaraoke, PuertaVieja y Ratonera.
`Pelo.tsx`: Pelin (pelito con casco, maleta, lentes o mazo), Arbusto (maceta = metáfora del vello íntimo; `corte`, `trenzas`, `espuma`, `pelon`), Folic (folículo como fábrica, con `reloj`, `apaga`, `suelta`), MatrizCel, Regla (cm), RastrilloG, PieCorte (roce) y Melena (pelo largo detrás de una Persona).
`Saliva.tsx`: Baba (hilo que se estira), Charco, Almohada, Tumbado (cabeza dormida de lado con baba; con `rot` negativo el cuerpo va a la DERECHA), CabezaCorteS (perfil en corte que gira: 90 = boca arriba, -90 = boca abajo; `glandulas`, `moco`, `cierra`), Botella, Grifo y Planeta (la gravedad).
`Calambre.tsx`: PiernaReal (pierna de lado en corte: hueso, gemelo, tendón y nervio; `pie`, `t`, `corte`, `hincha`, `rojo`, `pulso`; `r={-90}` = acostada), Nudo, Pastilla (`falsa`, `guantes`), Fantasma, Ficha (rueda de sospechosos) y CamaFrente.
`Trono.tsx`: SentadoTaza (alguien sentado en el excusado; `oro`), CelMano, Cojincito (almohadilla de venas, `hincha`), CanalCorte, Asiento (taza desde arriba), Manometro, CoronaR, Telarana y PuertaB. En CanalCorte usar los cojines cuadrados con borlas: con óvalos lisos se malinterpreta.
`Pigmento.tsx`: Globito (glóbulo rojo; `viejo` = jubilado, `casco`, `caja`, `gasta`, `brazo`), Moleculin (pigmento de cuatro anillos; `artista`), HigadoReal, Macro (macrófago mecánico), OllaC, GorroChef, Betabel, Espinaca, Cubeta, Barra, Caballete y Campana.
`Caracol.tsx`: CaracolReal (cóclea), CelPelo (célula ciliada; `dobla`, `aplasta`, `muerta`), Membrana, Bocina, Bota, TaponP, Perilla, Onditas, OrejaG, Barras, Sonometro y Regadera.
`Toronja.tsx`: Toronja (fruta con cara = metáfora de los senos; `bolita`, `hoyo`, `gota`, `acc`, `brazos`), BrasierCuna, CorteToronja (glándulas, conductos y grasa con `brilla`), Brote (maceta que crece), Bomba, Copiadora, ManoG, PieG, Calcetin, Cojin y Tienda.
`Lagrima.tsx`: Lagri (lágrima con cara y accesorios), Chorritos (llanto sobre la cara de una Persona), OjoMacro (ojo enorme con puntos lagrimales), CaraDrenaje (cara en corte: ojo → saco → conducto → nariz; `llena`, `tapado`), Caverna (nariz por dentro), MocoP (`agua`), Tapon, TeleA y PanueloA.
`Fontaneria.tsx`: PelvisReal (corte de lado: vejiga, próstata, pubis, uretra con su curva y el músculo que la abraza; el tubo sale del cuadro, sin genitales; `nivel`, `aprieta`, `flojo`, `charco`), puntoU (posición dentro del tubo), Ultima (gota amarilla; `acc`, `brazo`), Calzon (bóxer con cara, `mancha`), VejigaP, MusculoP (`pose` flojo/fuerte), Sifon, Cierre, ZapatoP, Manguera (`corte`) y Elevador.
`Chispa.tsx`: Elec (electrón; `acc`, `brazos`), RayoZ (rayo entre dos puntos), Chispota, Silueta (cuerpo que se llena de `n` electrones), AlfombraC, ZapatillaC, TejidoS, Agua (molécula, `taxi`), Voltimetro, ManoL (mano de lado; `saluda` = abierta), ManijaP, DedoNervio (yema en corte, `prende`), LlaveP (`capa`), CremaT, BombaG y Puertota.
`Folicu.tsx`: Hoyito (corte de piel con un folículo; `irrita`, `abre`, `bulto`, `pus`, `largo`, `dobla`), GranoP (granito con cara), Pantalon (`aprieta`, `floja`), SillaO (`hunde`), Leuco (defensa con casco; `arma`) y DuraznoA (durazno que se aplasta con `ap`).
`Recalentado.tsx`: ArrozP, PapaP, PastaP (comida con cara; `frio`), CadenaG (cadenas de almidón que se ordenan con `k`), Nudo (almidón apretado; `lentes`, `maleta`, `vapor`), EnzimaT (enzima-tijera; `rota`), MicroO, Topper y Barritas.
`Ovulo.tsx`: OvuloP (óvulo con corona de células; `maleta`, `sombrero`, `corre`), OvarioR (ovario en corte; `suelta`), OvarioP (de pie; `flores`, `mono`), HipofisisR (hipotálamo, tallo e hipófisis), Pulsos (trazo de n pulsos), BotonPausa, Silueta (ruta cabeza → ovario), PruebaE, LineaDias, ParadaBus y MaletaO.
`Moreton.tsx`: MoretonP (moretón con cara; `c` MORADO/VERDE/AMARILLO, `maleta`), BrazoM, PielP (piel con libreta), MesitaM (buró villano), EsquinaCama, PuertaM, PiernaL, CapRoto (capilar que se rompe), CorteM (corte de piel con `epi`, `grasa`, `hunde`, `sangre`), PlaquetaP (`floja`), EstrellaD, Escoba y CascoO.
`Montana.tsx`: Feria + EnVia (montaña rusa con el cerebro en un carrito; `x` = posición en la vía), GraficaB (curva que sube y se desploma), NubeL, MochilaE (estrés), Mascara, OllaP (alivio, `k` vapor), BocinaP, NotaR, CorazonR (`roto`), GlobitoD y CabezaL (cabecitas para encuestas «4 de 10»).
`Labio.tsx`: LabiosP (labios con cara; `seco`, `moja`, `rojo`, `lengua` −1..1, `herida`, `pellejo`, `lentes`), CaraLabios (macro nariz-barbilla), LenguaP (lengua mayordomo; `charola`, `maleta`), CorteLab (corte de piel por franjas; `epi`, `glandula`), VientoP (aire ladrón), BalsamoP (`spf`), CronoL, FresaL, PerfumeL, ProhibeL, CirculoV (círculo vicioso de 4 pasos), PuertaSalida y PanL.
`Viaje.tsx`: IntP (intestino personaje; `acc` gorro/sombrero, `brazos`, `lentes`, `camina`), PiedraP (popó-piedra), BotellaA (`nivel`), ManzanaP, PapayaP, PapasP, CaracolV (carga a children), MaletaV (abierta; children salen de adentro), CalzonV, CepilloV, SobreV (`no`), BanoFeo (excusado villano) y Candado.
`Parpado.tsx`: OjoParp (ojo macro con párpados; `cierra`, `brinca`, `anillo` = músculo orbicular a la vista, `seco`), AnilloP (orbicular personaje en forma de dona; `aprieta`, `chispas`, `acc` casco/gorro/fiesta), FibrasMac (`on` = fibras que se disparan), TicP (rayitos en la cara de una Persona; `en` ojo/cachete/boca), Sismo, AnilloJoya, BolaCristal y PantallaC.
`Balonazo.tsx`: BalonP (balón villano; `fuego`), TorsoMapa (torso en corte: columna, riñones y los «gemelos» que bajan con `baja` 0-1 estirando sus nervios; `alarma`, `panza`), CableG, MedulaT (dos cables a la misma puerta de la médula), TelefonoP, HieloP (`toalla`), Barquito (tormenta; children), Carrete, Enchufe, Contacto, CubetaB, DolorMetro (medidor 0-1), SobreDir y BebePanza (bebé en el útero).
`Obra.tsx`: FibrasO (fibras del músculo; `rompe`, `repara`, `gordas`, `agua`), BrazoPesa (brazo en corte con bíceps y mancuerna; `dobla` 0-0.8), BicepP (músculo personaje; `hincha`, `casco`, `curitas`), AlbanilP (célula albañil; `tool`), CascoO, Cono, Valla, Andamio, LacticoP (`halo`, `maleta`), CurvaDolor (gráfica por días), FrascoO (`oscuro`), RefrescoO, BarraP, Fuegos, EscaleraO, Pancarta, Mazo y BarraDolor.
`Brindis.tsx`: VasoG (vasopresina = guardia del agua; `borracho`, `duerme`, `brazos`), Presa (`abre`), Aguita, TuboCol (túbulo del riñón con canales; `guarda` 0-1), VejigaR (vejiga en corte; `nivel`, `hincha`, `sello`), SelloL (`rompe`), PasitaP (`seca`), VasoA (`capa`), VeloB (velocímetro) y Caseta.
`Picante.tsx`: SensorP (sensor TRPV1; `alarma`, `lentes`, `gorro`, `brazos`), BocaMacro (boca abierta; `rojo`, children sobre la lengua), CuerpoRuta (silueta con tubo digestivo; `arriba`, `abajo`, `t`), PuertaSal (última puerta; `abre`), TrenC (children = polizón; `vel`), TermoP, CascoB, CajaAl (`on`) y Fichaje.
`Escoba.tsx`: Toxi (basura tóxica con picos), EnzimaE (enzima barrendera; `rota`, `barre`), EscobaP, HeliceE (ADN; `marca`), VasoAbre (vaso de la piel que se ensancha; `d`), FoquitoN y SerieN (Navidad), GloboT (planeta con el este de Asia; `k`), EsofagoR (`dano`), CuentaH (nota de la cuenta), BoteB (`llena`) y PastiP (`brocha`).
`Roce.tsx`: PiernasG (piernas enormes de frente; `rojo`, `short` corto/largo/no, `chispas`, `caras`; el rojo va siempre en el muslo, por debajo del short), PielPiel (dos pieles que se frotan; `tela`, `sudor`, `gasta`), LijaP, SudorP, VaselinaP (`tapa`), ShortP, ToallaR, CamisetaS, Desierto, PiernasV (vaquero) y SombreroV.
`Aire.tsx`: CuevaR (cuevita en corte, metáfora de la zona íntima; `aprieta`, `brilla`; children adentro) + posCueva (ruta del aire), CuevaP (`estira`), SalonYoga, YogaVela (`sube`), YogaPerro, Loto, DosRutas, HamacaS (suelo pélvico entre los huesos; `floja`, `brinco`, `gotea`), TrompetaP (`toca`), Escenario y Soplo.
`Forro.tsx`: AbdomenR (torso en corte con órganos y peritoneo; `rebota`, `irrita`, `forro`, `lleno`), TelitaP (`tira`, `placa`, `manos`), CorteForro (piel → grasa → músculo → peritoneo; `frota`, `irrita`), PiernasC (piernas que corren), AbrigoF (`abre`), JugoP (`cubos`), Alfiler, Rueda (fila de identificación), InclinaF (`k`), Manaza y PistaC.
`Trasplante.tsx`: Quirofano (`noche`), Cirujano (cualquier Rasgos con gorro y cubrebocas; `tapa`), RacimoO (cuatro órganos en bloque; `enfermo`, `sin`, `brilla`), VientreT (torso en corte; `viejos`, `nuevos`, `propio`, `salida`), PancreasP, IntDelg (intestino delgado), HieleraT (`corre`), SueroN, VenaT (`coagulo`), BultoT, Costura, TunelInt, CamaritaP, Uvas y CorazonD (donante).
`Olfato.tsx`: NarizP (nariz personaje; `brazos` abraza/para/cartas/arriba, `lentes`, `patas`), NubeO (gas con cara; `acc` corona/antifaz/maleta/pantuflas), CaraOlor (perfil en corte: nariz → células del olfato → bulbo → cerebro; `k` 0-1), GuardiaA (el asco, guardia; `alto`), PanalP, EtiquetaO, RosaP, CajaSorpresa (`abre`), CadenaO, ArcoDet y CartaN.
`Acelera.tsx`: CocheC + CarreteraC (el cerebro al volante; `vel`, `fuego`), PedalG (freno/acelerador; `pisa`, `chicle`), GabaP (`medita`), GlutaP (`triste`), Tarima, SinapsisA (`tipo`, `on`), SubeBaja (`k`), CurvaAns (24 h; `t`), ManosS, ElefanteV y CelGraba (celular que graba a children).
`Espera.tsx`: BolsaR (final del intestino en corte; `llena`, `relaja`, `alarma`, `cierra`; children = contenido), CampanaS (sensor-campana; `on`), PedidoA (celular gigante con la app del pedido; `t`), CajaP (paquete) y ChatV (chat que queda en visto; `t`, `visto`).
`Helado.tsx`: HeladoP (cono con cara; `guantes`, `muerde`, `lentes`, `brazos`), CerebroHielo (`rompe`), CabezaFrio (cabeza en corte con cerebro, paladar y trigémino; `frio`, `nervio`, `frente`, `helado`), BovedaP (paladar como techo; `d`, `frio`, `piso`), VasitoP (vaso; `d` −1..1, `escarcha`), NervioT (`despierta`), CaraRamas (sobre una Persona), CasaT (techo que se queja; `queja`) y Conmutador (`on` frente/paladar).
`Punzada.tsx`: PelvisLado (corte de lado: vejiga, útero, final del intestino y suelo pélvico; `aprieta`, `resalta`), SarcoP (actina y miosina; `k`), SiluetaRayo (`t`), RayoG (rayo con cara; `alas`, `lentes`), TinaB (tina; children = quien se baña), PedestalE, PalomaE, MuroP (`rompe`) y CinturonM (músculo que aprieta la puerta; va sobre PuertaSal).
`Tinta.tsx`: MelaP (melanocito = fabriquita de tinta; `grita`, `nivel`; violeta a propósito: en café se malinterpreta), CorteTinta (corte de piel con melanocitos; `tinta`, `irrita`, `gruesa`, `suelta`), AxilaM, SombraM (encima de PiernasG), CuelloP (`oscura`), EsponjaP, MugreP, LimonP, BicarbP, FrascoT (`derrama`), AzucarP, CeldaIns (célula con cerradura) y GlucoM.
`Concentrado.tsx`: MuestraP (frasco de laboratorio; `c` color, `mol`, `brilla`), TeP (`carga`), VitaB (`lentes`, `maleta`), AlcanciaA (cochinito de agua; `llena`) y BandaR (banda de reciclaje; `izq`, `der`).
`Tropa.tsx`: NeutroP (neutrófilo-soldado; `brazos` saluda/firme/arriba/carga, `caido`, `sinCasco`, `marcha`, `tinte`), VirusV (`lentes`, `brazos`), EnzimaV (enzima con hierro; `verde` 0-1), AntibioP (`espada`, `golpe`, `capa`), LapidaT, VelaT, BanderaT y CascoT. MocoP acepta `c0` (color base).
`Tigre.tsx`: TigreP (estrés hecho tigre; `pose` sentado/ataca/asoma, `acc` corbata/deuda/casco/maleta, `ruge`), CortiP (cortisol con sirena; `on`, `brazos`), DeseoP (corazón con llama; `apaga` 0-1), Suprarrenal (encima de RinonReal), AlarmaT, BarreraT (`baja`), CerilloT (`prende`) y FrascoM.
`Panza.tsx`: PanzaM (panza enorme con cara; `k` la infla, `agua`, `gas`, `abre` = botón abierto), TejidoH (células con agua en medio; `k`), GloboP, SalP (salero), BotonB, PantsR (pantalón de resorte; `capa`) y CurvaP (curva de progesterona; `t`).
`Dedos.tsx`: ManoD (mano con caritas en los dedos; `tono`, `k`, `dobla`, `curitas`, `largo` de la manga), VasoM (arteriola en corte; `cierra`, `o2`, `vel`), DedoV (dedo en corte), LlaveR (volante de la sangre; `cierra`), GuanteP, PalanganaP (`hierve`), O2P, SiluetaC (calor al centro; `k`), HormigaD y BufandaD.
Los componentes de plano se llaman siempre `P1`, `P2`…: `hoja_todos.sh` los busca por esa letra. Nunca renombrar con sed sobre `Q`: rompe las curvas de los `path`.
**Estilo v6 (13-dic-2026, pedido del usuario para los guiones que él manda):** envolver el `Componente` en `<Realce>` (de `lib/Reparto.tsx`:
más brillo, sombra y contorno en el reparto) y `<Caricatura>` (de `lib/Histologia.tsx`), y contar las explicaciones de «dentro del cuerpo»
como láminas caricaturescas con las piezas de `lib/Histologia.tsx` (CortePiel, MacrofagoR, TintaR, VasoLinfatico, GanglioR, Callout,
Impacto…): fondo gris con cuadrícula, contorno de tinta grueso, sombras de corte, brillos y etiquetas con línea guía, **sin «FIG.»**.
Referencia: `videos/2026-12-12-tatuaje-defensas/Video.tsx`.
## LOS TRES VIDEOS DIARIOS VAN CON EXPLICACIÓN DETALLADA (regla del usuario, 17-dic-2026; obligatoria)
Los **3** videos de cada día (no solo uno) llevan la explicación con nivel «superrealista pero cartoon» desde la primera
versión, sin esperar a que el usuario la pida. Referencias: `videos/2026-12-17-moscas-volantes` (v2: `OjoReal`,
`MallaColageno`, `RetinaCapas`) y `videos/2026-12-17-nervios-bano` (v2: `CuerpoX`, `NervioCable`, `CerebroLado`,
`ParedColon`, `Colon` con haustras, `Velocimetro`). Cada plano de la explicación debe tener:
- **Anatomía real con capas y partes nombradas**: órganos en corte con sus estructuras (p. ej. ojo: córnea, iris, cuerpo
  ciliar, cristalino, vítreo, retina con vasos y mácula, nervio óptico; colon: mucosa con criptas, submucosa con vasos,
  músculo circular y longitudinal), y **zoom hasta el nivel celular o molecular** (células, receptores, fibras,
  moléculas: agua, péptidos, neurotransmisores) cuando el guion lo menciona.
- **Volumen**: degradados (`radialGradient`/`linearGradient`), brillos especulares, sombra proyectada con desenfoque,
  halos de luz en lo que se activa, contorno de tinta y caritas pequeñas.
- **Datos reales a la vista**: 2-4 etiquetas `Callout` por lámina (nombres anatómicos, cifras verificadas como
  «99 % agua» o «41 aminoácidos»), gráficas con ejes, comparaciones lado a lado (normal vs. problema, joven vs. mayor),
  velocímetros o contadores. Todo dato extra se verifica y su URL va a `fuentes.md`.
- **Movimiento con sentido**: pulsos que recorren nervios, moléculas que viajan y se acoplan a receptores, ondas de
  contracción, cosas que se amontonan, se derriten o se encogen; zoom extremo cada vez que se «entra» a otra escala.
- **Encuadre seguro**: la cámara es `translate(540,960) scale(s) translate(-cx,-cy)`, así que en pantalla
  y = 960 + (y_mundo − cy)·s. Nada importante arriba de y≈440 (subtítulos) ni abajo de y≈1700 (marca); las etiquetas
  `Callout` escriben hacia el lado de `tx` respecto a `x`, así que se verifica que el texto no se corte en los bordes.
- Antes del render final, genera una **hoja de contacto solo de la explicación** (`node stills.mjs` con fotogramas de
  esos planos) y revísala además de la hoja normal.

**Explicaciones del cuerpo con láminas vivas (pedido del usuario, 19-dic-2026; demo en `src/videos/demo-anatomia/`):**
El usuario eligió escenas más realistas, con más movimiento y zoom de verdad, y un estilo de lámina documental, y luego pidió
**colores vivos y caritas**. Usa `lib/Anatomia.tsx`:
- `PielReal`: corte de piel por capas.
- `CapilarReal`: capilar con glóbulos y leucocito.
- `CelulaReal`: célula con organelos.
- `LaminaDoc`: fondo documental (petroleo, vino, noche o ambar).
- `Escala`: rótulo de escala (5 cm → 1 mm → 100 µm…).
- `GloboRojo` y `Carita`: piezas con cara.
- `camViaje(f, claves)`: zoom continuo con interpolación logarítmica (viaje brazo → piel → capilar → célula).

Las caritas están activas por defecto (`caras`). Pon las etiquetas con `Callout` en coordenadas de pantalla y usa destellos
suaves entre escalas.

**Reparto con más vida y variedad (pedido del usuario, 19-dic-2026; demo en `src/videos/demo-personajes/`):**
- Los personajes **respiran solos** (`respira`, activo por defecto). Para que el cuerpo se mueva, pasa `mov` a `<Persona>`:
  `salto(f, ini, alto)` (se aplasta antes, se estira al subir y rebota al caer, y el pelo se queda atrás),
  `susto(f, ini)` (se estira de golpe y el pelo sale disparado), `rebote(f, vel, fuerza)` (para caminar o asentir).
  Se combinan con `mezclaMov(...)`. Pon una sombra elíptica en el piso cuando salten.
- **Poses listas**: `{...pose('saluda'|'celebra'|'jarras'|'piensa'|'encoge'|'pulgar'|'ok'|'paz'|'señala'|'cruzados', f)}`.
  Las manos nuevas son 'pulgar', 'paz' y 'ok'. Úsalas en vez de dejar los brazos colgando.
- **Variedad**:
  - peinados 'rizos', 'trenzas', 'largo' y 'rapado';
  - `complexion` 'flaco', 'robusto' o 'fuerte';
  - `barbaForma` 'completa', 'candado' o 'sombra';
  - `bigoteForma` 'charro' o 'lapiz';
  - `lentesForma` 'sol' o 'gato'.
- **Reparto nuevo** en `REPARTO`:
  - Mariana: piel oscura, rizos y chamarra.
  - Ximena: trenzas, pecas y lentes de gato.
  - Don Beto: calvo, barba y robusto.
  - Memo: flaco, pelo largo rubio, lentes de sol y candado.
  - Toño: fuerte, rapado, bigote charro y tirantes rojos.
- **Más reparto (2.ª tanda)**:
  - Doña Chela: piel oscura, bob canoso, lentes de gato morados y vestido.
  - Kevin: flaco, mohicano verde y sudadera negra.
  - Dr. Ramiro: robusto, canoso, bigote de lápiz y bata.
  - Ana: pelirroja con bob, pecas y saco azul.
- **Peinados extra**: 'bob' y 'mohicano'.
- **Gorra encima de cualquier peinado**: `gorra: '<color>'`, `gorraLogo` (parche con estrella) y `gorraVisera: 'atras'` (al revés). **Diego** es el joven del reparto: flaco, greñas castañas, gorra azul con parche, chamarra de mezclilla y audífonos. En un susto, la gorra salta más que el pelo.
- ⚠️ Con el volumen, renderiza siempre con `--concurrency=1` por trozo: con 2 o más, Chrome se queda sin memoria y salen fotogramas en blanco o en mosaico (lo detecta `verificar.py`).
- **Volumen** (activo por defecto, `<Volumen on={false}>` lo apaga):
  - pelo, brazos y torso con relieve de luz arriba a la izquierda y brillo especular;
  - cara con degradado suave;
  - sombras difusas bajo el flequillo, la nariz y la barbilla;
  - pliegues suaves en axilas y cintura, y pliegue de codo en manga larga.
- Rota el reparto y mezcla tonos de piel y complexiones entre videos.

**Entrega con nombre claro (19-dic-2026):** al usuario le cuesta encontrar los videos en su galería. Antes de mandarlo con
SendUserFile, copia el MP4 final al scratchpad con el nombre `CyC AAAA-MM-DD · N · <Pregunta o tema>.mp4` y manda esa copia.
No descartó otras opciones para siempre, pero rechazó la página privada, Drive y Buffer: no las vuelvas a ofrecer a menos que él pregunte.

**Sin 3D (19-dic-2026):** el usuario vio una demo en 3D (three.js) y la descartó: «olvida eso del 3D». Los videos siguen en 2D SVG con el reparto, el volumen y las láminas. No propongas 3D otra vez.

**Efectos de sonido reales (19-dic-2026):** `fabrica/sonidos/*.wav` tiene 15 grabaciones generadas con ElevenLabs Sound Effects
(whoosh, pop, boing, golpe, ding, campanita, glup, burbujas, latido, tictac, click, estomago, alarma, ronquido, risa_tuba).
`scripts/audio.py` las usa solo, en vez del sintetizado, con el mismo nombre en `eventos.json`. Los continuos (burbujas, tictac,
estomago, ronquido) se repiten o recortan con `d`. Los crudos están en `sonidos/crudos/`.
**No los regeneres**: ya están pagados y se reutilizan. Un efecto nuevo cuesta unos 8 créditos (`creative_generate_in_flow`,
node_type sfx, `eleven_text_to_sound_v3`); recórtalo y normalízalo igual y agrégalo a `GAIN_REAL`.

**Vestuario de fiesta (pedido del usuario, 18-dic-2026: «cambia la ropa de los personajes, que se vea distinto y mejor»):**
`lib/Reparto.tsx` tiene cuatro tipos de ropa nuevos: `ropa: 'saco'` (camisa blanca, corbata = `accesorio`, solapas = `colorS`,
pañuelo = `color2`), `'vestido'` (escote, cinturón = `color2` con broche y lentejuelas que brillan; usar `manga: 'ninguna'`),
`'navideno'` (suéter con franja zigzag = `color2`, copos y pinito) y `'chamarra'` (abierta sobre playera = `color2`, cuello
levantado, cierre; `accesorio` = estampado). No dejes al reparto siempre con su ropa de diario: vístelo según la escena.
Referencia: `videos/2026-12-18-cruda-edad` (Leo a los 20 y a los 40 con canas, bigote y saco; fiesta de Año Nuevo con bola disco).
**Vestuario según la época (pedido del usuario, 17-dic-2026):** si la voz habla de antepasados, prehistoria o
evolución, el reparto cambia a cavernícola en esos planos: `ropa: 'piel'` (piel con manchas, un hombro), `peinado: 'greñas'`,
`barba` y `extras: ['hueso']` (ya en `lib/Reparto.tsx`; ejemplo: `cav()` en `videos/2026-12-17-chisme-memoria`).
Lo mismo con otras épocas o lugares: el vestuario y el peinado acompañan lo que se dice.

## Receta «ilustrativa» (aprobada por el usuario el 13-dic-2026; usar SIEMPRE)
Referencias: `videos/2026-12-13-astigmatismo`, `-pelo-embarazo`, `-nauseas-embarazo`, `-tronarse-dedos` (versiones rehechas).
1. **Gancho con zoom extremo (0-3 s):** el primer plano muestra al personaje en su situación y la cámara hace un
   zoom directo y rápido (≈1-1,5 s) hasta el órgano o la parte del cuerpo de la que trata el video (si hablamos de los
   huesos: personaje → zoom a través de la piel → los huesos; del ojo: cara → ojo → córnea; del pelo: cabeza → cuero
   cabelludo → folículos). Golpe de `Impacto` al llegar. Repetir el mismo recurso cada vez que la explicación «entra»
   al cuerpo.
2. **El doble de cortes:** 25-32 planos de 2-3 s. Cada frase Y cada trozo de frase (comas, enumeraciones) tiene su
   ilustración propia; cortar con los tiempos de `tiempos.json` justo antes de cada trozo (×30 −2).
3. **Lo que se dice, se ve tal cual:** cada sustantivo o comparación de la voz aparece literalmente en pantalla
   («pelota de fútbol» → cancha de fútbol; «desde las primeras semanas» → calendario; «la ducha, el cepillo y la
   almohada» → tres planos).
4. **Explicaciones como infografía ilustrada A COLOR** (no el fondo gris con cuadrícula): fondos de color con viñeta,
   cortes anatómicos caricatura detallados, comparaciones lado a lado (normal vs. problema, mito vs. realidad,
   antes vs. después), pasos numerados 1-2-3, flechas animadas, gráficas dibujadas, recorridos sobre una silueta del
   cuerpo, etiquetas cortas con `Callout`. Nunca «FIG.».
5. **Un escenario propio para cada momento** (consultorio del especialista con sus aparatos, carretera, cocina,
   cafetería, recámara, baño…), lleno de utilería; no repetir la misma sala.
6. **Personajes que actúan:** poses variadas, objetos en las manos, reacciones exageradas; nunca parados con los
   brazos abajo mucho tiempo.
7. Estilo v6: `<Realce><Caricatura>…</Caricatura></Realce>` alrededor de `<Video>`.

**Escenarios variados (pedido del usuario, 20-dic-2026: «se ve que siempre están en el mismo cuarto, varía los escenarios»):**
no repitas el mismo cuarto en todo el video. Cada momento de la historia va en un lugar distinto (recámara, comedor, cocina, baño,
gimnasio, oficina, parque, playa, calle navideña, noche nevada, posada, consultorio, laboratorio…) y un mismo lugar se usa como
máximo 2 veces por video. Referencia: el componente `Lugar` de `videos/2026-12-20-embarazo-olores/Video.tsx`.
**Ningún plano sobre fondo liso**: cada plano lleva un escenario completo (lugar o interior del cuerpo) más utilería animada.
Para temas íntimos, mira como ejemplos los videos `2026-11-30-sueno-intimidad`, `-tienda-campana`, `-deseo-calendario`,
`-dolor-cabeza` y `-beso-bacterias`: todo se cuenta con metáforas (hormonas con accesorios, plomería, montaña rusa,
fuegos artificiales, lámpara que se apaga) y nunca con nada explícito.

## 0 · Preparación
- `cd fabrica/video && npm install` si falta `node_modules`.
- Revisa los créditos de ElevenLabs con `account_get_usage`: cada video gasta ≈350 créditos. Si no alcanzan para
  los 3, haz los que alcancen y dilo en el resumen final.
  **El usuario no quiere preocuparse por los créditos (22-dic-2026: «no te preocupes por los créditos, tú sigue haciendo tu tarea»):**
  haz los 3 videos de siempre, da el gasto y el saldo en una línea y no propongas pausar la rutina. Avisa solo si ya no alcanzan para la voz.
- Lee `fabrica/registro.md` para **no repetir temas**.

## 1 · Elegir los temas: cosas NUEVAS, no lo típico

**Preferencia del usuario (14-dic-2026):** descartó dos temas sacados de estudios («alcohol y erección», «ayuno de 3 días y ansiedad») y eligió
preguntas reales y cotidianas que se hace la gente sobre su cuerpo («¿la regla se sincroniza con tus amigas?», «¿por qué me despierto a las 3 a. m.?»).
Prioriza esas preguntas de la gente (Google, «la gente también pregunta», lo que da pena preguntarle al médico); un estudio nuevo es un plus, no el punto de partida.
Ideas aún sin usar: ver `fabrica/videos/PENDIENTE-2026-12-14.md`.
También pidió guiones **con humor y científicos, fáciles de entender** y explicaciones **«más ilustrativas pero científicas»**: láminas cartoon con
datos reales (gráficas con ejes, curvas hormonales, hipnograma, ondas EEG, órganos con etiquetas). Piezas listas en `lib/Ciencia.tsx`;
referencias: `videos/2026-12-14-regla-ciencia` y `-despertar-3am-ciencia`.
**Guiones del usuario: se narra TODO, incluida la primera línea (regla del usuario, 15-dic-2026).** Aunque la primera línea parezca
un título («¿Por qué…?»), es parte de la narración: nunca la quites. (Error de referencia: `2026-12-15-primera-noche` y
`-cafeina-abstinencia` salieron sin la pregunta inicial.)
**Explicaciones «superrealistas pero cartoon» (pedido del usuario, 15-dic-2026):** «esfuérzate más; explicativo, científico, ilustrativo,
superrealista pero cartoon». En cada explicación: zoom extremo de entrada (personaje → corte del cráneo/órgano → tejido o célula), volumen
con degradados, relieve (surcos con sombra y brillo), brillos especulares, sombra proyectada, chispas o pulsos animados, y datos reales
(gráficas con ejes, trazos EEG, rutas anatómicas, antes/después), siempre con contorno de tinta y caritas pequeñas. Piezas listas en
`lib/Neuro.tsx` (CerebroReal, CabezaCorte, CabezaFrente, DelfinCerebro, MonitorReal). Referencias: `videos/2026-12-15-primera-noche` (v2)
y `-cafeina-abstinencia` (v2: sinapsis con receptores y moléculas).
**Cambios: haz SOLO lo que se pide (regla del usuario, 15-dic-2026).** Si pide rediseñar un elemento (p. ej. «el diseño del ano» = la
pieza que lo representa), cambia únicamente esa pieza y deja intactas la explicación, las láminas y los demás planos. Si el alcance es
ambiguo, pregunta antes de rehacer de más. (Error de referencia: en `2026-12-15-ano-oscuro` se rehizo toda la explicación cuando solo se
pidió cambiar el diseño del durazno.)

**Preferencia del usuario (18-19 dic 2026):** rechazó listas de curiosidades raras («voz en audios», «canción pegada», «tierra mojada»)
y pidió «cosas que una persona se puede preguntar» de cuerpo y salud: dudas prácticas y cotidianas tipo «¿es malo bañarse todos
los días?», «¿es malo tronarse el cuello?», «¿cuántas horas necesito dormir?». Al proponer temas, usa ese tono (¿es malo…?,
¿pasa algo si…?, ¿por qué me…?). Duración pedida para sus videos: **1:10** (≈190-200 palabras de guion), con humor y
metáforas ilustrativas (referencias: `videos/2026-12-18-cruda-edad` v2, `-canas-estres` v2, `2026-12-19-banarse-diario`).
Si el gancho que pide choca con la evidencia, cambia el ángulo (mito vs. realidad) y díselo.

### Prioridad: salud sexual e íntima (pedido del usuario, 30-nov-2026)
El reel que mejor ha funcionado es «¿Por qué a veces huele a pescado?» (una chica en toalla en el baño):
196 mil visualizaciones, 1,9 mil likes, 509 compartidos, 486 guardados y 528 seguidores nuevos. El público guarda y
comparte lo que **le da pena preguntar**. Por eso:
- **Al menos 1 de los 3 videos diarios** (idealmente 2) es de salud sexual, íntima o "vergonzosa": olores, flujo, sudor y vello
  íntimo, libido y hormonas, ciclo menstrual, erecciones y testosterona, orgasmo y cerebro, fertilidad, ITS y
  mitos, anticonceptivos, menopausia y andropausia, pene/vulva/próstata/suelo pélvico explicados con ciencia,
  gases, ano, sudor de axila, etc. El tercero puede ser de cualquier tema del cuerpo (o también de este).
- Equilibra hombres y mujeres a lo largo de la semana; no repitas el mismo órgano dos días seguidos.
- Búsquedas extra: "sexual health study <mes año>", "vaginal microbiome study", "sperm study <mes año>",
  "libido study", "menstrual cycle study", "pelvic floor", "salud sexual estudio <mes año>" en eurekalert,
  medicalxpress, sciencedaily, theconversation y agenciasinc; y "la gente también pregunta" de temas íntimos.
- **Tono educativo y apto para Instagram/TikTok** (si no, el algoritmo lo oculta): lenguaje médico correcto y
  sin morbo, nada explícito ni sexual en las imágenes; **nunca dibujar genitales ni desnudos**: usa metáforas
  (bacterias y hormonas con ojitos, el personaje en toalla o en bata, órganos internos simplificados, siluetas),
  y cuida las palabras clave que el algoritmo castiga en los subtítulos (p. ej. preferir "relaciones" o "intimidad").
- **Sin palabras sensibles (regla del usuario, 29-dic-2026; obligatoria y por encima de «lenguaje médico correcto»):** nada de «pene»,
  «vagina», «testículos», «senos» ni parecidas («vulva», «pezones», «erección», «eyacular», «semen», «orgasmo», «ano», «sexo»…) en la voz,
  los subtítulos, las etiquetas, el título ni el pie de entrega. Cámbialas por palabras suaves o referencias que se entiendan y combinen con
  la metáfora del video («los gemelos», «ahí abajo», «las toronjas», «el durazno», «la última puerta», «zona íntima», «la intimidad»).
  Se resuelve al escribir el guion, sin pitidos ni asteriscos salvo que él los pida. Si el usuario manda su propio guion, se narra tal cual
  y se le avisa qué palabras chocan. En `fuentes.md` y `registro.md` sí se usa el término médico. Antes de generar la voz, corre
  `python3 fabrica/scripts/palabras_sensibles.py fabrica/videos/<slug>/guion.txt` (debe decir «sin palabras sensibles»).
- Fuentes médicas sólidas (ACOG, NHS, Mayo Clinic, Cleveland Clinic, OMS, MedlinePlus) además del estudio.
  Cuando algo pueda ser síntoma de infección o enfermedad, el remate puede ser gracioso pero el guion debe decir
  "si viene con dolor, picazón o fiebre, ve al médico". Nada de remedios caseros dudosos.
- Contenido solo sobre adultos.

El usuario no quiere las curiosidades de siempre. Busca en este orden (WebSearch modo standard, varias búsquedas
en paralelo; usa `allowed_domains` para cada grupo de fuentes):
1. **Estudios de esta semana sobre el cuerpo humano**: eurekalert.org, sciencedaily.com, medicalxpress.com,
   newscientist.com, sciencenews.org, theconversation.com, agenciasinc.es, nature.com/news.
   Búsquedas tipo "researchers discover human body <mes año>", "study finds <órgano/sentido> <mes año>",
   "descubren cuerpo humano estudio <mes año>". Lo ideal: algo que se supo hace días y casi nadie ha contado.
2. **Preguntas reales de la gente**: reddit.com (r/askscience, r/explainlikeimfive, r/NoStupidQuestions) con
   "why does my body…", y "la gente también pregunta" en español.
3. **La fecha**: estación, clima, fiestas, eventos deportivos o noticias del día que tengan un ángulo corporal.

Proceso:
- Escribe **10 candidatas** en `fabrica/ideas/AAAA-MM-DD.md` con: pregunta gancho, de dónde salió (URL) y
  puntuación 1-5 en **novedad**, **gancho**, **se puede animar con personajes** y **solidez de la evidencia**.
- **Lista negra** (solo se permite si hay un estudio nuevo con un ángulo sorprendente): hipo, bostezo contagioso,
  piel de gallina, crujir los nudillos, "usamos el 10 % del cerebro", uñas o pelo que crecen tras morir,
  estornudar con los ojos abiertos, no poder hacerse cosquillas, dedos arrugados en el agua, "el corazón se
  detiene al estornudar", mariposas en el estómago, el ombligo, bostezos en general, y cualquier tema de
  `fabrica/registro.md`.
- Elige las 3 mejores con novedad ≥ 4 y suma ≥ 15. Que no se parezcan entre sí (distintos órganos o sistemas).
- Verifica cada dato con al menos una fuente confiable (el estudio original o su nota de prensa, OMS, NIH,
  Mayo Clinic, Cleveland Clinic, MedlinePlus, universidades). Si es un estudio pequeño o preliminar, dilo en el
  guion con cautela ("un estudio reciente sugiere…"). Nada de consejos médicos peligrosos.

## 2 · Guion (por video)
- Carpeta de datos: `fabrica/videos/AAAA-MM-DD-tema-corto/` (slug en minúsculas con guiones).
- `guion.txt`: **105-130 palabras** (≈45-55 s; el usuario quiere mantener esta duración), español latino neutral, frases cortas.
  Estructura (prueba desde el 30-nov-2026 para subir la retención, que era de ~19 s):
  1. **0-3 s: la respuesta más impactante primero**, dicha como un golpe, en una sola frase de ≤ 10 palabras
     (p. ej. "Ese olor a pescado lo causan bacterias que se adueñan de tu flora."). Nada de "¿Sabías que…?"
     ni introducciones; el dato que sorprende va en la primera frase.
  2. Un "abre-curiosidad" que obligue a quedarse: "Pero lo raro es por qué pasa justo después de…".
  3. Explicación en 3-4 pasos visualizables (con la pregunta del tema si hace falta, ya no al inicio).
  4. Remate gracioso.
  En la animación, el primer plano (0-3 s) muestra literalmente ese dato impactante con un golpe de zoom; la
  palabra clave de esa frase va en `CLAVES`. Anota en `fabrica/registro.md` (columna Gancho) la frase inicial
  exacta, para comparar luego qué ganchos retienen más.
- `fuentes.md`: las URLs que respaldan los datos. **Solo URLs que aparecieron en tus resultados de búsqueda o que abriste**; nunca escritas de memoria.

## 3 · Voz (ElevenLabs)
Hay dos vías; usa la que esté disponible en la sesión:
- **A) Conector de ElevenLabs** (herramientas `mcp__ElevenLabs__*`; cárgalas con ToolSearch "elevenlabs speech"):
  `creative_generate_speech` con `voice_id: c6SfcYrb2t09NHXiT80T` (Jarnathan), `model_id: eleven_v4`,
  `generations_count: 1`, y como `prompt` el texto EXACTO de `guion.txt`.
- El resultado trae `words` (tiempos exactos por palabra). Guárdalos en `fabrica/videos/<slug>/palabras_elevenlabs.json`
  (lista de `{start, end, type}` en el mismo orden que las palabras del guion): `alinear.py` los usa tal cual y los
  subtítulos quedan clavados a la voz. Sin ese archivo, cae al alineador por energía (puede desfasarse ~1 s).
  Si la respuesta no trae `words` (pasó el 16-dic-2026), usa `creative_transcribe_audio` (`eleven_scribe_v1`, mismo `flow_id`,
  `connect_from` = node_id de la voz): costó 0 créditos y devuelve `words_download_url` con los tiempos exactos.
- Espera con `creative_get_flow_run_status` (respeta `poll_after_seconds`). **Nunca** repitas la llamada de
  generación para reintentar: cobra otra vez.
  Descarga el `content_url` con `curl -sSf -o narracion.mp3 "<url>"` en la carpeta del video.
- **B) Clave de API en el entorno** (secreto de red para api.elevenlabs.io): `fabrica/scripts/voz.sh fabrica/videos/<slug>`.
- Si ninguna funciona, NO inventes audio ni uses otra voz: termina el guion y las ideas, y explica en el
  resumen que falta conectar ElevenLabs (conector en la tarea programada o clave en el entorno).

## 4 · Escenas (lo más importante)
- `python3 fabrica/scripts/alinear.py fabrica/videos/<slug>` imprime cada frase con sus tiempos.
  Si sale "AVISO: ritmo raro", el guion y el audio no coinciden: corrígelo antes de seguir.
- **Elige el reparto del video** (`fabrica/video/src/lib/Reparto.tsx`, hoja de referencia `fabrica/reparto.png`).
  No uses siempre al barbudo: el protagonista se escoge según el tema y **rota entre días** (revisa la columna
  «Protagonista» de `fabrica/registro.md` para no repetir el de los 2 videos anteriores). Puede haber
  secundarios (p. ej. la Dra. Lupe explicando y el barbudo sufriendo).
  | Personaje | Uso | Código |
  |---|---|---|
  | El barbudo | protagonista general, comedia | `<Barbudo …/>` (`Barbudo.tsx`) |
  | Dra. Lupe | explica, examina, "la ciencia dice" | `<Persona r={REPARTO.doctora} …/>` |
  | Don Chema | envejecimiento, memoria, articulaciones, sueño ligero | `REPARTO.abuelo` |
  | Vale | ejercicio, músculos, sudor, corazón, respiración | `REPARTO.deportista` |
  | Tito | crecimiento, dientes, huesos, infancia, golosinas | `REPARTO.nino` (usar `s={0.85}`) |
  | Doña Rosa | cocina, digestión, remedios caseros y mitos | `REPARTO.abuela` |
  | El Godín | estar sentado, estrés, vista cansada, café, oficina | `REPARTO.oficinista` |
  | Sofi | pareja del barbudo (temas de pareja) | `REPARTO.pareja` |
  Parejas fijas: el barbudo + Sofi, El Godín + Vale, Don Chema + Doña Rosa.
  Accesorios de detalle (campo `extras` en Rasgos): Lupe aretes+gafete+pluma, Chema coderas+cadena, Vale smartwatch+audífonos, Tito mochila+curita, Rosa perlas+cuchara, Sofi aros+collar, Godín cordón con gafete+plumas; el barbudo trae reloj. Hoja de presentación: `ENTRY=src/Presentacion.tsx ESCALA=1 node stills.mjs 0 1 2 …`.
  `<Persona>` tiene la misma API que `<Barbudo>` (hombros en x,y; `cabeza={{ boca, cejas, mira, parpado, sudor, dormido… }}`;
  `brazoI`/`brazoD`). Si un tema pide un personaje nuevo, créalo como un `Rasgos` más en `REPARTO` (mismo estilo).
- Planea **12-16 planos de 2-5 s**. Cada plano muestra **literalmente** lo que dice la voz en ese momento.
  Corte = justo antes de que empiece la frase (tiempo × 30 = fotograma). Alterna: barbudo en su situación →
  interior del cuerpo con personajes → barbudo reaccionando → remate final mirando a cámara.
- Crea `fabrica/video/src/videos/<slug>/Video.tsx` copiando la estructura de la plantilla: `TOTAL` = (duración
  del audio + ~1,8 s) × 30, `PLANOS`, `CLAVES` (palabras clave a resaltar, 1-2 por frase) y `Componente`.
  Reutiliza la biblioteca; crea en el propio archivo los personajes nuevos que el tema necesite (mismo estilo:
  colores planos, contorno INK de 6 px, ojitos con brillo, reacciones exageradas).
- Todo se mueve en todo momento: cámara (`Cam` con zoom/paneo), parpadeos, rebotes, pop de entrada.
- **Zooms y transiciones** (ya los pone la plantilla `Video`):
  - Cada plano tiene un acercamiento lento automático, y hay un **golpe de zoom** automático en la primera
    palabra clave de cada frase. Dentro de los planos, usa además zooms de cámara con intención: acercamiento
    rápido a una cara en la reacción, alejamiento para revelar algo, paneo siguiendo una acción, `shake` en impactos.
  - Cada plano declara su transición de entrada como tercer elemento: `[inicio, Plano, 'zoom']`. Opciones:
    `zoom` (entrar al cuerpo o acercarse a un detalle), `barrido` (cambio rápido de lugar o de idea),
    `empuje` (subir o bajar por el cuerpo), `iris` (revelar o enfocar algo), `destello` (giro, sorpresa, remate),
    `fundido` (paso de tiempo o momento tranquilo). Varíalas: no repitas la misma más de 2 veces seguidas.
- **Subtítulos**: usa los de la plantilla, estilo **recuadro** (elegido por el usuario el 19-dic-2026 en una hoja
  comparativa de 6 estilos): letra gruesa blanca con contorno, máximo 3 palabras por frase, y la palabra que suena
  va dentro de un recuadro verde lima con letra negra que salta de palabra en palabra (amarillo si es palabra clave).
  Es el predeterminado (`SUBS_POR_DEFECTO`); los otros (`contorno`, `pop`, `caja`, `neon`, `karaoke`, `capsula`)
  quedan disponibles con la prop `subs`.
  En `CLAVES` pon pocas palabras (las de verdad importantes): solo se resalta una por frase.
- Prohibido: diálogos, bocas que se mueven como si hablaran, texto dentro de las escenas (salvo cifras), arte
  importante por encima de y≈430 (zona de subtítulos) o tapando caras.
- Si un componente de la biblioteca te sirvió y es genérico, muévelo a `lib/` para los próximos videos.
- `fabrica/videos/<slug>/eventos.json`: efectos sincronizados `[{"t": s, "sfx": nombre, "g": ganancia, "d": dur}]`
  (lista de efectos en `fabrica/scripts/audio.py`). Los efectos van suaves: no subas la ganancia por encima de 1.
- `fabrica/videos/<slug>/ambientes.json`: **sonido de fondo según la escena**, distinto en cada video:
  `[{"desde": s, "hasta": s, "tipo": "comedor"}, ...]`. Tipos: comedor, noche, lluvia, cuerpo, control, calle,
  cocina, gimnasio, oficina, naturaleza. Cubre todo el video, cambiando de ambiente cuando cambia el lugar.

## 5 · Revisión y render (todos a la vez)
- Por cada video: `fabrica/scripts/render.sh <slug> --prueba` → mira `fabrica/videos/<slug>/hoja.png` con Read y
  corrige caras tapadas, arte bajo los subtítulos, personajes cortados, marca de agua ilegible y planos vacíos.
- **No hagas el render final de cada video por separado.** Cuando los videos del día tengan su hoja de contacto aprobada,
  renderízalos juntos en segundo plano:
  `fabrica/scripts/render_varios.sh <slug1> <slug2> <slug3>` (≈10-15 min en total; cada uno deja `videos/<slug>/render.log`).
  Cada línea final debe decir `sospechosos: ninguno`; si un video falla, vuelve a lanzar solo ese con
  `fabrica/scripts/render.sh <slug>`. Mira cada `<slug>_hoja.png` antes de entregar.

- Atajos del 22-dic-2026: `scripts/hoja_todos.sh <slug> [0.7]` saca una hoja con un fotograma de cada plano (≈20 s) y
  `scripts/render_trozos.sh 2 <slug1> <slug2>` hace el render final por trozos en paralelo, con la misma verificación (4 procesos = 4 núcleos; el tercer video va después, con `render_trozos.sh 4 <slug3>`).

## 6 · Entrega
- Añade cada tema a `fabrica/registro.md` (fecha, slug, título, gancho, protagonista).
- Haz commit (sin los MP4 ni mezcla.wav, que están en .gitignore) y push a la rama de la sesión.
- Envía cada MP4 con `SendUserFile` (status `proactive`, display `render`) con un pie de una línea con el título.
- Resumen final corto: los títulos, la ruta de cada MP4, los créditos de ElevenLabs gastados/restantes y
  cualquier cosa que no salió.
