// Regenerates public/og-default.png (1200x630) in the site's fonts and colours.
// One-off setup: npm i -D satori @resvg/resvg-js @fontsource/bricolage-grotesque @fontsource/fraunces
// Run: node design/og-image-generator.mjs public/og-default.png
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';
const f = (p) => readFileSync(new URL('../node_modules/' + p, import.meta.url));
const h = (type, props, ...children) => ({ type, props: { ...props, children } });
const tree = h('div', { style: { width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F6F3EC', color: '#141414', fontFamily: 'Bricolage', padding: '64px 72px', position: 'relative' } },
  h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 34, fontWeight: 800, letterSpacing: -1 } },
    h('span', {}, 'Julie Ryan'),
    h('span', { style: { fontSize: 26, fontWeight: 800, background: '#FF5B1F', padding: '6px 18px', flexShrink: 0 } }, 'julieryan.co.uk')),
  h('div', { style: { display: 'flex', flexDirection: 'column', fontSize: 104, fontWeight: 800, lineHeight: 0.92, letterSpacing: -4.5 } },
    h('span', {}, "What I'm building,"),
    h('span', { style: { fontFamily: 'Fraunces', fontStyle: 'italic', fontWeight: 400, color: '#C23E0A', letterSpacing: -3 } }, 'thinking'),
    h('span', {}, 'and doing.')),
  h('div', { style: { display: 'flex', position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: '#FF5B1F' } }));
const svg = await satori(tree, { width: 1200, height: 630, fonts: [
  { name: 'Bricolage', data: f('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'), weight: 800, style: 'normal' },
  { name: 'Fraunces', data: f('@fontsource/fraunces/files/fraunces-latin-400-italic.woff'), weight: 400, style: 'italic' },
]});
writeFileSync(process.argv[2], new Resvg(svg).render().asPng());
