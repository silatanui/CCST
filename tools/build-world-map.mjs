// Generates assets/world-network.svg: a dotted world map with animated
// "packets" travelling between major cities. Run: node tools/build-world-map.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LAND_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson';

const SCALE = 2;            // SVG units per degree
const LAT_MAX = 80;
const LAT_MIN = -58;
const STEP = 2;             // dot spacing in degrees
const W = 360 * SCALE;
const H = (LAT_MAX - LAT_MIN) * SCALE;

const project = (lon, lat) => [
  +((lon + 180) * SCALE).toFixed(1),
  +((LAT_MAX - lat) * SCALE).toFixed(1)
];

const CITIES = {
  sf: ['San Francisco', -122.4, 37.8],
  ny: ['New York', -74.0, 40.7],
  sp: ['Sao Paulo', -46.6, -23.5],
  lon: ['London', -0.1, 51.5],
  mos: ['Moscow', 37.6, 55.8],
  lag: ['Lagos', 3.4, 6.5],
  cai: ['Cairo', 31.2, 30.0],
  nai: ['Nairobi', 36.8, -1.3],
  jnb: ['Johannesburg', 28.0, -26.2],
  dxb: ['Dubai', 55.3, 25.2],
  bom: ['Mumbai', 72.9, 19.1],
  sin: ['Singapore', 103.8, 1.35],
  tyo: ['Tokyo', 139.7, 35.7],
  syd: ['Sydney', 151.2, -33.9]
};

const LINKS = [
  ['sf', 'ny'], ['ny', 'lon'], ['ny', 'sp'], ['lon', 'lag'], ['lon', 'mos'],
  ['lon', 'cai'], ['lon', 'dxb'], ['sp', 'lag'], ['lag', 'jnb'], ['cai', 'nai'],
  ['nai', 'jnb'], ['nai', 'dxb'], ['dxb', 'bom'], ['bom', 'sin'], ['sin', 'tyo'],
  ['sin', 'syd'], ['tyo', 'syd'], ['mos', 'tyo'], ['nai', 'bom'], ['ny', 'lag']
];

function inRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function inPolygon(x, y, rings) {
  // even-odd across outer ring and holes
  let hits = 0;
  for (const ring of rings) if (inRing(x, y, ring)) hits++;
  return hits % 2 === 1;
}

const geo = await (await fetch(LAND_URL)).json();
const polygons = [];
for (const f of geo.features) {
  const g = f.geometry;
  if (g.type === 'Polygon') polygons.push(g.coordinates);
  if (g.type === 'MultiPolygon') polygons.push(...g.coordinates);
}

const dots = [];
for (let lat = LAT_MAX - STEP / 2; lat > LAT_MIN; lat -= STEP) {
  for (let lon = -180 + STEP / 2; lon < 180; lon += STEP) {
    if (polygons.some((p) => inPolygon(lon, lat, p))) {
      const [x, y] = project(lon, lat);
      dots.push(`M${x} ${y}h0`);
    }
  }
}

function arc(a, b) {
  const [x1, y1] = project(a[1], a[2]);
  const [x2, y2] = project(b[1], b[2]);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cy = my - Math.max(14, dist * 0.28);
  return `M${x1} ${y1}Q${mx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

const arcs = LINKS.map(([a, b], i) => {
  const d = arc(CITIES[a], CITIES[b]);
  const dur = (5 + ((i * 7) % 5) * 0.9).toFixed(1);
  const delay = (-((i * 1.7) % 6)).toFixed(1);
  const delay2 = (-((i * 1.7 + 3) % 6)).toFixed(1);
  return `<path class="link" d="${d}"/>` +
    `<path class="pkt" pathLength="100" d="${d}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>` +
    `<path class="pkt pkt-b" pathLength="100" d="${d}" style="animation-duration:${dur}s;animation-delay:${delay2}s"/>`;
}).join('\n    ');

const nodes = Object.values(CITIES).map(([name, lon, lat], i) => {
  const [x, y] = project(lon, lat);
  return `<g class="city" transform="translate(${x} ${y})"><title>${name}</title>` +
    `<circle class="ping" r="3" style="animation-delay:${(-(i * 0.43) % 3).toFixed(2)}s"/>` +
    `<circle class="core" r="1.9"/></g>`;
}).join('\n    ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="World map with network traffic between major cities">
  <style>
    .land { fill: none; stroke: #9eaac2; stroke-width: 1.7; stroke-linecap: round; }
    .link { fill: none; stroke: #3158d4; stroke-width: 0.7; stroke-opacity: 0.5; }
    .pkt { fill: none; stroke: #3158d4; stroke-width: 1.8; stroke-linecap: round; stroke-dasharray: 5 95; animation: run 6s linear infinite; }
    .pkt-b { stroke: #1d3fa8; stroke-width: 1.2; }
    .core { fill: #3158d4; }
    .ping { fill: none; stroke: #3158d4; stroke-width: 0.8; transform-box: fill-box; transform-origin: center; animation: ping 3s ease-out infinite; }
    @keyframes run { from { stroke-dashoffset: 5; } to { stroke-dashoffset: -95; } }
    @keyframes ping { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(3.2); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .pkt, .ping { animation: none; opacity: 0; } }
  </style>
  <path class="land" d="${dots.join('')}"/>
  <g>
    ${arcs}
  </g>
  <g>
    ${nodes}
  </g>
</svg>
`;

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'world-network.svg');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`dots: ${dots.length}, links: ${LINKS.length}, bytes: ${svg.length}`);
