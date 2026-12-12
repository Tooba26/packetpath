import { html, esc, on, copyText } from '../core/dom.js';
import { store } from '../core/store.js';
import { toast } from '../core/ui.js';
import { PORTS, CLI } from '../data/reference.js';
import { parse, calc, split, intToIp, toBin } from '../tools/subnet.js';

const TABS = [
  ['subnet', 'Subnet calculator'],
  ['binary', 'Bit flipper'],
  ['ports', 'Port lookup'],
  ['cli', 'CLI cheat sheet'],
];

export default async function tools(root, { tool = 'subnet' }) {
  if (!TABS.some(([k]) => k === tool)) tool = 'subnet';
  root.innerHTML = html`
    <section class="wrap page-head">
      <div>
        <p class="eyebrow">toolbox</p>
        <h1>Tools engineers actually use.</h1>
        <p class="muted lead">Calculate, convert, look up and copy. Everything runs in your browser.</p>
      </div>
    </section>
    <div class="wrap">
      <nav class="tabs" role="tablist" aria-label="Tools">
        ${TABS.map(([k, t]) => `<a role="tab" href="#/tools/${k}" aria-selected="${k === tool}" data-tab>${t}</a>`)}
      </nav>
      <div class="tool-panel" id="panel"></div>
    </div>`;

  // keep scroll position when switching tabs
  root.querySelectorAll('[data-tab]').forEach((a) => a.addEventListener('click', () => { document.getElementById('main').dataset.keepScroll = '1'; }));

  const panel = root.querySelector('#panel');
  return { subnet: subnetTool, binary: binaryTool, ports: portsTool, cli: cliTool }[tool](panel);
}

// ---------------- Subnet calculator ----------------
function subnetTool(el) {
  el.innerHTML = html`
    <div class="tool-grid">
      <div class="tile">
        <div class="field"><label for="cidr">IP address / prefix</label>
          <input class="input mono big-input" id="cidr" value="192.168.1.77/27" spellcheck="false" autocomplete="off" placeholder="10.0.0.1/24 or 10.0.0.1 255.255.255.0"/></div>
        <div class="field" style="margin-top:var(--s-4)"><label for="pfx">Prefix: <span class="mono" id="pfxLbl"></span></label>
          <input type="range" id="pfx" min="0" max="32" value="27" class="range"/></div>
        <div class="row presets">${['10.0.0.0/8', '172.16.5.9/20', '192.168.1.77/27', '203.0.113.9/30'].map((p) => `<button class="tag" type="button" data-preset="${p}">${p}</button>`)}</div>
        <p class="xs muted" id="err" role="alert"></p>
      </div>
      <div class="tile result-tile" id="out"></div>
    </div>
    <div class="tile" style="margin-top:var(--s-5)">
      <p class="mono xs muted">bit view · <span style="color:var(--cable-green)">■ network</span> <span style="color:var(--signal-ink)">■ host</span></p>
      <div id="bits" class="bitview"></div>
    </div>
    <div class="tile" style="margin-top:var(--s-5)">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0">Split into smaller subnets</h3>
        <label class="row small">into /<select class="input mono" id="splitSel" style="width:auto;padding:.3rem .5rem"></select></label>
      </div>
      <div id="splitOut" class="split-list"></div>
    </div>`;

  const $ = (s) => el.querySelector(s);
  const input = $('#cidr');
  const range = $('#pfx');

  function update(from = 'input') {
    let v = parse(input.value);
    if (from === 'range' && v) { v.prefix = +range.value; input.value = `${intToIp(v.ip)}/${v.prefix}`; }
    if (!v) { $('#err').textContent = 'Enter an IPv4 address like 10.1.2.3/24 or 10.1.2.3 255.255.255.0'; input.classList.add('bad'); return; }
    $('#err').textContent = '';
    input.classList.remove('bad');
    range.value = v.prefix;
    $('#pfxLbl').textContent = `/${v.prefix}`;
    const r = calc(v);
    const rows = [
      ['Network', `${intToIp(r.network)}/${r.prefix}`],
      ['Subnet mask', intToIp(r.mask)],
      ['Wildcard mask', intToIp(r.wildcard)],
      ['First host', intToIp(r.first)],
      ['Last host', intToIp(r.last)],
      ['Broadcast', r.prefix >= 31 ? 'n/a' : intToIp(r.broadcast)],
      ['Total addresses', r.size.toLocaleString()],
      ['Usable hosts', r.usable.toLocaleString()],
      ['Type', r.type],
      ['Class (legacy)', r.cls],
    ];
    $('#out').innerHTML = `<dl class="kv">${rows.map(([k, val]) => `<div><dt>${k}</dt><dd class="mono">${esc(val)}<button class="copy" type="button" data-copy="${esc(val)}" aria-label="Copy ${k}">⧉</button></dd></div>`).join('')}</dl>`;

    const ipb = toBin(r.ip);
    const mb = toBin(r.mask);
    const row = (label, b) => `<div class="bitrow"><span class="mono xs muted">${label}</span><div class="bits">${[...b].map((c, i) => `<i class="${i < r.prefix ? 'n' : 'h'}${i % 8 === 7 && i < 31 ? ' gap' : ''}">${c}</i>`).join('')}</div></div>`;
    $('#bits').innerHTML = row('ip', ipb) + row('mask', mb) + row('net', toBin(r.network));

    const sel = $('#splitSel');
    const cur = +sel.value;
    const opts = [];
    for (let p = r.prefix + 1; p <= Math.min(32, r.prefix + 8); p++) opts.push(p);
    sel.innerHTML = opts.map((p) => `<option ${p === cur ? 'selected' : ''}>${p}</option>`).join('');
    drawSplit(r);
  }

  function drawSplit(r) {
    const np = +$('#splitSel').value;
    if (!np) { $('#splitOut').innerHTML = '<p class="muted small">Already a single host.</p>'; return; }
    const { list, total } = split(r.network, r.prefix, np);
    $('#splitOut').innerHTML = `<p class="small muted">${total.toLocaleString()} subnets of ${(2 ** (32 - np)).toLocaleString()} addresses${total > list.length ? ` (showing first ${list.length})` : ''}</p>
      <div class="split-grid">${list.map(([a, b], i) => `<div class="split-cell" style="--h:${(i * 37) % 360}"><b class="mono">${intToIp(a)}/${np}</b><span class="mono xs muted">${intToIp(a)} – ${intToIp(b)}</span></div>`).join('')}</div>`;
  }

  input.addEventListener('input', () => update());
  range.addEventListener('input', () => update('range'));
  $('#splitSel').addEventListener('change', () => update());
  const offs = [
    on(el, 'click', '[data-preset]', (e, b) => { input.value = b.dataset.preset; update(); }),
    on(el, 'click', '[data-copy]', async (e, b) => { if (await copyText(b.dataset.copy)) toast(`Copied ${b.dataset.copy}`); }),
  ];
  update();
  return () => offs.forEach((f) => f());
}

