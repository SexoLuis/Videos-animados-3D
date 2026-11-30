import React from 'react';
import { Composition } from 'remotion';
import { Megalodon } from './Megalodon';
import { Personaje } from './Personaje';

export const Root: React.FC = () => (
  <>
    <Composition id="Megalodon" component={Megalodon} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="Personaje" component={Personaje} durationInFrames={240} fps={30} width={1080} height={1920} />
    <Composition id="PersonajeCalco" component={Personaje} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ calco: true, pose: true }} />
    <Composition id="PersonajePose" component={Personaje} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ pose: true }} />
  </>
);
