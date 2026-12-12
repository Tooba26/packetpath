import { html, esc } from '../core/dom.js';
import { reveal, toast } from '../core/ui.js';
import { SITE } from '../data/site.js';

const ICONS = {
  detective: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/>',
  build: '<rect x="3" y="14" width="6" height="6" rx="1"/><rect x="15" y="14" width="6" height="6" rx="1"/><rect x="9" y="3" width="6" height="6" rx="1"/><path d="M12 9v3M6 14v-2h12v2"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
};

function ics(h) {
  const start = new Date(h.launch);
  const end = new Date(start.getTime() + h.durationHours * 3600e3);
  const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PacketPath//Hackathon//EN', 'BEGIN:VEVENT',
    `UID:route0-${f(start)}@packetpath`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
    `SUMMARY:${h.name} (tentative)`, `DESCRIPTION:Networking hackathon. Check ${location.origin}${location.pathname}#/hackathon for updates.`,
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}

export default async function hackathon(root) {
  const h = SITE.hackathon;
  const launch = new Date(h.launch);
  root.innerHTML = html`
    <section class="wrap hack-hero">
      <div class="hack-grid-bg" aria-hidden="true">${Array.from({ length: 48 }, (_, i) => `<i style="--i:${i}"></i>`)}</div>
      <span class="tag tag-soon">coming soon</span>
      <h1 class="hack-title">${esc(h.name)}</h1>
      <p class="lead muted">A ${h.durationHours}-hour online hackathon for networking: forensics, design, automation and security. Beginners welcome; teams up to 4.</p>
      <div class="countdown" id="cd" aria-live="off">
        ${['days', 'hours', 'min', 'sec'].map((u) => `<div class="cd-cell"><b data-u="${u}">--</b><span class="mono xs">${u}</span></div>`)}
      </div>
      <p class="mono xs muted">tentative date: ${launch.toUTCString().replace(':00 GMT', ' UTC')}</p>
      <div class="row" style="justify-content:center">
        ${h.signupUrl ? `<a class="btn btn-signal" href="${h.signupUrl}" target="_blank" rel="noopener">Join the waitlist <span class="arrow">→</span></a>` : ''}
        <button class="btn ${h.signupUrl ? 'btn-ghost' : 'btn-signal'}" type="button" id="cal">Add to calendar 📅</button>
        <a class="btn btn-ghost" href="#/learn">Start preparing</a>
      </div>
    </section>

    <section class="wrap section">
      <p class="eyebrow">tracks</p>
      <h2 class="section-title">Four ways to compete.</h2>
      <div class="tracks">
        ${h.tracks.map((t, i) => `
          <article class="tile rack track reveal" style="--d:${i * 90}ms">
            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[t.icon]}</svg>
            <span class="tag">${esc(t.tag)}</span>
            <h3>${esc(t.title)}</h3>
            <p class="muted small">${esc(t.body)}</p>
            <span class="lock mono xs">🔒 details unlock at launch</span>
          </article>`)}
      </div>
    </section>

    <section class="wrap section split">
      <div>
        <p class="eyebrow">timeline</p>
        <h2 class="section-title">How it will run.</h2>
        <ol class="timeline">${h.timeline.map(([t, a, b], i) => `<li class="reveal" style="--d:${i * 80}ms"><span class="mono xs">${t}</span><b>${a}</b><span class="muted small">${b}</span></li>`)}</ol>
      </div>
      <div class="tile rack">
        <p class="eyebrow">get ready checklist</p>
        <ul class="checklist">
          <li><a href="#/learn/osi-model">Know the OSI layers cold</a></li>
          <li><a href="#/learn/subnetting">Subnet in your head</a> (practise with the <a href="#/tools/subnet">calculator</a>)</li>
          <li><a href="#/learn/troubleshooting">Learn the troubleshooting method</a></li>
          <li>Install <a href="https://www.wireshark.org/" target="_blank" rel="noopener">Wireshark</a> and <a href="https://www.netacad.com/cisco-packet-tracer" target="_blank" rel="noopener">Packet Tracer</a></li>
          <li>Clear your <a href="#/practice">weak spots</a> in the practice arena</li>
        </ul>
      </div>
    </section>

    <section class="wrap section">
      <p class="eyebrow">faq</p>
      <div class="faq">
        ${[
          ['Who can join?', 'Anyone: students, career-switchers and working engineers. There will be beginner-friendly challenges in every track.'],
          ['Does it cost anything?', 'No. It\'s free and online.'],
          ['What do I need?', 'A laptop, Wireshark and Packet Tracer (both free), and curiosity. Some tracks benefit from Python.'],
          ['Is the date final?', 'Not yet. The date above is tentative. Add it to your calendar and check back here for the confirmed schedule.'],
        ].map(([q, a]) => `<details class="tile tile-soft"><summary>${q}</summary><p class="muted">${a}</p></details>`)}
      </div>
    </section>`;

  // Countdown
  const cells = Object.fromEntries([...root.querySelectorAll('[data-u]')].map((b) => [b.dataset.u, b]));
  const tick = () => {
    let s = Math.max(0, Math.floor((launch - Date.now()) / 1000));
    const v = { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), min: Math.floor((s % 3600) / 60), sec: s % 60 };
    for (const [k, el] of Object.entries(cells)) {
      const t = String(v[k]).padStart(2, '0');
      if (el.textContent !== t) { el.textContent = t; el.classList.remove('flip-in'); void el.offsetWidth; el.classList.add('flip-in'); }
    }
  };
  tick();
  const timer = setInterval(tick, 1000);

  root.querySelector('#cal').addEventListener('click', () => {
    const blob = new Blob([ics(h)], { type: 'text/calendar' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'packetpath-hackathon.ics' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Calendar file downloaded 📅');
  });

  reveal(root);
  return () => clearInterval(timer);
}
