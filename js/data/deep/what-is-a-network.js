// Deep dives: one entry per card, in the same order as the lesson's cards (null = none).
export default [
  `<h4>What counts as a node?</h4>
<p>Anything with a network interface: PCs, phones, printers, cameras, servers, and the network gear itself (switches, routers, access points, firewalls). Engineers split them into two groups:</p>
<ul><li><b>End devices (hosts)</b>: create or consume data. They are the source or destination.</li><li><b>Intermediary devices</b>: move data between hosts. They forward but usually don't originate traffic.</li></ul>
<h4>What counts as a link?</h4>
<table><thead><tr><th>Medium</th><th>Carries data as</th><th>Typical reach</th></tr></thead><tbody>
<tr><td>Copper (Cat5e/Cat6)</td><td>Electrical signals</td><td>100 m per run</td></tr>
<tr><td>Fibre optic</td><td>Pulses of light</td><td>Hundreds of metres to 100+ km</td></tr>
<tr><td>Wireless (Wi-Fi, 4G/5G)</td><td>Radio waves</td><td>Metres to kilometres</td></tr></tbody></table>
<h4>Why bother networking at all?</h4>
<p>Sharing <b>resources</b> (one printer, one internet line), <b>data</b> (files, databases) and <b>communication</b> (email, video calls). Almost every modern application is a networked application.</p>
<h4>Client–server vs peer-to-peer</h4>
<p>In <b>client–server</b>, dedicated servers provide services and clients request them (web, email). In <b>peer-to-peer</b>, every node can be both (BitTorrent, some games). Most of the internet is client–server.</p>`,

  `<h4>More network sizes</h4>
<table><thead><tr><th>Type</th><th>Scope</th><th>Example</th></tr></thead><tbody>
<tr><td>PAN</td><td>A few metres around a person</td><td>Bluetooth earbuds + phone</td></tr>
<tr><td>LAN / WLAN</td><td>Building or home</td><td>Office Ethernet, home Wi-Fi</td></tr>
<tr><td>CAN</td><td>Campus: several buildings</td><td>University network</td></tr>
<tr><td>MAN</td><td>A city</td><td>City-wide fibre ring</td></tr>
<tr><td>WAN</td><td>Countries/continents</td><td>Company linking offices; the internet</td></tr></tbody></table>
<h4>Ownership is the real difference</h4>
<p>You usually <b>own</b> your LAN equipment and control it fully. WAN links are usually <b>leased</b> from a service provider (ISP or telecom), so you pay for bandwidth and depend on their SLA (service level agreement).</p>
<h4>WAN technologies you'll hear about</h4>
<ul><li><b>Broadband</b>: fibre (FTTH), cable, DSL. Typical for homes and small offices.</li><li><b>MPLS</b>: a private provider network that links company sites with guaranteed performance.</li><li><b>SD-WAN</b>: software that mixes cheap internet links and MPLS and picks the best path per application.</li><li><b>VPN over the internet</b>: an encrypted tunnel that makes the public internet act like a private link.</li></ul>
<h4>So what <i>is</i> the internet?</h4>
<p>A network of networks: tens of thousands of independently run networks (<b>autonomous systems</b>, e.g. ISPs, clouds, universities) that agree to exchange traffic using IP and BGP.</p>`,

  `<h4>Physical vs logical topology</h4>
<p>The <b>physical</b> topology is how cables actually run. The <b>logical</b> topology is how data flows. Example: old hubs were physically a star but logically a bus, since every frame went to everyone.</p>
<h4>Trade-offs at a glance</h4>
<table><thead><tr><th>Topology</th><th>Pros</th><th>Cons</th></tr></thead><tbody>
<tr><td>Star</td><td>Easy to add/troubleshoot; one cable fault affects one device</td><td>Central device is a single point of failure</td></tr>
<tr><td>Bus</td><td>Cheap, little cable</td><td>One break kills everything; collisions</td></tr>
<tr><td>Ring</td><td>Predictable performance</td><td>One break can stop the ring (unless dual ring)</td></tr>
<tr><td>Full mesh</td><td>Maximum redundancy</td><td>Links grow as n(n−1)/2, so 10 nodes = 45 links</td></tr>
<tr><td>Partial mesh</td><td>Redundancy where it matters</td><td>Needs planning</td></tr></tbody></table>
<h4>What real networks look like</h4>
<p>Enterprise LANs use a <b>hierarchical</b> design: <b>access</b> switches (where users plug in) connect to <b>distribution</b> switches, which connect to a <b>core</b>. Data centres use <b>spine–leaf</b>: every leaf switch connects to every spine switch, so any server is the same number of hops from any other.</p>
<div class="callout tip"><b>Engineer's tip</b><p>Remove single points of failure where it counts: dual uplinks, two core switches, two internet providers. That's "partial mesh" in practice.</p></div>`,

  `<h4>Packet switching vs circuit switching</h4>
<p>The old telephone network used <b>circuit switching</b>: a dedicated path was reserved end to end for the whole call, even during silence. The internet uses <b>packet switching</b>: links are shared, and each packet is forwarded on its own. That makes it far more efficient, at the cost of variable delay.</p>
<h4>Anatomy of a packet</h4>
<ul><li><b>Header</b>: source/destination addresses, length, TTL, protocol, and so on</li><li><b>Payload</b>: the actual piece of your data</li><li><b>Trailer</b> (on frames): error check (FCS)</li></ul>
<h4>The four network performance words</h4>
<table><thead><tr><th>Term</th><th>Meaning</th><th>Hurts…</th></tr></thead><tbody>
<tr><td>Bandwidth</td><td>Max capacity of a link (e.g. 1 Gbps)</td><td>Big downloads</td></tr>
<tr><td>Latency</td><td>Time to get there (ms)</td><td>Gaming, calls, web feel</td></tr>
<tr><td>Jitter</td><td>Variation in latency</td><td>Voice/video quality</td></tr>
<tr><td>Packet loss</td><td>% of packets that never arrive</td><td>Everything (TCP slows down)</td></tr></tbody></table>
<h4>MTU and fragmentation</h4>
<p>If a packet is bigger than a link's MTU, IPv4 routers can <b>fragment</b> it (split it up), but that is slow and fragile. Modern hosts use <b>Path MTU Discovery</b> to find the smallest MTU on the path and size packets to fit. VPN tunnels add headers, so MTU problems ("some websites hang") are a classic VPN issue.</p>`,
];
