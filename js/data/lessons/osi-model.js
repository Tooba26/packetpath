export default {
  cards: [
    {
      title: 'Why layers?',
      body: `<p>Networking is complex, so we split it into <b>layers</b>. Each layer does one job and only talks to the layers directly above and below it. Wi-Fi can be swapped for Ethernet and your browser never notices.</p>
<div class="callout analogy"><b>Analogy</b><p>Sending a letter: you write it (app), put it in an envelope (transport), the post office adds a route (network), and a truck moves it (physical). Each step ignores the details of the others.</p></div>`,
    },
    {
      title: 'The 7 layers at a glance',
      body: `<p>Data goes <b>down</b> the stack at the sender, crosses the wire as bits, and comes <b>up</b> the stack at the receiver.</p>`,
      diagram: 'osiStack',
      caption: 'Watch the packet: down, across, up',
    },
    {
      title: 'Remember it',
      body: `<p>Top to bottom (7 → 1): <b>A</b>ll <b>P</b>eople <b>S</b>eem <b>T</b>o <b>N</b>eed <b>D</b>ata <b>P</b>rocessing.</p>
<p>Bottom to top (1 → 7): <b>P</b>lease <b>D</b>o <b>N</b>ot <b>T</b>hrow <b>S</b>ausage <b>P</b>izza <b>A</b>way.</p>
<table><thead><tr><th>Layer</th><th>Unit</th><th>Device</th></tr></thead><tbody>
<tr><td>4 Transport</td><td>Segment</td><td>Firewall (L4)</td></tr>
<tr><td>3 Network</td><td>Packet</td><td>Router</td></tr>
<tr><td>2 Data Link</td><td>Frame</td><td>Switch</td></tr>
<tr><td>1 Physical</td><td>Bit</td><td>Cable, hub, repeater</td></tr></tbody></table>`,
    },
    {
      title: 'How engineers actually use it',
      body: `<p>In real life we talk in layers: <i>"Is it a Layer 1 problem?"</i> means "check the cable". <i>"That's a Layer 7 load balancer"</i> means it understands HTTP.</p>
<div class="callout tip"><b>Engineer's tip</b><p>The real internet runs on the simpler <b>TCP/IP model</b> (4 layers), but the OSI numbers are the shared vocabulary. Learn both.</p></div>`,
    },
  ],
  takeaways: [
    'Layers split the problem; each layer serves the one above.',
    '7 Application · 6 Presentation · 5 Session · 4 Transport · 3 Network · 2 Data Link · 1 Physical.',
    'Units: segment (L4), packet (L3), frame (L2), bits (L1).',
    'Routers = L3, switches = L2.',
  ],
  quiz: [
    { q: 'At which OSI layer do routers mainly operate?', options: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 7'], answer: 2, explain: 'Routers forward packets based on IP addresses: Layer 3 (Network).' },
    { q: 'What is the data unit at Layer 2 called?', options: ['Segment', 'Frame', 'Packet', 'Bit'], answer: 1, explain: 'L2 = frame, L3 = packet, L4 = segment (TCP) or datagram (UDP).' },
    { q: 'HTTP and DNS belong to which layer?', options: ['Application', 'Transport', 'Network', 'Session'], answer: 0, explain: 'They are application-layer protocols (Layer 7).' },
    { q: 'A colleague says "it\'s a Layer 1 issue". What should you check first?', options: ['DNS records', 'Firewall rules', 'Cables, ports and link lights', 'The routing table'], answer: 2, explain: 'Layer 1 is the physical layer: cables, connectors, radio signal, power.' },
    { q: 'Which layer handles end-to-end delivery using ports?', options: ['Network', 'Transport', 'Data Link', 'Presentation'], answer: 1, explain: 'Transport (L4) uses port numbers to deliver data to the right application, via TCP or UDP.' },
  ],
};