// ---------------- Bit flipper ----------------
function binaryTool(el) {
  let bits = [0, 0, 0, 0, 0, 0, 0, 0];
  let target = null;
  let streak = 0;
  el.innerHTML = html`
    <div class="tile flipper">
      <p class="mono xs muted">click a bit to flip it · values double from right to left</p>
      <div class="flip-row" id="flip">${[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => `<button class="flip" type="button" data-i="${i}" aria-pressed="false"><span class="fv">${v}</span><span class="fb">0</span></button>`)}</div>
      <div class="flip-out">
        <div><span class="mono xs muted">decimal</span><b id="dec">0</b></div>
        <div><span class="mono xs muted">hex</span><b id="hex">0x00</b></div>
        <div><span class="mono xs muted">binary</span><b id="bin">00000000</b></div>
      </div>
      <div class="challenge">
        <div id="goal" class="goal muted">Challenge: hit random targets as fast as you can.</div>
        <div class="row"><button class="btn btn-signal btn-sm" type="button" id="newT">New target 🎯</button><button class="btn btn-ghost btn-sm" type="button" id="clr">Clear</button><span class="mono small" id="streak"></span></div>
      </div>
    </div>
    <div class="tile" style="margin-top:var(--s-5)">
      <div class="field"><label for="ipConv">Convert a whole IP to binary</label><input class="input mono" id="ipConv" value="192.168.1.10" spellcheck="false"/></div>
      <p class="mono ip-bin" id="ipBin"></p>
      <p class="xs muted">Common mask octets: 128 · 192 · 224 · 240 · 248 · 252 · 254 · 255. Try making each one above!</p>
    </div>`;

  const $ = (s) => el.querySelector(s);
  function draw() {
    const n = bits.reduce((a, b) => a * 2 + b, 0);
    el.querySelectorAll('.flip').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(!!bits[i]));
      b.querySelector('.fb').textContent = bits[i];
    });
    $('#dec').textContent = n;
    $('#hex').textContent = '0x' + n.toString(16).toUpperCase().padStart(2, '0');
    $('#bin').textContent = bits.join('');
    if (target !== null && n === target) {
      streak++;
      store.addXp(2);
      toast(`🎯 ${target} = ${bits.join('')} · +2 XP`);
      $('#streak').textContent = `streak ×${streak}`;
      target = null;
      $('#goal').innerHTML = 'Nice! Hit <b>New target</b> to keep the streak.';
    }
  }
  function newTarget() {
    target = Math.floor(Math.random() * 256);
    $('#goal').innerHTML = `Make <b class="goal-n">${target}</b>`;
    bits = bits.map(() => 0);
    draw();
  }
  function ipBin() {
    const p = $('#ipConv').value.trim().split('.');
    $('#ipBin').innerHTML = p.length === 4 && p.every((x) => /^\d{1,3}$/.test(x) && +x < 256)
      ? p.map((x) => `<span>${(+x).toString(2).padStart(8, '0')}</span>`).join('<i>.</i>')
      : '<span class="muted">not a valid IPv4 address</span>';
  }
  el.addEventListener('click', (e) => {
    const f = e.target.closest('.flip');
    if (f) { bits[+f.dataset.i] ^= 1; draw(); }
  });
  $('#newT').addEventListener('click', newTarget);
  $('#clr').addEventListener('click', () => { bits = bits.map(() => 0); draw(); });
  $('#ipConv').addEventListener('input', ipBin);
  draw(); ipBin();
}

