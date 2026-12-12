// =============================================================
//  Diagram library — every figure is a small, theme-aware SVG
//  built from reusable primitives (devices, boxes, sequences).
//  Add a new diagram: write a function and register it in DIAGRAMS.
// =============================================================
import { esc } from '../core/dom.js';

const C = {
  signal: 'var(--signal)', green: 'var(--cable-green)', blue: 'var(--cable-blue)',
  yellow: 'var(--cable-yellow)', red: 'var(--cable-red)', violet: 'var(--cable-violet)',
};
let uid = 0;

// ---------- primitives ----------
const svg = (w, h, body, label) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T = (x, y, t, cls = 'd-text', anchor = 'middle', extra = '') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}" ${extra}>${esc(t)}</text>`;
// default stroke width only when the caller didn't pass one (duplicate attributes are ignored by the parser)
const sw15 = (extra) => (extra.includes('stroke-width') ? '' : 'stroke-width="1.5"');
const rect = (x, y, w, h, cls = 'd-fill', rx = 8, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}" ${sw15(extra)} ${extra}/>`;
const line = (x1, y1, x2, y2, cls = 'd-ink', extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${sw15(extra)} ${extra}/>`;
const path = (d, cls = 'd-ink', extra = '') => `<path d="${d}" class="${cls}" fill="none" ${sw15(extra)} ${extra}/>`;
const pop = (inner, delay = 0) => `<g class="d-pop" style="--d:${delay}ms">${inner}</g>`;

/** A packet dot that travels along a path forever. Negative begin = already mid-flight. */
const packet = (d, { dur = 3, offset = 0, color = C.signal, r = 5 } = {}) =>
  `<circle r="${r}" fill="${color}" stroke="var(--bg)" stroke-width="1.5"><animateMotion dur="${dur}s" begin="${-offset}s" repeatCount="indefinite" path="${d}" rotate="auto"/></circle>`;

const arrowDefs = (id, color = 'var(--ink)') =>
  `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${color}"/></marker></defs>`;

// ---------- device icons (centred on cx, cy) ----------
const label = (cx, cy, name, sub) =>
  T(cx, cy, name, 'd-text d-bold') + (sub ? T(cx, cy + 14, sub, 'd-muted') : '');

const pc = (cx, cy, name, sub) =>
  rect(cx - 20, cy - 17, 40, 27, 'd-fill', 3) + rect(cx - 15, cy - 12, 30, 17, 'd-sunk', 1) +
  line(cx, cy + 10, cx, cy + 16) + line(cx - 10, cy + 16, cx + 10, cy + 16) +
  (name ? label(cx, cy + 34, name, sub) : '');

const router = (cx, cy, name, sub) =>
  `<circle cx="${cx}" cy="${cy}" r="21" class="d-fill" stroke-width="1.5"/>` +
  path(`M${cx - 11} ${cy - 5} L${cx - 3} ${cy - 5} M${cx - 6} ${cy - 8} L${cx - 3} ${cy - 5} L${cx - 6} ${cy - 2}`) +
  path(`M${cx + 11} ${cy + 5} L${cx + 3} ${cy + 5} M${cx + 6} ${cy + 2} L${cx + 3} ${cy + 5} L${cx + 6} ${cy + 8}`) +
  path(`M${cx + 3} ${cy - 12} L${cx + 3} ${cy - 3} M${cx} ${cy - 6} L${cx + 3} ${cy - 3} L${cx + 6} ${cy - 6}`) +
  path(`M${cx - 3} ${cy + 12} L${cx - 3} ${cy + 3} M${cx - 6} ${cy + 6} L${cx - 3} ${cy + 3} L${cx} ${cy + 6}`) +
  (name ? label(cx, cy + 38, name, sub) : '');

const sw = (cx, cy, name, sub) =>
  rect(cx - 30, cy - 13, 60, 26, 'd-fill', 5) +
  path(`M${cx - 16} ${cy - 4} L${cx + 14} ${cy - 4} M${cx + 9} ${cy - 8} L${cx + 14} ${cy - 4} L${cx + 9} ${cy}`) +
  path(`M${cx + 16} ${cy + 5} L${cx - 14} ${cy + 5} M${cx - 9} ${cy + 1} L${cx - 14} ${cy + 5} L${cx - 9} ${cy + 9}`) +
  (name ? label(cx, cy + 32, name, sub) : '');

const server = (cx, cy, name, sub) =>
  [0, 1, 2].map((i) => rect(cx - 17, cy - 22 + i * 15, 34, 13, 'd-fill', 3) +
    `<circle cx="${cx + 10}" cy="${cy - 15.5 + i * 15}" r="2" fill="${C.green}"/>`).join('') +
  (name ? label(cx, cy + 38, name, sub) : '');

const cloud = (cx, cy, name, sub) => {
  const parts = [[-24, 6, 12], [-6, -6, 17], [16, 0, 14], [30, 8, 10]];
  const stroke = parts.map(([dx, dy, r]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}" class="d-fill" stroke-width="1.5"/>`).join('') +
    rect(cx - 24, cy + 6, 54, 12, 'd-fill', 0);
  const fill = parts.map(([dx, dy, r]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r - 1.5}" fill="var(--bg-elev)"/>`).join('') +
    `<rect x="${cx - 24}" y="${cy + 4}" width="54" height="12.5" fill="var(--bg-elev)"/>`;
  return stroke + fill + (name ? label(cx + 3, cy + 38, name, sub) : '');
};

const firewall = (cx, cy, name, sub) =>
  rect(cx - 22, cy - 20, 44, 40, 'd-fill', 4) +
  path(`M${cx - 22} ${cy - 7} H${cx + 22} M${cx - 22} ${cy + 7} H${cx + 22} M${cx - 6} ${cy - 20} V${cy - 7} M${cx + 10} ${cy - 7} V${cy + 7} M${cx - 8} ${cy + 7} V${cy + 20}`, '', `stroke="${C.red}"`) +
  (name ? label(cx, cy + 38, name, sub) : '');

const ap = (cx, cy, name, sub) =>
  rect(cx - 18, cy - 4, 36, 14, 'd-fill', 7) +
  path(`M${cx - 10} ${cy - 10} Q${cx} ${cy - 20} ${cx + 10} ${cy - 10} M${cx - 16} ${cy - 14} Q${cx} ${cy - 30} ${cx + 16} ${cy - 14}`, 'd-ink d-dash') +
  (name ? label(cx, cy + 30, name, sub) : '');

// ---------- generic builders ----------

/** Sequence (ladder) diagram — messages appear one by one. */
function sequence({ actors, msgs, w = 680, gap = 54, title = 'Sequence diagram' }) {
  const id = `ah${++uid}`;
  const n = actors.length;
  const xs = actors.map((_, i) => (n === 1 ? w / 2 : 90 + (i * (w - 180)) / (n - 1)));
  const top = 64;
  const h = top + 26 + msgs.length * gap;
  let body = arrowDefs(id);
  actors.forEach((a, i) => {
    body += line(xs[i], top, xs[i], h - 6, 'd-line', 'stroke-dasharray="4 5"');
    body += rect(xs[i] - 68, 8, 136, 46, 'd-fill', 10);
    body += T(xs[i], 28, a.name, 'd-text d-bold') + (a.sub ? T(xs[i], 44, a.sub, 'd-muted') : '');
  });
  msgs.forEach((m, k) => {
    const y = top + 34 + k * gap;
    const x1 = xs[m.from], x2 = xs[m.to];
    const color = m.color || 'var(--ink)';
    const dir = x2 > x1 ? 1 : -1;
    const mid = (x1 + x2) / 2;
    const g =
      `<line x1="${x1}" y1="${y}" x2="${x2 - dir * 2}" y2="${y}" stroke="${color}" stroke-width="2" marker-end="url(#${id})" ${m.dashed ? 'stroke-dasharray="6 4"' : ''}/>` +
      `<rect x="${mid - (m.label.length * 3.9 + 10)}" y="${y - 21}" width="${m.label.length * 7.8 + 20}" height="18" rx="9" fill="var(--bg)"/>` +
      T(mid, y - 8, m.label, 'd-text d-bold', 'middle', `style="font-size:12px;fill:${color}"`) +
      (m.note ? T(mid, y + 16, m.note, 'd-muted') : '') +
      `<circle cx="${x1}" cy="${y}" r="4" fill="${color}"/>`;
    body += pop(g, 350 + k * 650);
  });
  return svg(w, h, body, title);
}

/** Vertical decision flowchart: steps = [{ q, no }]  ->  final "yes" box. */
function flowchart({ steps, done, w = 680, title = 'Flowchart' }) {
  const id = `ah${++uid}`;
  const cx = 210, gap = 84, top = 20;
  const h = top + steps.length * gap + 110;
  let body = arrowDefs(id);
  body += rect(cx - 100, top, 200, 34, 'd-fill', 17) + T(cx, top + 22, 'Start: "It\'s broken"', 'd-text d-bold');
  steps.forEach((s, i) => {
    const y = top + 70 + i * gap;
    body += pop(
      `<line x1="${cx}" y1="${y - 36}" x2="${cx}" y2="${y - 22}" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#${id})"/>` +
      `<polygon points="${cx},${y - 20} ${cx + 150},${y + 8} ${cx},${y + 36} ${cx - 150},${y + 8}" class="d-fill" stroke-width="1.5"/>` +
      T(cx, y + 6, s.q, 'd-text d-bold') + T(cx, y + 21, s.hint || '', 'd-muted') +
      `<line x1="${cx + 150}" y1="${y + 8}" x2="${cx + 218}" y2="${y + 8}" stroke="${C.red}" stroke-width="1.5" marker-end="url(#${id})"/>` +
      T(cx + 184, y + 2, 'no', 'd-muted') +
      rect(cx + 222, y - 8, 230, 32, 'd-sunk', 8, `style="stroke:${C.red}"`) + T(cx + 337, y + 12, s.no, 'd-text') +
      T(cx + 12, y + 50, 'yes', 'd-muted', 'start'),
      i * 260
    );
  });
  const yd = top + 70 + steps.length * gap - 20;
  body += pop(
    `<line x1="${cx}" y1="${yd - 20}" x2="${cx}" y2="${yd - 2}" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#${id})"/>` +
    rect(cx - 150, yd, 300, 36, '', 18, `fill="${C.green}" stroke="none"`) + T(cx, yd + 23, done, 'd-text d-bold', 'middle', 'style="fill:#fff"'),
    steps.length * 260
  );
  return svg(w, h, body, title);
}

// ---------- the diagrams ----------

function heroNetwork() {
  const links = [
    'M70 120 L200 210', 'M70 300 L200 210', 'M200 210 L330 210', 'M330 210 L480 160',
    'M480 160 L630 80', 'M480 160 L630 300', 'M200 210 L200 330',
  ];
  let b = links.map((d) => path(d, 'd-ink', 'stroke-opacity=".55"')).join('');
  b += pc(70, 120, 'laptop', '192.168.1.24') + ap(70, 300, 'wi-fi AP', 'ch 36') + sw(200, 210, 'switch', 'L2') +
    pc(200, 330, 'printer', '192.168.1.40') + router(330, 210, 'router', 'NAT · 1 hop') +
    cloud(480, 160, 'internet', 'many hops') + server(630, 80, 'web', ':443') + server(630, 300, 'dns', ':53');
  b += packet('M70 120 L200 210 L330 210 L480 160 L630 80', { dur: 4.2, color: C.signal });
  b += packet('M630 300 L480 160 L330 210 L200 210 L70 300', { dur: 4.8, offset: 1.2, color: C.green });
  b += packet('M70 300 L200 210 L200 330', { dur: 2.6, offset: 0.4, color: C.blue, r: 4 });
  b += packet('M630 80 L480 160 L330 210 L200 210 L70 120', { dur: 4.2, offset: 2.4, color: C.yellow });
  return svg(700, 400, b, 'Animated network: laptop and Wi-Fi devices send packets through a switch and router to internet servers');
}

function lanWan() {
  let b = rect(12, 24, 262, 196, 'd-line', 14, 'stroke-dasharray="6 6"') + T(28, 46, 'LAN · your home', 'd-muted', 'start');
  b += rect(410, 24, 258, 196, 'd-line', 14, 'stroke-dasharray="6 6"') + T(652, 46, 'remote data centre', 'd-muted', 'end');
  b += path('M82 92 L200 128') + path('M82 172 L200 128') + path('M222 128 L330 128') + path('M400 128 L560 128');
  b += pc(62, 92, 'laptop') + pc(62, 172, 'phone') + router(200, 128, 'router') + cloud(362, 118, 'WAN', 'the internet') + server(565, 128, 'web server');
  b += packet('M62 92 L200 128 L362 128 L565 128', { dur: 3.4 });
  b += packet('M565 128 L362 128 L200 128 L62 172', { dur: 3.4, offset: 1.7, color: C.green });
  return svg(680, 240, b, 'A LAN in a home connects through a router to the WAN (internet) and a remote server');
}

function topologies() {
  const names = [['Star', 'most LANs today'], ['Bus', 'old coax Ethernet'], ['Ring', 'metro fibre rings'], ['Mesh', 'internet core']];
  let b = '';
  names.forEach(([n, sub], i) => {
    const x0 = 8 + i * 168, cx = x0 + 78, cy = 92;
    let g = rect(x0, 8, 156, 196, 'd-sunk', 12);
    const node = (x, y, hub) => hub
      ? `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4" fill="${C.signal}"/>`
      : `<circle cx="${x}" cy="${y}" r="8" class="d-fill" stroke-width="1.5"/>`;
    if (n === 'Star') {
      const pts = [0, 72, 144, 216, 288].map((a) => [cx + 50 * Math.sin(a * Math.PI / 180), cy - 50 * Math.cos(a * Math.PI / 180)]);
      pts.forEach(([x, y]) => (g += line(cx, cy, x, y)));
      pts.forEach(([x, y]) => (g += node(x, y)));
      g += node(cx, cy, true);
    } else if (n === 'Bus') {
      g += line(x0 + 14, cy, x0 + 142, cy, 'd-ink', 'stroke-width="3"');
      [[x0 + 30, -1], [x0 + 62, 1], [x0 + 94, -1], [x0 + 126, 1]].forEach(([x, s]) => { g += line(x, cy, x, cy + s * 36) + node(x, cy + s * 36); });
    } else if (n === 'Ring') {
      g += `<circle cx="${cx}" cy="${cy}" r="48" class="d-ink" stroke-width="1.5"/>`;
      for (let k = 0; k < 6; k++) g += node(cx + 48 * Math.cos(k * Math.PI / 3), cy + 48 * Math.sin(k * Math.PI / 3));
    } else {
      const pts = [0, 72, 144, 216, 288].map((a) => [cx + 50 * Math.sin(a * Math.PI / 180), cy - 50 * Math.cos(a * Math.PI / 180)]);
      pts.forEach((p, a) => pts.slice(a + 1).forEach((q) => (g += line(p[0], p[1], q[0], q[1], 'd-ink', 'stroke-opacity=".6"'))));
      pts.forEach(([x, y]) => (g += node(x, y)));
    }
    g += T(cx, 172, n, 'd-text d-bold') + T(cx, 190, sub, 'd-muted');
    b += pop(g, i * 150);
  });
  return svg(680, 212, b, 'Four network topologies: star, bus, ring and mesh');
}

const LAYERS = [
  [7, 'Application', 'HTTP, DNS, SMTP', C.signal],
  [6, 'Presentation', 'TLS, JPEG, UTF-8', C.signal],
  [5, 'Session', 'sessions, sockets', C.signal],
  [4, 'Transport', 'TCP, UDP · ports', C.yellow],
  [3, 'Network', 'IP · routers', C.green],
  [2, 'Data Link', 'Ethernet, MAC · switches', C.blue],
  [1, 'Physical', 'cables, radio, light', C.violet],
];

function osiStack() {
  let b = '';
  const stack = (x0, side) => LAYERS.map(([n, name, ex, col], i) => {
    const y = 34 + i * 46;
    return pop(
      rect(x0, y, 220, 40, 'd-fill', 8) + `<rect x="${x0}" y="${y}" width="8" height="40" rx="3" fill="${col}"/>` +
      T(x0 + 24, y + 25, `L${n}`, 'd-text d-bold', 'start', `style="fill:${col}"`) +
      T(x0 + 58, y + 18, name, 'd-text d-bold', 'start') + T(x0 + 58, y + 33, ex, 'd-muted', 'start'),
      (side ? (6 - i) : i) * 90
    );
  }).join('');
  b += T(140, 22, 'SENDER', 'd-muted') + T(540, 22, 'RECEIVER', 'd-muted');
  b += stack(30, 0) + stack(430, 1);
  const d = 'M265 54 L265 350 L415 350 L415 54';
  b += path(d, 'd-line d-dash', `stroke="${C.signal}" stroke-width="2"`);
  b += T(272, 200, 'wrap ↓', 'd-muted', 'start') + T(408, 200, 'unwrap ↑', 'd-muted', 'end') + T(340, 372, 'bits on the wire', 'd-muted');
  b += packet(d, { dur: 5 });
  return svg(680, 384, b, 'OSI model: seven layers on sender and receiver; data travels down, across the wire, and up');
}

function encapsulation() {
  const rows = [
    ['L7 · Data', [['Data', 380, 140, 'var(--bg-elev)']]],
    ['L4 · Segment', [['TCP hdr', 300, 80, C.yellow], ['Data', 380, 140]]],
    ['L3 · Packet', [['IP hdr', 220, 80, C.green], ['TCP hdr', 300, 80, C.yellow], ['Data', 380, 140]]],
    ['L2 · Frame', [['Eth hdr', 140, 80, C.blue], ['IP hdr', 220, 80, C.green], ['TCP hdr', 300, 80, C.yellow], ['Data', 380, 140], ['FCS', 520, 56, C.blue]]],
  ];
  let b = '';
  rows.forEach(([lbl, cells], i) => {
    const y = 16 + i * 52;
    let g = T(16, y + 23, lbl, 'd-text d-bold', 'start');
    cells.forEach(([t, x, w, col]) => {
      g += `<rect x="${x}" y="${y}" width="${w}" height="34" rx="6" fill="${col || 'var(--bg-elev)'}" fill-opacity="${col && col !== 'var(--bg-elev)' ? 0.28 : 1}" stroke="var(--ink)" stroke-width="1.5"/>` +
        T(x + w / 2, y + 22, t, 'd-text');
    });
    b += pop(g, i * 450);
  });
  b += pop(T(16, 247, 'L1 · Bits', 'd-text d-bold', 'start') +
    T(140, 247, '01000101 00000000 00000101 11011100 10110011 …', 'd-text', 'start', `style="fill:${C.violet}"`), 1800);
  return svg(680, 262, b, 'Encapsulation: each layer adds its own header around the data');
}

function ipv4Anatomy() {
  const oct = [['192', '11000000'], ['168', '10101000'], ['1', '00000001'], ['10', '00001010']];
  let b = '';
  oct.forEach(([d, bin], i) => {
    const x = 30 + i * 155;
    const col = i < 3 ? C.green : C.signal;
    b += pop(rect(x, 22, 135, 60, 'd-fill', 10) + `<rect x="${x}" y="22" width="135" height="6" rx="3" fill="${col}"/>` +
      T(x + 67, 66, d, 'd-text d-bold', 'middle', 'style="font-size:28px"') + T(x + 67, 104, bin, 'd-text', 'middle', `style="letter-spacing:2px;fill:${col}"`), i * 120);
    if (i < 3) b += T(x + 145, 66, '.', 'd-text d-bold', 'middle', 'style="font-size:28px"');
  });
  b += pop(rect(30, 122, 445, 8, '', 4, `fill="${C.green}" stroke="none"`) + T(252, 152, 'NETWORK part · 24 bits → which street', 'd-text d-bold'), 600);
  b += pop(rect(495, 122, 135, 8, '', 4, `fill="${C.signal}" stroke="none"`) + T(562, 152, 'HOST · 8 bits', 'd-text d-bold') + T(562, 167, '→ which house', 'd-muted'), 750);
  b += pop(T(340, 200, 'mask 255.255.255.0  =  /24  =  24 ones then 8 zeros', 'd-text', 'middle', 'style="font-size:12px"'), 900);
  return svg(680, 214, b, 'IPv4 address 192.168.1.10/24 split into network and host parts');
}

function subnetSplit() {
  const cols = [C.green, C.blue, C.yellow, C.violet];
  let b = pop(rect(20, 20, 640, 46, 'd-fill', 10) + T(340, 40, '192.168.1.0/24', 'd-text d-bold') + T(340, 56, '256 addresses · 254 usable hosts', 'd-muted'));
  b += pop(T(340, 98, '↓ borrow 2 host bits → 2² = 4 subnets of 64', 'd-text', 'middle', `style="fill:var(--signal-ink)"`), 300);
  [['.0', '.63'], ['.64', '.127'], ['.128', '.191'], ['.192', '.255']].forEach(([a, z], i) => {
    const x = 20 + i * 162;
    b += pop(`<rect x="${x}" y="118" width="154" height="74" rx="10" fill="${cols[i]}" fill-opacity=".18" stroke="${cols[i]}" stroke-width="1.5"/>` +
      T(x + 77, 140, `${a}/26`, 'd-text d-bold') + T(x + 77, 158, `${a} → ${z}`, 'd-muted') + T(x + 77, 178, '62 usable hosts', 'd-muted'), 600 + i * 160);
  });
  return svg(680, 204, b, 'A /24 network split into four /26 subnets');
}

function ipv6Anatomy() {
  const hx = ['2001', '0db8', '85a3', '0000', '0000', '8a2e', '0370', '7334'];
  let b = '';
  hx.forEach((h, i) => {
    const x = 12 + i * 83;
    const col = i < 4 ? C.green : C.signal;
    b += pop(rect(x, 20, 74, 44, 'd-fill', 8) + `<rect x="${x}" y="20" width="74" height="5" rx="2" fill="${col}"/>` + T(x + 37, 49, h, 'd-text d-bold', 'middle', 'style="font-size:15px"'), i * 80);
  });
  b += pop(rect(12, 76, 323, 6, '', 3, `fill="${C.green}" stroke="none"`) + T(173, 100, 'network prefix /64', 'd-text d-bold'), 700);
  b += pop(rect(344, 76, 323, 6, '', 3, `fill="${C.signal}" stroke="none"`) + T(505, 100, 'interface ID (64 bits)', 'd-text d-bold'), 800);
  b += pop(T(340, 140, 'shorten: drop leading zeros, replace ONE run of zeros with ::', 'd-muted'), 1000);
  b += pop(rect(150, 152, 380, 36, 'd-sunk', 18) + T(340, 175, '2001:db8:85a3::8a2e:370:7334', 'd-text d-bold', 'middle', 'style="font-size:15px"'), 1200);
  return svg(680, 200, b, 'IPv6 address: eight hextets, a /64 prefix and a 64-bit interface ID, plus the shortened form');
}

const arp = () => sequence({
  title: 'ARP: a host broadcasts to find the MAC address of the gateway',
  actors: [{ name: 'PC A', sub: '192.168.1.10' }, { name: 'Switch', sub: 'floods broadcasts' }, { name: 'PC B', sub: '192.168.1.20' }, { name: 'Router', sub: '192.168.1.1' }],
  msgs: [
    { from: 0, to: 1, label: 'Who has 192.168.1.1?', note: 'dst MAC ff:ff:ff:ff:ff:ff (broadcast)', color: C.signal },
    { from: 1, to: 2, label: 'flooded', note: 'not me, PC B ignores it', dashed: true },
    { from: 1, to: 3, label: 'flooded', note: 'that\'s me!', dashed: true },
    { from: 3, to: 0, label: '.1 is at aa:bb:cc:00:00:01', note: 'unicast reply → PC A caches it', color: C.green },
  ],
});

function switchVlan() {
  let b = router(340, 42, '', '') + T(380, 46, 'router (inter-VLAN)', 'd-muted', 'start');
  b += line(340, 63, 340, 102, 'd-ink', 'stroke-width="4"') + T(350, 88, 'trunk · 802.1Q tags 10 + 20', 'd-muted', 'start');
  b += rect(150, 102, 380, 54, 'd-fill', 8) + T(340, 124, 'access switch', 'd-text d-bold');
  const ports = [];
  for (let i = 0; i < 8; i++) {
    const x = 174 + i * 44;
    const col = i < 4 ? C.blue : C.green;
    ports.push([x + 9, col]);
    b += `<rect x="${x}" y="134" width="18" height="14" rx="2" fill="${col}"/>` + T(x + 9, 145, String(i + 1), 'd-muted', 'middle', 'style="fill:#fff;font-size:9px"');
  }
  const pcs = [[0, 'Sales-1'], [2, 'Sales-2'], [5, 'Eng-1'], [7, 'Eng-2']];
  pcs.forEach(([p, n]) => {
    const [x, col] = ports[p];
    b += line(x, 148, x, 206, '', `stroke="${col}" stroke-width="2"`) + pc(x, 222, n);
  });
  b += packet(`M${ports[0][0]} 206 L${ports[0][0]} 150 L${ports[2][0]} 150 L${ports[2][0]} 206`, { dur: 2.6, color: C.blue });
  b += packet(`M${ports[5][0]} 206 L${ports[5][0]} 150 L340 150 L340 60 L340 150 L${ports[0][0]} 150 L${ports[0][0]} 206`, { dur: 4.4, color: C.green, offset: 1 });
  b += `<rect x="560" y="108" width="12" height="12" rx="2" fill="${C.blue}"/>` + T(580, 118, 'VLAN 10 · Sales', 'd-text', 'start');
  b += `<rect x="560" y="132" width="12" height="12" rx="2" fill="${C.green}"/>` + T(580, 142, 'VLAN 20 · Eng', 'd-text', 'start');
  b += T(560, 168, 'cross-VLAN traffic', 'd-muted', 'start') + T(560, 182, 'must go via router', 'd-muted', 'start');
  return svg(700, 272, b, 'One switch split into two VLANs; traffic between VLANs goes through the router over a trunk');
}

function routingPath() {
  let b = '';
  const edges = [[50, 130, 190, 130], [190, 130, 340, 60], [190, 130, 340, 200], [340, 60, 490, 130], [340, 200, 490, 130], [490, 130, 630, 130]];
  edges.forEach(([a, c, d, e]) => (b += line(a, c, d, e, 'd-ink', 'stroke-opacity=".5"')));
  b += path('M50 130 L190 130 L340 60 L490 130 L630 130', '', `stroke="${C.signal}" stroke-width="4" stroke-linecap="round" stroke-opacity=".85"`);
  b += T(250, 84, 'cost 10', 'd-muted') + T(250, 186, 'cost 50', 'd-muted') + T(430, 84, 'cost 10', 'd-muted') + T(430, 186, 'cost 10', 'd-muted');
  b += pc(50, 130, 'PC', '10.0.1.5') + router(190, 130, 'R1') + router(340, 60, 'R2') + router(340, 200, 'R3') + router(490, 130, 'R4') + server(630, 130, 'server', '10.0.9.8');
  b += packet('M50 130 L190 130 L340 60 L490 130 L630 130', { dur: 3.6 });
  b += pop(rect(20, 214, 300, 22, 'd-sunk', 11) + T(170, 229, 'each router: look up dest → pick next hop', 'd-text', 'middle', 'style="font-size:11px"'), 300);
  return svg(680, 270, b, 'A packet hops router to router along the lowest-cost path');
}

const handshake = () => sequence({
  title: 'TCP three-way handshake followed by data',
  actors: [{ name: 'Client', sub: '192.168.1.10:51514' }, { name: 'Server', sub: '93.184.215.14:443' }],
  msgs: [
    { from: 0, to: 1, label: 'SYN  seq=100', note: '"Can we talk?"', color: C.signal },
    { from: 1, to: 0, label: 'SYN-ACK  seq=300 ack=101', note: '"Yes, can you hear me?"', color: C.blue },
    { from: 0, to: 1, label: 'ACK  ack=301', note: '"Loud and clear." → connection ESTABLISHED', color: C.green },
    { from: 0, to: 1, label: 'DATA  GET / HTTP/1.1', note: 'every segment is acknowledged & retransmitted if lost', dashed: true },
  ],
});

function portsSockets() {
  let b = pc(70, 110, 'client', '192.168.1.10');
  b += rect(380, 20, 280, 190, 'd-fill', 12) + T(520, 44, 'server 93.184.215.14', 'd-text d-bold');
  const doors = [['22', 'SSH', C.violet], ['53', 'DNS', C.blue], ['80', 'HTTP', C.yellow], ['443', 'HTTPS', C.green]];
  doors.forEach(([p, n, col], i) => {
    const y = 62 + i * 36;
    b += `<rect x="400" y="${y}" width="56" height="28" rx="6" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="1.5"/>` +
      T(428, y + 19, ':' + p, 'd-text d-bold') + T(470, y + 19, n + (p === '443' ? ' ← web app' : ''), 'd-text', 'start');
  });
  b += path('M100 110 C 220 110, 260 178, 398 178', '', `stroke="${C.green}" stroke-width="2"`);
  b += T(230, 98, 'src 192.168.1.10:51514', 'd-muted') + T(255, 196, 'dst 93.184.215.14:443', 'd-muted');
  b += packet('M100 110 C 220 110, 260 178, 398 178', { dur: 2.4, color: C.green });
  return svg(680, 226, b, 'Ports are like apartment doors: the IP finds the building, the port finds the service');
}

function dnsFlow() {
  let b = '';
  const R = [220, 160];
  [[460, 50], [460, 160], [460, 270]].forEach(([x, y]) => (b += line(R[0], R[1], x - 26, y, 'd-ink', 'stroke-opacity=".5"')));
  b += line(84, 160, 192, 160, 'd-ink', 'stroke-opacity=".5"');
  b += pc(60, 160, 'your browser', 'example.com?') + router(220, 160, 'resolver', 'ISP / 1.1.1.1') +
    server(470, 50, 'root (.)', '') + server(470, 160, 'TLD (.com)', '') + server(470, 270, 'authoritative', 'example.com');
  const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="var(--ink)"/>` + T(x, y + 4, n, 'd-text d-bold', 'middle', 'style="fill:var(--bg);font-size:11px"');
  b += pop(badge(138, 148, '1'), 200) + pop(badge(330, 92, '2'), 500) + pop(badge(330, 148, '3'), 800) + pop(badge(330, 222, '4'), 1100) + pop(badge(138, 176, '5'), 1400);
  b += T(508, 54, '"ask .com servers"', 'd-muted', 'start') + T(508, 164, '"ask ns1.example"', 'd-muted', 'start') + T(508, 274, '"93.184.215.14"', 'd-muted', 'start');
  b += packet('M84 160 L220 160 L434 50 L220 160 L434 160 L220 160 L434 270 L220 160 L84 160', { dur: 7 });
  b += pop(rect(110, 228, 210, 40, 'd-sunk', 10) + T(215, 245, 'answer cached for its TTL', 'd-text', 'middle', 'style="font-size:11px"') + T(215, 260, 'next lookup = instant', 'd-muted'), 1600);
  return svg(680, 322, b, 'DNS resolution: browser asks a resolver, which asks root, TLD, then the authoritative server');
}

const dora = () => sequence({
  title: 'DHCP DORA: Discover, Offer, Request, Acknowledge',
  actors: [{ name: 'New laptop', sub: 'no IP yet (0.0.0.0)' }, { name: 'DHCP server', sub: 'usually your router' }],
  msgs: [
    { from: 0, to: 1, label: 'D · DISCOVER', note: 'broadcast: "any DHCP servers out there?"', color: C.signal },
    { from: 1, to: 0, label: 'O · OFFER 192.168.1.50', note: '+ mask, gateway, DNS, lease 24h', color: C.blue },
    { from: 0, to: 1, label: 'R · REQUEST .50', note: '"I\'ll take that one, please"', color: C.yellow },
    { from: 1, to: 0, label: 'A · ACK', note: 'lease confirmed → laptop configures itself', color: C.green },
  ],
});

function nat() {
  let b = rect(12, 14, 200, 232, 'd-line', 14, 'stroke-dasharray="6 6"') + T(24, 34, 'private LAN', 'd-muted', 'start');
  const ips = ['192.168.1.10', '192.168.1.11', '192.168.1.12'];
  ips.forEach((ip, i) => { const y = 64 + i * 66; b += line(84, y, 300, 130, 'd-ink', 'stroke-opacity=".45"') + pc(62, y, '', '') + T(62, y + 32, ip, 'd-muted'); });
  b += line(322, 130, 450, 130) + line(510, 130, 610, 130);
  b += router(300, 130, 'NAT router', 'public 203.0.113.7') + cloud(478, 122, 'internet') + server(620, 130, 'server');
  b += pop(rect(212, 196, 176, 44, 'd-sunk', 8) + T(300, 214, '.10:51000 ↔ :62001', 'd-text', 'middle', 'style="font-size:11px"') + T(300, 230, 'translation table', 'd-muted'), 400);
  b += pop(T(470, 30, 'before: src 192.168.1.10:51000', 'd-muted') + T(470, 48, 'after:  src 203.0.113.7:62001', 'd-text d-bold', 'middle', `style="fill:${C.green}"`), 700);
  b += packet('M62 64 L300 130 L620 130', { dur: 3.2 });
  b += packet('M620 130 L300 130 L62 196', { dur: 3.2, offset: 1.6, color: C.green });
  return svg(680, 258, b, 'NAT: many private addresses share one public IP; the router tracks each flow in a table');
}

function firewallZones() {
  const id = `ah${++uid}`;
  let b = arrowDefs(id);
  b += rect(10, 40, 170, 170, 'd-line', 14, 'stroke-dasharray="6 6"') + T(95, 30, 'OUTSIDE · untrusted', 'd-muted');
  b += rect(500, 40, 170, 170, 'd-line', 14, `stroke-dasharray="6 6" style="stroke:${C.green}"`) + T(585, 30, 'INSIDE · trusted', 'd-muted');
  b += rect(240, 222, 200, 104, 'd-line', 14, `stroke-dasharray="6 6" style="stroke:${C.yellow}"`) + T(340, 342, 'DMZ · public services', 'd-muted');
  b += cloud(92, 118, 'internet') + firewall(340, 125) + T(340, 92, 'firewall · stateful', 'd-text d-bold') + server(340, 268, '') + T(380, 268, 'web :443', 'd-text', 'start');
  b += pc(560, 100, '') + pc(620, 160, '') + server(560, 175, '');
  // allowed: internet -> DMZ 443
  b += path('M150 125 L316 125', '', `stroke="${C.green}" stroke-width="2.5"`) + path('M340 147 L340 236', '', `stroke="${C.green}" stroke-width="2.5" marker-end="url(#${id})"`);
  b += packet('M150 125 L340 125 L340 236', { dur: 2.4, color: C.green });
  // denied: internet -> inside
  b += path('M370 118 L490 118', '', `stroke="${C.red}" stroke-width="2.5" stroke-dasharray="6 5"`);
  b += `<g stroke="${C.red}" stroke-width="4" stroke-linecap="round"><path d="M425 106 L449 130 M449 106 L425 130"/></g>`;
  b += pop(T(230, 112, 'ALLOW tcp/443', 'd-text d-bold', 'middle', `style="fill:${C.green};font-size:12px"`), 300);
  b += pop(T(437, 150, 'DENY new inbound', 'd-text d-bold', 'middle', `style="fill:${C.red};font-size:12px"`), 600);
  b += pop(path('M500 180 Q420 185 366 145', '', `stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="3 4" marker-end="url(#${id})"`) + T(585, 230, 'inside → out: allowed', 'd-muted') + T(585, 244, 'replies come back in', 'd-muted'), 900);
  return svg(680, 352, b, 'Firewall with three zones: outside, DMZ and inside; only web traffic is allowed in to the DMZ');
}

const troubleshoot = () => flowchart({
  title: 'Bottom-up troubleshooting flowchart',
  done: 'Network OK → check the app / server',
  steps: [
    { q: 'Link up / Wi-Fi joined?', hint: 'Layer 1', no: 'cable, port, radio, power' },
    { q: 'Got a valid IP?', hint: 'ipconfig / ip a', no: '169.254.x.x → DHCP problem' },
    { q: 'Ping default gateway?', hint: 'Layer 2–3 local', no: 'VLAN, switch port, ARP' },
    { q: 'Ping 8.8.8.8?', hint: 'Layer 3 remote', no: 'routing, NAT, ISP, firewall' },
    { q: 'Resolve names?', hint: 'nslookup example.com', no: 'DNS server settings' },
  ],
});

export const DIAGRAMS = {
  heroNetwork, lanWan, topologies, osiStack, encapsulation, ipv4Anatomy, subnetSplit, ipv6Anatomy,
  arp, switchVlan, routingPath, handshake, portsSockets, dnsFlow, dora, nat, firewallZones, troubleshoot,
};

export function renderDiagram(name, caption = '') {
  const fn = DIAGRAMS[name];
  if (!fn) return '';
  return `<figure class="diagram" data-diagram="${name}">${fn()}${caption ? `<figcaption>fig · ${esc(caption)}</figcaption>` : ''}<button class="replay" type="button" aria-label="Replay animation" title="Replay">↻</button></figure>`;
}
