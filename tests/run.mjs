// Content + logic checks. Run: npm test  (no dependencies)
import { LESSONS, MODULES } from '../js/data/curriculum.js';
import { DIAGRAMS } from '../js/data/diagrams.js';
import { GLOSSARY } from '../js/data/glossary.js';
import { parse, calc, intToIp, split } from '../js/tools/subnet.js';

let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.error('✗', msg); } };

const ids = new Set(LESSONS.map((l) => l.id));
ok(ids.size === LESSONS.length, 'duplicate lesson ids');
for (const l of LESSONS) {
  ok(MODULES.some((m) => m.id === l.module), `${l.id}: unknown module ${l.module}`);
  const { default: d } = await import(`../js/data/lessons/${l.id}.js`);
  ok(d.cards?.length >= 2, `${l.id}: needs cards`);
  ok(d.takeaways?.length >= 2, `${l.id}: needs takeaways`);
  ok(d.quiz?.length >= 3, `${l.id}: needs ≥3 quiz questions`);
  const deep = (await import(`../js/data/deep/${l.id}.js`).catch(() => ({ default: [] }))).default;
  ok(deep.length === d.cards.length, `${l.id}: deep dives (${deep.length}) must align with cards (${d.cards.length})`);
  deep.forEach((h, i) => ok(h === null || (typeof h === 'string' && h.length > 200), `${l.id} deep ${i}: too short`));
  for (const c of d.cards) if (c.diagram) ok(DIAGRAMS[c.diagram], `${l.id}: missing diagram ${c.diagram}`);
  d.quiz.forEach((q, i) => {
    ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${l.id} q${i}: bad answer index`);
    ok(new Set(q.options).size === q.options.length, `${l.id} q${i}: duplicate options`);
    ok(q.explain, `${l.id} q${i}: missing explanation`);
  });
}
for (const [name, fn] of Object.entries(DIAGRAMS)) {
  const s = fn();
  ok(s.startsWith('<svg') && s.endsWith('</svg>') && !s.includes('NaN') && !s.includes('undefined'), `diagram ${name} renders cleanly`);
}
for (const [t, , lid] of GLOSSARY) ok(!lid || ids.has(lid), `glossary ${t}: unknown lesson ${lid}`);

const r = calc(parse('192.168.1.77/27'));
ok(intToIp(r.network) === '192.168.1.64', 'subnet network');
ok(intToIp(r.broadcast) === '192.168.1.95', 'subnet broadcast');
ok(r.usable === 30 && intToIp(r.first) === '192.168.1.65' && intToIp(r.last) === '192.168.1.94', 'subnet hosts');
const r2 = calc(parse('10.9.8.7 255.255.240.0'));
ok(r2.prefix === 20 && intToIp(r2.network) === '10.9.0.0' && intToIp(r2.broadcast) === '10.9.15.255', 'mask notation');
ok(calc(parse('0.0.0.0/0')).size === 2 ** 32, '/0');
ok(calc(parse('8.8.8.8/32')).usable === 1, '/32');
ok(calc(parse('255.255.255.255/1')).network === 2 ** 31, 'high addresses stay unsigned');
ok(calc(parse('172.20.1.1/16')).type.startsWith('Private'), 'private detection');
ok(calc(parse('172.32.1.1/16')).type === 'Public', 'public detection');
ok(parse('300.1.1.1/24') === null && parse('1.2.3/24') === null && parse('1.2.3.4/33') === null, 'invalid input rejected');
ok(split(ipToNet('192.168.1.0'), 24, 26).list.length === 4, 'split /24 → 4×/26');
function ipToNet(s) { return parse(s + '/32').ip; }

console.log(`${checks - fails}/${checks} checks passed`);
process.exit(fails ? 1 : 0);
