import React from 'react';
import { Composition } from 'remotion';
import { Megalodon } from './Megalodon';
import { SakamotoDays, DURACION_SAKAMOTO } from './SakamotoDays';
import { SakamotoPalitos, DURACION_PALITOS } from './SakamotoPalitos';
import { EvaNetflix, OpmNoticia, OpmCuriosidad } from './anime/videos';
import { OnePiecePausa, JumpFesta2027, SoloLevelingT3 } from './anime/noticias2';

export const Root: React.FC = () => (
  <>
    <Composition id="Megalodon" component={Megalodon} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="SakamotoDays" component={SakamotoDays} durationInFrames={DURACION_SAKAMOTO} fps={30} width={1080} height={1920} />
    <Composition id="SakamotoPalitos" component={SakamotoPalitos} durationInFrames={DURACION_PALITOS} fps={30} width={1080} height={1920} />
    <Composition id="EvaNetflix" component={EvaNetflix.Comp} durationInFrames={EvaNetflix.duracion} fps={30} width={1080} height={1920} />
    <Composition id="OpmNoticia" component={OpmNoticia.Comp} durationInFrames={OpmNoticia.duracion} fps={30} width={1080} height={1920} />
    <Composition id="OpmCuriosidad" component={OpmCuriosidad.Comp} durationInFrames={OpmCuriosidad.duracion} fps={30} width={1080} height={1920} />
    <Composition id="OnePiecePausa" component={OnePiecePausa.Comp} durationInFrames={OnePiecePausa.duracion} fps={30} width={1080} height={1920} />
    <Composition id="JumpFesta2027" component={JumpFesta2027.Comp} durationInFrames={JumpFesta2027.duracion} fps={30} width={1080} height={1920} />
    <Composition id="SoloLevelingT3" component={SoloLevelingT3.Comp} durationInFrames={SoloLevelingT3.duracion} fps={30} width={1080} height={1920} />
  </>
);
