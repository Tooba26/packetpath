export default {
  cards: [
    {
      title: 'Routers connect networks',
      body: `<p>A <b>router</b> forwards packets <b>between</b> networks using the <b>destination IP</b>. Each router only decides the <b>next hop</b>. No single router knows the whole path.</p>`,
      diagram: 'routingPath',
      caption: 'The orange path wins because its total cost is lowest',
    },
    {
      title: 'Reading a routing table',
      body: `<table><thead><tr><th>Destination</th><th>Next hop</th><th>Via</th></tr></thead><tbody>
<tr><td>10.0.1.0/24</td><td>directly connected</td><td>Gi0/0</td></tr>
<tr><td>10.0.9.0/24</td><td>10.0.12.2 (R2)</td><td>Gi0/1</td></tr>
<tr><td>10.0.0.0/16</td><td>10.0.13.3 (R3)</td><td>Gi0/2</td></tr>
<tr><td>0.0.0.0/0</td><td>203.0.113.1 (ISP)</td><td>Gi0/3</td></tr></tbody></table>
<p><b>Longest prefix match</b>: for 10.0.9.8, both <code>/24</code> and <code>/16</code> match, so the more specific <b>/24 wins</b>.</p>`,
    },
    {
      title: 'Default gateway & default route',
      body: `<p><code>0.0.0.0/0</code> matches <b>everything</b>: it's the "if in doubt, send it here" route. On your PC, that's the <b>default gateway</b> (usually your router, e.g. <code>192.168.1.1</code>).</p>
<div class="callout analogy"><b>Analogy</b><p>Asking for directions: "I don't know where that is, but head to the motorway and ask again."</p></div>`,
    },
    {
      title: 'Static vs dynamic routing',
      body: `<ul><li><b>Static</b>: typed by an admin. Simple, but doesn't adapt to failures.</li><li><b>Dynamic</b>: routers share routes automatically:<ul><li><b>OSPF</b>: link-state, inside an organisation</li><li><b>BGP</b>: between organisations; the protocol of the internet</li></ul></li></ul>
<div class="callout tip"><b>Engineer's tip</b><p><b>TTL</b> (Time To Live) drops by 1 at every router. At 0 the packet dies, which stops loops forever. <code>traceroute</code> abuses this to reveal each hop!</p></div>`,
    },
  ],
  takeaways: [
    'Routers forward by destination IP, one hop at a time.',
    'Longest prefix match wins.',
    '0.0.0.0/0 = default route; on hosts it\'s the default gateway.',
    'Static vs dynamic (OSPF inside, BGP between networks). TTL prevents loops.',
  ],
  quiz: [
    { q: 'A router has routes 10.0.0.0/8 and 10.1.2.0/24. Where does a packet for 10.1.2.50 go?', options: ['The /8 route', 'The /24 route', 'The default route', 'It\'s dropped'], answer: 1, explain: 'Longest prefix match: /24 is more specific than /8.' },
    { q: 'What does 0.0.0.0/0 represent?', options: ['An invalid route', 'The loopback', 'The default route: matches any destination', 'A broadcast'], answer: 2, explain: 'With 0 network bits it matches everything. It\'s the last-resort route.' },
    { q: 'Which protocol routes between organisations on the internet?', options: ['OSPF', 'RIP', 'BGP', 'STP'], answer: 2, explain: 'BGP (Border Gateway Protocol) exchanges routes between autonomous systems.' },
    { q: 'Why does IP have a TTL field?', options: ['To encrypt packets', 'To stop packets looping forever', 'To set the speed', 'To pick the port'], answer: 1, explain: 'Each router decrements TTL; at 0 the packet is discarded.' },
  ],
};
