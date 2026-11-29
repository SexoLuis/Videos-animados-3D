import React from 'react';
import { Composition, staticFile } from 'remotion';
import { Video, Datos, totalFrames, FPS } from './Video';
import { Muestrario } from './Muestrario';

/** Una sola composición: --props='{"slug":"<slug>"}' carga public/datos/<slug>.json (guion + tiempos + audio). */
export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video as any} fps={FPS} width={1080} height={1920} durationInFrames={300}
      defaultProps={{ slug: 'demo', datos: null, conAudio: true }}
      calculateMetadata={async ({ props }: any) => {
        const datos: Datos = await (await fetch(staticFile(`datos/${props.slug}.json`))).json();
        return { durationInFrames: totalFrames(datos), props: { ...props, datos } };
      }} />
    <Composition id="Muestrario" component={Muestrario} fps={FPS} width={1080} height={1920} durationInFrames={120} />
  </>
);
