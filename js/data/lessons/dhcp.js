export default {
  cards: [
    {
      title: 'Zero-config networking',
      body: `<p><b>DHCP</b> hands out IP settings automatically: <b>IP address, subnet mask, default gateway and DNS servers</b>, all on a time-limited <b>lease</b>.</p>
<div class="callout analogy"><b>Analogy</b><p>A hotel front desk: you arrive, get a room key for a set number of nights, and return it when you leave.</p></div>`,
    },
    {
      title: 'D-O-R-A',
      body: `<p>Four messages: <b>Discover, Offer, Request, Acknowledge</b>.</p>`,
      diagram: 'dora',
      caption: 'Client uses UDP 68, server uses UDP 67',
    },
    {
      title: 'Lease renewal & relays',
      body: `<ul><li>At <b>50%</b> of the lease time the client tries to renew with its server.</li><li>DHCP Discover is a <b>broadcast</b>, and routers don't forward broadcasts. For a central server, configure a <b>DHCP relay</b> (<code>ip helper-address</code> on Cisco) on each VLAN.</li></ul>`,
    },
    {
      title: 'Troubleshooting',
      body: `<pre><code>ipconfig /release
ipconfig /renew       # Windows
sudo dhclient -r && sudo dhclient   # Linux</code></pre>
<div class="callout warn"><b>Watch out</b><p>A rogue DHCP server (like someone plugging in a home router) can hand out wrong gateways. Enable <b>DHCP snooping</b> on switches.</p></div>`,
    },
  ],
  takeaways: [
    'DHCP gives IP, mask, gateway and DNS on a lease.',
    'DORA: Discover, Offer, Request, Ack.',
    'Server UDP 67, client UDP 68.',
    'Use a relay (ip helper-address) across VLANs.',
  ],
  quiz: [
    { q: 'What does DORA stand for?', options: ['Detect, Open, Route, Accept', 'Discover, Offer, Request, Acknowledge', 'Deliver, Obtain, Reply, Assign', 'Domain, Origin, Resolve, Address'], answer: 1, explain: 'Discover → Offer → Request → Acknowledge.' },
    { q: 'Why is a DHCP relay needed when the server is on another subnet?', options: ['DHCP is encrypted', 'Discover is a broadcast and routers don\'t forward broadcasts', 'DHCP uses TCP', 'Servers can\'t have static IPs'], answer: 1, explain: 'The relay converts the broadcast into a unicast towards the server.' },
    { q: 'Which is NOT typically provided by DHCP?', options: ['Default gateway', 'DNS servers', 'The MAC address', 'Subnet mask'], answer: 2, explain: 'The MAC is burned into the network card; DHCP uses it to identify the client.' },
    { q: 'Which UDP port does the DHCP server listen on?', options: ['53', '67', '68', '123'], answer: 1, explain: 'Server: 67. Client: 68.' },
  ],
};
