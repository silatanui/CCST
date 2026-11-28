// Downloads the Preparatory Course images from Wikimedia Commons and writes
// data/primer-media.js with the source, author and licence for each one.
// Only freely licensed files (CC BY, CC BY-SA, CC0, public domain) are kept.
// Run: node tools/fetch-primer-images.mjs
import { mkdirSync, writeFileSync, createWriteStream } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'assets', 'primer');
const UA = 'CCNAWorkbench/1.0 (https://github.com/silatanui/CCNA; study app)';
const WIDTH = 800;

// slug -> Commons file title (without the "File:" prefix)
const MANIFEST = {
  'device-router': 'Cisco 2800 series router (1).jpg',
  'device-switch': '2550T-PWR-Front.jpg',
  'device-switch-small': 'Netgear Gigabit Switch 5-port.jpg',
  'device-hub': 'Netgear DS108 Hub.jpg',
  'device-access-point': 'Access-point-wireless.jpg',
  'device-home-router': 'Home Gateway and Wi-Fi Router.jpg',
  'device-firewall': 'Netgear ProSafe Dual WAN VPN Gigabit Firewall FVS336G front.jpeg',
  'device-ip-phone': 'IP-Phone Grandstream GXP1610.jpg',
  'device-modem': 'ARRIS CM820B DOCSIS Cable Modem.jpg',
  'device-server': 'Dell PowerEdge R710 servers.jpg',
  'device-pc': 'Falcon Northwest Mach V full tower desktop PC.png',
  'device-patch-panel': 'Network Patch Panel Clean Front.jpg',
  'cable-utp': 'UTP Cat 6.jpg',
  'cable-rj45': 'RJ45 Ethernet Cable.jpg',
  'cable-fiber': 'Lc-sc-fiber-connectors.jpg',
  'topo-star': 'Star-topology.png',
  'topo-tree': 'Extended-star-topology.png',
  'topo-bus': 'Bus Network Topology.png',
  'topo-ring': 'Ring network scheme.png',
  'topo-mesh': 'Mesh-topology.png',
  'topo-overview': 'NetworkTopologies.svg',

  // Device variants: each device type comes in several physical forms.
  // Lessons show two of these, labelled by type; quizzes use the photo above.
  'router-branch': 'Router Cisco 1900 series.jpg',
  'router-home': 'CISCO Linksys 3000 router.JPG',
  'switch-modular': 'Cisco Catalyst 4506-E Switch 001.jpg',
  'switch-desktop': '8-Port Gigabit Switch HP 1810G-8.jpg',
  'switch-poe': 'Cisco SG 200-08P front.jpg',
  'hub-edimax': 'Edimax Ethernet Hub.jpg',
  'hub-etherTwist': 'HP EtherTwist Hub8.jpg',
  'ap-ceiling': 'Access Point UniFi.jpg',
  'ap-enterprise': 'Cisco Aironet 1131AG - Close.jpg',
  'firewall-asa': 'Cisco ASA 5510.jpg',
  'firewall-pix': 'Cisco pix515e front.jpeg',
  'phone-cisco': 'Cisco 7960 IP Phone.JPG',
  'phone-snom': 'Snom D715 black.jpg',
  'modem-dsl': 'Arcor-DSL Speed-Modem 50 Z-1304.jpg',
  'modem-dsl-t': 'T-DSL Modem.jpg',
  'server-tower': 'Custom Built Linux Server (2004).jpeg',
  'server-blade': 'Viglen blade servers.jpg',
  'pc-laptop': 'Laptop computer.jpeg',
  'pc-desktop': 'Classic desktop computer.jpg',
  'patch-fiber': 'In Floor Patch Panel Fiber.jpg',
  'patch-rear': 'Network Patch Panel Clean Back.jpg',
  'topic-fundamentals': 'OSI Model v1.svg',
  'topic-access': 'VLAN trunk links.svg',
  'topic-connectivity': 'OSPF Network.svg',
  'topic-services': 'NAT Concept-en.svg',
  'topic-security': 'Gateway firewall.svg',
  'topic-automation': 'SDN-architecture-overview-transparent.png'
};

const ALLOWED = /^(CC BY|CC BY-SA|CC0|Public domain|PD)/i;

function strip(html = '') {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
}

async function fetchJson(url, attempt = 1) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  const text = await res.text();
  if (!text.trim().startsWith('{')) {
    if (attempt > 5) throw new Error(`Commons API not returning JSON (${res.status})`);
    await new Promise((r) => setTimeout(r, 4000 * attempt));
    return fetchJson(url, attempt + 1);
  }
  return JSON.parse(text);
}

const slugs = Object.keys(MANIFEST);
const titles = slugs.map((s) => `File:${MANIFEST[s]}`);
const api = new URL('https://commons.wikimedia.org/w/api.php');
api.search = new URLSearchParams({
  action: 'query',
  prop: 'imageinfo',
  iiprop: 'url|extmetadata',
  iiurlwidth: String(WIDTH),
  titles: titles.join('|'),
  format: 'json',
  redirects: '1'
}).toString();

const data = await fetchJson(api.toString());
const pages = Object.values(data.query.pages);
const byTitle = Object.fromEntries(pages.map((p) => [p.title, p]));
mkdirSync(OUT_DIR, { recursive: true });

const result = {};
const skipped = [];
for (const slug of slugs) {
  const page = byTitle[`File:${MANIFEST[slug]}`];
  const info = page?.imageinfo?.[0];
  if (!info) { skipped.push(`${slug}: not found on Commons`); continue; }
  const meta = info.extmetadata || {};
  const license = meta.LicenseShortName?.value || 'Unknown';
  if (!ALLOWED.test(license)) { skipped.push(`${slug}: licence "${license}" not allowed`); continue; }

  const thumb = info.thumburl || info.url;
  const ext = extname(new URL(thumb).pathname).toLowerCase() || '.jpg';
  const file = `${slug}${ext === '.svg' ? '.png' : ext}`;
  let res = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    res = await fetch(thumb, { headers: { 'User-Agent': UA } });
    if (res.ok || res.status !== 429) break;
    await new Promise((r) => setTimeout(r, 5000 * attempt));
  }
  if (!res.ok) { skipped.push(`${slug}: download failed (${res.status})`); continue; }
  await pipeline(Readable.fromWeb(res.body), createWriteStream(join(OUT_DIR, file)));
  await new Promise((r) => setTimeout(r, 1500));

  result[slug] = {
    src: `assets/primer/${file}`,
    title: MANIFEST[slug],
    author: strip(meta.Artist?.value) || 'Unknown author',
    license,
    sourceUrl: info.descriptionurl
  };
  console.log(`ok   ${slug}  (${license})`);
}

const body = `// Generated by tools/fetch-primer-images.mjs. Do not edit by hand.
// Every image is freely licensed; see each entry for author, licence and source.
export const PRIMER_MEDIA = ${JSON.stringify(result, null, 2)};
`;
writeFileSync(join(ROOT, 'data', 'primer-media.js'), body);
console.log(`\n${Object.keys(result).length} images saved.`);
if (skipped.length) console.log('Skipped:\n  ' + skipped.join('\n  '));