// ---------------- Port lookup ----------------
function portsTool(el) {
  el.innerHTML = html`
    <div class="field"><label for="pq">Search by port number, protocol or service</label>
      <input class="input mono big-input" id="pq" placeholder="e.g. 443, dns, udp, vpn" autocomplete="off"/></div>
    <p class="xs muted" id="pcount"></p>
    <div class="table-wrap"><table><thead><tr><th>Port</th><th>Proto</th><th>Service</th><th>What it's for</th></tr></thead><tbody id="ptb"></tbody></table></div>`;
  const q = el.querySelector('#pq');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const rows = PORTS.filter((r) => !s || r.join(' ').toLowerCase().includes(s));
    el.querySelector('#pcount').textContent = `${rows.length} of ${PORTS.length} ports`;
    el.querySelector('#ptb').innerHTML = rows.map(([p, pr, sv, d]) => `<tr><td class="mono"><b>${p}</b></td><td class="mono xs">${pr}</td><td>${esc(sv)}</td><td class="muted">${esc(d)}</td></tr>`).join('')
      || '<tr><td colspan="4" class="muted">No matches.</td></tr>';
  };
  q.addEventListener('input', draw);
  draw();
  q.focus();
}

// ---------------- CLI cheat sheet ----------------
function cliTool(el) {
  let os = 0;
  el.innerHTML = html`
    <div class="seg" role="group" aria-label="Operating system" style="margin-bottom:var(--s-4)">${CLI.map((c, i) => `<button type="button" data-os="${i}" aria-pressed="${i === 0}">${c.os}</button>`)}</div>
    <div class="cli-list" id="cli"></div>`;
  const draw = () => {
    el.querySelector('#cli').innerHTML = CLI[os].items.map(([cmd, d], i) => `
      <div class="cli-row reveal in" style="animation-delay:${i * 40}ms">
        <code class="cli-cmd"><span class="term-prompt">${os === 2 ? '#' : '$'}</span> ${esc(cmd)}</code>
        <span class="muted small">${esc(d)}</span>
        <button class="btn btn-ghost btn-sm" type="button" data-copy="${esc(cmd)}">Copy</button>
      </div>`).join('');
  };
  const offs = [
    on(el, 'click', '[data-os]', (e, b) => {
      os = +b.dataset.os;
      el.querySelectorAll('[data-os]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    }),
    on(el, 'click', '[data-copy]', async (e, b) => {
      if (await copyText(b.dataset.copy)) { b.textContent = 'Copied ✓'; setTimeout(() => (b.textContent = 'Copy'), 1400); }
    }),
  ];
  draw();
  return () => offs.forEach((f) => f());
}
