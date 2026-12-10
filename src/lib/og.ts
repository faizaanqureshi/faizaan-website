import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const font = (pkg: string, file: string) =>
  fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', file));

const fonts = [
  { name: 'Newsreader', data: font('newsreader', 'newsreader-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
];

const portrait = `data:image/jpeg;base64,${fs.readFileSync(path.resolve('public/profile.jpg')).toString('base64')}`;

/** 1200×630 share card: big serif title on paper, name and site in the footer. */
export async function ogImage({ title, kicker }: { title: string; kicker: string }) {
  const size = title.length > 70 ? 60 : title.length > 40 ? 70 : 80;
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: 1200, height: 630, display: 'flex', background: '#fbfaf8', color: '#1b1a18', fontFamily: 'Inter',
        },
        children: [{
          type: 'div',
          props: {
            style: { display: 'flex', flexDirection: 'column', width: 1040, height: 486, margin: '72px 80px' },
            children: [
          { type: 'div', props: { style: { fontSize: 26, color: '#c2410c', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 500 }, children: kicker } },
          { type: 'div', props: { style: { display: 'flex', flexGrow: 1, alignItems: 'center', fontFamily: 'Newsreader', fontSize: size, lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1000 }, children: title } },
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexShrink: 0, height: 92, alignItems: 'flex-end', justifyContent: 'space-between', borderTop: '1px solid #e9e6e0' },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { display: 'flex', alignItems: 'center', gap: 18 },
                    children: [
                      { type: 'img', props: { src: portrait, width: 56, height: 56, style: { width: 56, height: 56, borderRadius: 28, objectFit: 'cover' } } },
                      { type: 'div', props: { style: { fontSize: 28, fontWeight: 500 }, children: 'Faizaan Qureshi' } },
                    ],
                  },
                },
                { type: 'div', props: { style: { fontSize: 26, color: '#6f6c66' }, children: 'faizaanqureshi.com' } },
              ],
            },
          },
            ],
          },
        }],
      },
    },
    { width: 1200, height: 630, fonts },
  );
  return new Resvg(svg).render().asPng();
}
