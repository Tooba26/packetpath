export default {
  cards: [
    {
      title: 'A network = things that talk',
      body: `<p>A <b>network</b> is two or more devices (<b>nodes</b>) connected by <b>links</b> so they can share data. Your phone, laptop, smart TV and the router at home already form one.</p>
<div class="callout analogy"><b>Analogy</b><p>Nodes are houses, links are roads, and data packets are cars driving between them.</p></div>`,
    },
    {
      title: 'LAN vs WAN',
      body: `<p>A <b>LAN</b> (Local Area Network) covers a small area you control: a home, office or campus. A <b>WAN</b> (Wide Area Network) connects LANs over long distances. The internet is the biggest WAN of all.</p>`,
      diagram: 'lanWan',
      caption: 'Packets leave your LAN through the router and cross the WAN',
    },
    {
      title: 'Topologies: the shape of a network',
      body: `<p>Topology is how the nodes are wired together. Modern LANs are almost always a <b>star</b> with a switch in the middle. The internet core is a <b>partial mesh</b>, so there are many paths and no single point of failure.</p>`,
      diagram: 'topologies',
      caption: 'Orange square = central switch/hub',
    },
    {
      title: 'Packets, not streams',
      body: `<p>Data isn't sent as one big blob. It is chopped into small <b>packets</b>, each with a source and destination address. Packets can take different routes and get reassembled at the other end. This is called <b>packet switching</b>.</p>
<div class="callout tip"><b>Engineer's tip</b><p>Most Ethernet links carry at most 1500 bytes of payload per frame (the <b>MTU</b>). A 3 MB photo becomes roughly 2,000+ packets.</p></div>`,
    },
  ],
  takeaways: [
    'Network = nodes + links sharing data.',
    'LAN is local and yours; WAN spans distances; the internet is a WAN of WANs.',
    'Star topology dominates LANs; mesh gives redundancy.',
    'Data travels as many small packets.',
  ],
  quiz: [
    { q: 'Which best describes a LAN?', options: ['A network spanning several countries', 'A network in a limited area such as a home or office', 'Any network that uses fibre optics', 'The global internet'], answer: 1, explain: 'LAN = Local Area Network: small geographic area, usually owned by one organisation.' },
    { q: 'Which topology connects every device to a central switch?', options: ['Bus', 'Ring', 'Star', 'Full mesh'], answer: 2, explain: 'In a star, every node has its own link to a central device. One cable failing only affects one node.' },
    { q: 'Why is a mesh topology used in the internet core?', options: ['It is the cheapest', 'It has multiple paths, so one failed link doesn\'t break connectivity', 'It needs no routers', 'It uses fewer cables'], answer: 1, explain: 'Redundant paths = resilience. Routers simply route around a failed link.' },
    { q: 'What is "packet switching"?', options: ['Swapping network cables', 'Splitting data into packets that are routed independently', 'Switching between Wi-Fi and Ethernet', 'Encrypting packets'], answer: 1, explain: 'Data is broken into packets, each forwarded independently and reassembled at the destination.' },
  ],
};
