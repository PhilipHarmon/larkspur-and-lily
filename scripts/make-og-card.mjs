// Renders public/og-card.png (1200x630) from an inline SVG.
// Run with: npm run make-og-card
// Keep the title in sync with SITE_NAME in src/config.js.
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-card.png');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#22391F"/>
      <stop offset="1" stop-color="#2F4A2A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="36" y="36" width="1128" height="558" rx="18" fill="none" stroke="#7D8F69" stroke-width="3" stroke-dasharray="14 10"/>

  <!-- yarn ball -->
  <g transform="translate(600 208)">
    <circle r="86" fill="#7D8F69"/>
    <path d="M-78 -30 C-30 -62, 34 -60, 80 -26" fill="none" stroke="#A8B596" stroke-width="9" stroke-linecap="round"/>
    <path d="M-84 6 C-34 -26, 36 -24, 84 10" fill="none" stroke="#F3ECD9" stroke-width="9" stroke-linecap="round"/>
    <path d="M-74 42 C-28 12, 32 14, 72 46" fill="none" stroke="#A8B596" stroke-width="9" stroke-linecap="round"/>
    <path d="M-40 -74 C-52 -24, -50 30, -30 78" fill="none" stroke="#2F4A2A" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
    <path d="M6 -84 C-8 -30, -6 34, 14 82" fill="none" stroke="#2F4A2A" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
    <path d="M48 -66 C36 -20, 38 28, 52 66" fill="none" stroke="#2F4A2A" stroke-width="8" stroke-linecap="round" opacity="0.45"/>
    <path d="M64 62 C96 84, 112 70, 106 48 C101 32, 84 36, 88 52" fill="none" stroke="#D9A441" stroke-width="8" stroke-linecap="round"/>
  </g>

  <text x="600" y="408" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="600" font-size="88" fill="#F3ECD9">Larkspur and Lily</text>
  <line x1="420" y1="448" x2="780" y2="448" stroke="#D9A441" stroke-width="3" stroke-dasharray="12 9"/>
  <text x="600" y="508" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="38" fill="#A8B596">Hand-knit in Raleigh, NC</text>
</svg>`;

const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
writeFileSync(out, png);
console.log(`Wrote ${out} (${png.length} bytes)`);
