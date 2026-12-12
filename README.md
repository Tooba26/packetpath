# PacketPath: learn networking, one packet at a time

A fast, static, no-build website for learning computer networking through micro-lessons, animated diagrams, MCQs and hands-on tools.

**Features**
- **Go deeper** on every slide: an expandable deep dive (details, real configs, commands, pitfalls) so learners never need to leave the site. A **Quick / Detailed** switch remembers each reader's preference.
- 16 micro-lessons in 6 "hops" (Foundations → Addressing → LAN → Routing & Transport → Services → Secure & Operate)
- 18 theme-aware animated SVG diagrams (topologies, OSI, encapsulation, ARP, VLANs, routing, TCP handshake, DNS, DHCP, NAT, firewall zones, troubleshooting flowchart…)
- 69 MCQs with explanations; Practice arena with Rapid 10, By hop, **Weak spots** (questions you missed) and a timed **Exam mode**
- Tools: Subnet calculator (with bit view and subnet splitter), Bit-flipper binary game, Port lookup, CLI cheat sheet (Windows / Linux / Cisco IOS)
- Glossary (50 terms), curated book list + free labs, Hackathon page (coming soon, with countdown and calendar file)
- Progress, XP and streaks saved in the browser (no account, no backend)
- Command palette (`Ctrl K` or `/`), keyboard + swipe navigation, dark mode, offline support (PWA), reduced-motion support

## Run locally
```bash
npm run dev          # serves on http://localhost:5173 (needs Node)
# or
python -m http.server 8000
```
Opening `index.html` directly via `file://` won't work; ES modules need a server.

## Test
```bash
npm test             # validates all lessons, quizzes, diagrams and subnet math
```

## Deploy (pick one, all free)
The site is plain static files. Publish the repository root as-is.

| Host | How |
|---|---|
| **GitHub Pages** | Push to a GitHub repo on `main` → Settings → Pages → Source: **GitHub Actions**. The included workflow (`.github/workflows/deploy.yml`) deploys on every push. |
| **Netlify** | Drag the folder onto app.netlify.com/drop, or connect the repo (`netlify.toml` included, no build command). |
| **Vercel** | `npx vercel` in this folder, or import the repo (framework: *Other*, no build). |
| **Cloudflare Pages** | Connect repo, build command empty, output directory `/`. |

Hash-based routing (`#/learn/dns`) means no server rewrites are needed anywhere.

After each deploy, bump `VERSION` in `sw.js` so returning visitors get fresh files quickly.

## Project structure
```
index.html              app shell (header, footer, mount point)
css/tokens.css          design tokens: colours, type, spacing (change the look here)
css/base.css            reset, layout, shell
css/components.css      buttons, tiles, quiz, palette, diagrams, toasts
css/pages.css           page layouts
js/app.js               routes (each page lazy-loaded)
js/core/                router, store (progress), DOM helpers, UI helpers
js/components/          quiz engine, command palette, lesson tile
js/pages/               home, learn, lesson, practice, tools, glossary, books, hackathon, 404
js/tools/subnet.js      pure IPv4 math (unit-tested)
js/data/curriculum.js   modules + lesson metadata
js/data/lessons/*.js    one file per lesson: cards, takeaways, quiz
js/data/deep/*.js       "Go deeper" content, one entry per card (same order)
js/data/diagrams.js     SVG diagram library
js/data/*.js            glossary, books, ports/CLI, site config (hackathon)
```

## Add a lesson
1. Add an entry to `LESSONS` in `js/data/curriculum.js`.
2. Create `js/data/lessons/<id>.js`:
```js
export default {
  cards: [{ title: 'Idea', body: '<p>HTML…</p>', diagram: 'arp', caption: 'optional' }],
  takeaways: ['…'],
  quiz: [{ q: 'Question?', options: ['a', 'b', 'c', 'd'], answer: 1, explain: 'Why.' }],
};
```
3. Optional: create `js/data/deep/<id>.js` exporting an array with one HTML string per card (use `null` to skip a card).
4. Optional: add a new diagram function in `js/data/diagrams.js` and register it in `DIAGRAMS`.
5. Run `npm test`.

## Hackathon
Edit `js/data/site.js`: launch date, tracks, timeline and an optional `signupUrl` (e.g. a Google Form or Tally link). When `signupUrl` is set, a "Join the waitlist" button appears.
