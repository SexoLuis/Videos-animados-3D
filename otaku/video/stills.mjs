// Uso: SLUG=<slug> OUT=<carpeta> node stills.mjs f1 f2 ...   (o COMP=Muestrario)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const inputProps = { slug: process.env.SLUG || 'demo', conAudio: false };
const browserExecutable = '/usr/bin/google-chrome';
const comp = await selectComposition({ serveUrl, id: process.env.COMP || 'Video', inputProps, browserExecutable });
for (const f of frames) {
  await renderStill({ composition: comp, serveUrl, frame: f, inputProps: comp.props, output: `${process.env.OUT || '../stills'}/f${String(f).padStart(4, '0')}.png`, scale: 0.5, browserExecutable, chromiumOptions: { gl: 'swangle' } });
  console.log('ok', f);
}
