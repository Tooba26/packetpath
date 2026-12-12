import { html, esc, dailyPick } from '../core/dom.js';
import { store } from '../core/store.js';
import { countUp, reveal } from '../core/ui.js';
import { MODULES, LESSONS, lessonsIn, lessonById, totalMinutes } from '../data/curriculum.js';
import { DIAGRAMS } from '../data/diagrams.js';
import { TIPS } from '../data/glossary.js';
import { SITE } from '../data/site.js';

const PROTOCOLS = ['TCP', 'UDP', 'IPv4', 'IPv6', 'ARP', 'DNS', 'DHCP', 'NAT', 'OSPF', 'BGP', 'VLAN', '802.1Q', 'STP', 'ICMP', 'TLS', 'QUIC', 'HTTP/3', 'SSH', 'NTP', 'Wi-Fi'];

export default async function home(root) {
  const s = store.get();
  const done = LESSONS.filter((l) => store.lesson(l.id).done).length;
  const last = s.last && lessonById(s.last);
  const next = LESSONS.find((l) => !store.lesson(l.id).done) || LESSONS[0];
  const cont = last && !store.lesson(last.id).done ? last : next;
  const started = done > 0 || !!s.last;
  const pct = Math.round((done / LESSONS.length) * 100);

  root.innerHTML = html`
  <section class="wrap hero">
    <div class="hero-copy">
      <p class="eyebrow">free · bite-sized · visual</p>
      <h1 class="hero-title">Learn networking,<br/>one <span class="hl">packet</span> at a time.</h1>
      <p class="hero-sub">Five-minute lessons, animated diagrams you can actually follow, and quizzes that tell you if it stuck. Written from the perspective of a working network engineer.</p>
      <div class="row">
        <a class="btn btn-signal" href="#/learn/${cont.id}">${started ? 'Continue: ' + esc(cont.title) : 'Start lesson 1'} <span class="arrow">→</span></a>
        <a class="btn btn-ghost" href="#/learn">See the full path</a>
      </div>
      <dl class="hero-stats">
        <div><dt>lessons</dt><dd data-count="${LESSONS.length}">0</dd></div>
        <div><dt>quiz questions</dt><dd data-count="0" id="qCount">–</dd></div>
        <div><dt>minutes total</dt><dd data-count="${totalMinutes()}">0</dd></div>
      </dl>
    </div>
    <figure class="hero-visual" aria-label="Live network animation">
      <div class="hv-head mono xs"><span><span class="led led-on"></span> live topology</span><span>192.168.1.0/24</span></div>
      ${DIAGRAMS.heroNetwork()}
      <figcaption class="hv-foot mono xs muted">packets in flight · hover to pause</figcaption>
    </figure>
  </section>

  <div class="ticker" aria-hidden="true"><div class="ticker-track">${[...PROTOCOLS, ...PROTOCOLS].map((p) => `<span>${p}</span>`)}</div></div>

  <section class="wrap section">
    <p class="eyebrow">how it works</p>
    <h2 class="section-title">Micro-learning, built like a protocol.</h2>
    <div class="steps">
      ${[
        ['01', 'SYN', 'Read a byte', 'Each lesson is 3–6 short cards. One idea per card, no walls of theory.'],
        ['02', 'SYN-ACK', 'See it move', 'Animated diagrams show packets flowing, so concepts click visually.'],
        ['03', 'ACK', 'Prove it', 'Instant-feedback MCQs with explanations. Miss one? It goes to your weak-spots deck.'],
      ].map(([n, flag, t, d], i) => `
        <article class="tile rack step reveal" style="--d:${i * 120}ms">
          <div class="step-top"><span class="step-n">${n}</span><span class="tag">${flag}</span></div>
          <h3>${t}</h3><p class="muted">${d}</p>
        </article>`)}
    </div>
  </section>

  <section class="wrap section split">
    <div>
      <p class="eyebrow">the learning path</p>
      <h2 class="section-title">Six hops from zero to network-ready.</h2>
      <p class="muted">Follow the route in order, or jump to any hop. Your progress saves automatically in this browser. No account needed.</p>
      ${started ? html`
        <div class="tile tile-soft progress-card">
          <div class="row" style="justify-content:space-between">
            <div><p class="mono xs muted" style="margin:0">your progress</p><p class="big-num">${pct}%</p></div>
            <div class="row mono small"><span>⚡ ${s.xp} XP</span><span>🔥 ${s.streak.count} day streak</span></div>
          </div>
          <div class="bar"><span style="--p:${pct}%"></span></div>
          <p class="small muted" style="margin:.6rem 0 0">${done} of ${LESSONS.length} lessons complete</p>
        </div>` : ''}
    </div>
    <div class="terminal reveal" role="list" aria-label="Learning path modules">
      <p class="term-cmd"><span class="term-prompt">$</span> traceroute network-engineer</p>
      <p class="term-dim">traceroute to network-engineer, ${MODULES.length} hops max, ${LESSONS.length} lessons</p>
      ${MODULES.map((m, i) => {
        const ls = lessonsIn(m.id);
        const d = ls.filter((l) => store.lesson(l.id).done).length;
        const mins = ls.reduce((a, l) => a + l.minutes, 0);
        return `<a class="term-line" role="listitem" style="--i:${i}" href="#/learn#${m.id}">
          <span class="term-hop">${m.hop}</span>
          <span class="term-name">${m.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}</span>
          <span class="term-ms">${mins} min</span>
          <span class="term-ms">${d}/${ls.length}</span>
          <span class="term-ok">${d === ls.length ? '✓' : '·'}</span>
        </a>`;
      })}
    </div>
  </section>

  <section class="wrap section">
    <div class="bento">
      <article class="tile rack bento-tip reveal">
        <p class="eyebrow">packet of the day</p>
        <p class="tip-text">${esc(dailyPick(TIPS))}</p>
      </article>
      <a class="tile bento-tool reveal" style="--d:80ms" href="#/tools/subnet">
        <span class="mono xs muted">tool</span>
        <h3>Subnet calculator</h3>
        <p class="muted small">Network, broadcast, host range and a bit-level picture of the mask.</p>
        <p class="mono bento-demo">10.0.12.77/27 → <b>10.0.12.64</b></p>
      </a>
      <a class="tile bento-tool reveal" style="--d:140ms" href="#/tools/binary">
        <span class="mono xs muted">game</span>
        <h3>Bit flipper</h3>
        <p class="muted small">Flip 8 bits to hit the target number. Binary becomes second nature.</p>
        <p class="bits-demo mono"><i>1</i><i>1</i><i>0</i><i>0</i><i>0</i><i>0</i><i>0</i><i>0</i> = 192</p>
      </a>
      <a class="tile bento-tool reveal" style="--d:200ms" href="#/practice">
        <span class="mono xs muted">practice</span>
        <h3>Rapid-fire quiz</h3>
        <p class="muted small">10 random questions across every lesson. Builds exam stamina.</p>
      </a>
      <a class="tile bento-tool reveal" style="--d:260ms" href="#/tools/cli">
        <span class="mono xs muted">reference</span>
        <h3>CLI cheat sheet</h3>
        <p class="muted small">Windows, Linux and Cisco IOS commands, one click to copy.</p>
      </a>
    </div>
  </section>

  <section class="wrap section">
    <a class="hack-banner reveal" href="#/hackathon">
      <div>
        <span class="tag tag-soon">coming soon</span>
        <h2>${esc(SITE.hackathon.name)}</h2>
        <p>A 48-hour networking hackathon: packet forensics, network builds, automation and security tracks.</p>
      </div>
      <span class="hack-cta">Get notified <span class="arrow">→</span></span>
    </a>
  </section>`;

  countUp(root);
  reveal(root);

  // Count quiz questions without blocking first paint
  Promise.all(LESSONS.map((l) => import(`../data/lessons/${l.id}.js`))).then((mods) => {
    const n = mods.reduce((a, m) => a + m.default.quiz.length, 0);
    const el = root.querySelector('#qCount');
    if (el) { el.dataset.count = n; countUp(el.parentElement); }
  }).catch(() => {});

  // Pause the hero animation on hover (SMIL)
  const svg = root.querySelector('.hero-visual svg');
  const hv = root.querySelector('.hero-visual');
  hv.addEventListener('mouseenter', () => svg.pauseAnimations?.());
  hv.addEventListener('mouseleave', () => svg.unpauseAnimations?.());
}
