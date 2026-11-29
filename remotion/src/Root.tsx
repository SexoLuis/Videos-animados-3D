import React from 'react';
import { Composition } from 'remotion';
import { Megalodon } from './Megalodon';
import { SakamotoDays, DURACION_SAKAMOTO } from './SakamotoDays';

export const Root: React.FC = () => (
  <>
    <Composition id="Megalodon" component={Megalodon} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="SakamotoDays" component={SakamotoDays} durationInFrames={DURACION_SAKAMOTO} fps={30} width={1080} height={1920} />
  </>
);
