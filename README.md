<div align="center">

# 📦 PacketPath

### Learn networking, one packet at a time.

Bite-sized lessons · animated diagrams · instant-feedback quizzes · real engineering tools

**[🌐 Open the live site →](https://tooba26.github.io/packetpath/)**

![Static site](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20vanilla%20JS-1b1a16)
![No build](https://img.shields.io/badge/build-none%20needed-ff5a1f)
![Lessons](https://img.shields.io/badge/lessons-16-1f8a5b)
![Quiz questions](https://img.shields.io/badge/MCQs-69-2b59c3)
![PWA](https://img.shields.io/badge/works-offline-7b4bd1)

![PacketPath home page](docs/screenshots/home.png)

</div>

---

## Why PacketPath?

Most networking resources are either **too theoretical** (800-page textbooks) or **too scattered** (dozens of tabs and videos). PacketPath takes a **micro-learning** approach, written from a working network engineer's point of view:

- **Short by default:** one idea per card, about 5 minutes per lesson.
- **Visual first:** every core concept has a diagram you can watch move.
- **Prove it:** every lesson ends with a quiz that explains each answer.
- **Deep when you want it:** every slide has a *Go deeper* section, so you never have to leave to search elsewhere.
- **Free, no sign-up:** your progress is saved in your own browser.

---

## ✨ Features

### 📚 Micro-lessons: the learning path
16 lessons organised as **6 "hops"**, like a packet's route through the network:

| Hop | Module | Lessons |
|:---:|---|---|
| 1 | **Foundations** | What is a network? · The OSI model · Encapsulation & TCP/IP |
| 2 | **Addressing** | IPv4 addresses · Subnetting without tears · IPv6 essentials |
| 3 | **Local networks** | MAC addresses & ARP · Switches & VLANs |
| 4 | **Routing & transport** | Routing basics · TCP vs UDP · Ports & common protocols |
| 5 | **Core services** | DNS · DHCP & the DORA dance · NAT & private addressing |
| 6 | **Secure & operate** | Firewalls & security zones · Troubleshooting like an engineer |

Each lesson is a step-by-step player: **content cards → key-takeaways recap → quiz**.
- Navigate with buttons, **← / →** keys, or **swipe** on mobile
- A side outline shows where you are; progress bars fill as you go
- Your position is remembered, so you resume exactly where you stopped
- Analogies, "Engineer's tip" and "Watch out" callouts on the cards

### 🔍 "Go deeper" on every slide
![Go deeper section expanded](docs/screenshots/lesson-deep-dive.png)

Every one of the **64 slides** has an expandable deep dive with what you would otherwise go and search for:
- **Real device output and configs:** `show ip route`, VLAN trunks, DHCP pools, NAT/PAT, OSPF, nftables firewall rules
- **Header fields and protocol mechanics:** TCP sequence numbers, the 802.1Q tag, ARP packets, DHCP options, DNS record types
- **Troubleshooting commands:** `dig`, `ss`, `netstat`, `nmap`, `mtr`, MTU testing with `ping`
- **Security angles:** ARP spoofing, VLAN hopping, DDoS types, Zero Trust, 802.1X
- **Real-world practice:** VLSM planning, cloud subnet gotchas, DNS TTL migration tricks, the CompTIA troubleshooting method

A **⚡ Quick / 📖 Detailed** switch lets each learner choose: collapsed for fast review, or every deep dive opened automatically. The choice is remembered.

### 🎞️ Animated diagrams
![Animated TCP handshake diagram](docs/screenshots/diagram.png)

**18 hand-built SVG diagrams** where packets actually move:
topologies · LAN vs WAN · the OSI stack · encapsulation · IPv4 anatomy · subnet splitting · IPv6 anatomy · ARP ladder · switch & VLANs · routing paths · TCP handshake · ports & sockets · DNS resolution · DHCP DORA · NAT · firewall zones · troubleshooting flowchart · live hero topology.
- Light **and** dark mode, sharp at any size
- **↻ Replay** button on every diagram
- Respects "reduce motion" accessibility settings

### ✅ MCQs & the practice arena
![Quiz with instant feedback](docs/screenshots/quiz.png)

- **69 questions** with an explanation for every answer
- Options are shuffled each attempt; answer with a click or keys **1–4**
- Instant ✓ / ✗ feedback, score summary, retry
- **Practice arena** modes:
  - ⚡ **Rapid 10:** 10 random questions from everything
  - ◎ **By hop:** focus on one module
  - ✗ **Weak spots:** only questions you've previously missed (they leave once you answer correctly)
  - ⏱ **Exam mode:** 30 questions with a 20-minute timer

### 🧰 Engineer's toolbox
![Subnet calculator in dark mode](docs/screenshots/subnet-calculator.png)

| Tool | What it does |
|---|---|
| **Subnet calculator** | Accepts `10.0.0.1/24` or `10.0.0.1 255.255.255.0`. Shows network, mask, wildcard, host range, broadcast, host count, address type (private/public/CGNAT…), a **colour-coded bit view**, and a **subnet splitter** |
| **Bit flipper** | Flip 8 bits to hit random target numbers: a game that makes binary automatic. Also converts whole IPs to binary |
| **Port lookup** | Searchable table of 34 common ports, protocols and their purpose |
| **CLI cheat sheet** | Windows, Linux/macOS and Cisco IOS commands with one-click copy |

### 🗺️ Progress & motivation
![Learning path](docs/screenshots/learning-path.png)

- Completion ring, per-module counters and lesson status
- **XP** for finishing lessons and practising, plus a **daily streak** 🔥
- "Continue where you left off" on the home page
- **Packet of the day:** a daily engineering tip
- All stored locally: no account, no tracking, no backend

### 📖 Glossary & reading list
- **Glossary:** 49 terms in plain English, A–Z jump bar, live filter, each linked to the lesson that explains it
- **Bookshelf:** 12 curated books from beginner to advanced (Kurose & Ross, Odom's CCNA guide, *Network Warrior*, *TCP/IP Illustrated*, *Practical Packet Analysis*…), filterable by level, with **free-to-read** titles marked
- **Free labs & tools:** Packet Tracer, Wireshark, GNS3, Containerlab, the RFC Editor

### 🏁 Hackathon: *coming soon*
![Hackathon page](docs/screenshots/hackathon.png)

**PacketPath Hack: Route 0**, a planned 48-hour online networking hackathon:
- Live **countdown** and **"Add to calendar"** (.ics download)
- Four tracks: **Packet Detective** (pcap forensics CTF) · **Build-a-Network** · **NetAutomation** · **Secure the Perimeter**
- Timeline, preparation checklist linked to lessons, and FAQ
- Optional waitlist button: just add a form link in the config

### ⚙️ Experience & quality
- **Command palette:** `Ctrl K` (or `/`) to jump to any lesson, tool, page or glossary term
- **Dark mode** with a smooth View Transitions cross-fade
- **Responsive** from phones to wide screens

<img src="docs/screenshots/mobile.png" alt="Mobile view in dark mode" width="260" align="right"/>

- **Works offline** (PWA + service worker) and is installable
- **Fast:** no framework, no build; every page and lesson is **lazy-loaded**
- **Accessible:** keyboard navigation, focus styles, ARIA labels, reduced-motion support
- Distinctive "engineering paper" design: rack-panel cards, cable-coloured OSI layers, a traceroute-style path, an animated live topology
- **Tested:** `npm test` runs 447 checks on content integrity and subnet maths

<br clear="right"/>

---

## 🚀 Run it locally

```bash
git clone https://github.com/Tooba26/packetpath.git
cd packetpath
npm run dev                  # http://localhost:5173  (uses npx serve)
# or, without Node:
python -m http.server 8000   # http://localhost:8000
```
> ES modules need a web server; opening `index.html` straight from disk won't work.

```bash
npm test                     # validate lessons, quizzes, deep dives, diagrams and subnet maths
```

## 🌍 Deploy

It's plain static files, so any host works with zero configuration (hash routing needs no rewrites).

| Host | Steps |
|---|---|
| **GitHub Pages** (used for the live site) | Settings → Pages → Source: **GitHub Actions**. `.github/workflows/deploy.yml` deploys on every push to `main` |
| **Netlify** | Drag the folder onto app.netlify.com/drop, or connect the repo (`netlify.toml` included) |
| **Vercel** | `npx vercel`, or import the repo with framework "Other" (`vercel.json` included) |
| **Cloudflare Pages** | Connect the repo; build command empty, output directory `/` |

After a release, bump `VERSION` in `sw.js` so returning visitors get fresh files immediately.

---

## 🗂️ Project structure

```
index.html                app shell: header, footer, mount point
css/
  tokens.css              design tokens: colours, type, spacing (change the look here)
  base.css                reset, layout, header/footer, page transitions
  components.css          buttons, tiles, quiz, palette, diagrams, toasts, tables
  pages.css               page-specific layouts
js/
  app.js                  route table; each page is lazy-loaded
  core/                   router · progress store · DOM helpers · UI helpers
  components/             quiz engine · command palette · lesson tile
  pages/                  home · learn · lesson · practice · tools · glossary · books · hackathon · 404
  tools/subnet.js         pure IPv4 maths (unit-tested)
  data/
    curriculum.js         modules + lesson metadata
    lessons/<id>.js       lesson cards, takeaways, quiz
    deep/<id>.js          "Go deeper" content (one entry per card)
    diagrams.js           SVG diagram library
    glossary.js · books.js · reference.js (ports, CLI) · site.js (hackathon config)
tests/run.mjs             content + logic checks
sw.js · manifest.webmanifest   offline support / installable app
```

## ✍️ Contributing content

Everything is data-driven, so adding content means adding files, not code.

**Add a lesson**
1. Add an entry to `LESSONS` in `js/data/curriculum.js`.
2. Create `js/data/lessons/<id>.js`:
   ```js
   export default {
     cards: [{ title: 'Idea', body: '<p>HTML…</p>', diagram: 'arp', caption: 'optional' }],
     takeaways: ['…'],
     quiz: [{ q: 'Question?', options: ['a', 'b', 'c', 'd'], answer: 1, explain: 'Why.' }],
   };
   ```
3. Create `js/data/deep/<id>.js` exporting an array with one HTML string per card (`null` to skip one).
4. Optional: add a diagram function in `js/data/diagrams.js` and register it in `DIAGRAMS`.
5. Run `npm test`. It checks answer indexes, deep-dive alignment, diagram names and more.

**Configure the hackathon:** edit `js/data/site.js` (launch date, tracks, timeline, optional `signupUrl`).

Issues and pull requests are welcome: new lessons, diagrams, quiz questions, translations or fixes.

---

<div align="center">

Made with 🧡 for everyone learning networking · **[tooba26.github.io/packetpath](https://tooba26.github.io/packetpath/)**

</div>
