export default [
  `<h4>What a router does with every packet</h4>
<ol><li>Receives the frame; checks FCS; strips the L2 header.</li><li>Checks the IP header; <b>decrements TTL</b> (drops it and sends ICMP "Time exceeded" if it reaches 0).</li><li>Looks up the destination IP in the routing table (<b>longest prefix match</b>).</li><li>Finds the next-hop IP and exit interface; ARPs for the next hop's MAC if needed.</li><li>Builds a new frame and sends it out.</li></ol>
<p>Modern routers do this in hardware (ASICs) millions of times per second, using a <b>FIB</b> (Forwarding Information Base) built from the routing table.</p>
<h4>Where routes come from</h4>
<ul><li><b>Connected</b>: subnets on the router's own interfaces (code <code>C</code>)</li><li><b>Local</b>: the router's own IPs as /32s (code <code>L</code>)</li><li><b>Static</b>: typed by an admin (code <code>S</code>)</li><li><b>Dynamic</b>: learned from a routing protocol (<code>O</code> OSPF, <code>B</code> BGP, <code>D</code> EIGRP)</li></ul>
<h4>Hop-by-hop independence</h4>
<p>Each router decides alone, based only on its own table. If two routers disagree (bad config), you get a <b>routing loop</b>; TTL eventually kills those packets.</p>`,

  `<h4>A real Cisco routing table</h4>
<pre><code>R1# show ip route
Gateway of last resort is 203.0.113.1 to network 0.0.0.0
S*    0.0.0.0/0 [1/0] via 203.0.113.1
C     10.0.1.0/24 is directly connected, Gi0/0
L     10.0.1.1/32 is directly connected, Gi0/0
O     10.0.9.0/24 [110/20] via 10.0.12.2, 00:14:31, Gi0/1</code></pre>
<p><code>[110/20]</code> means <b>[administrative distance / metric]</b>.</p>
<h4>How a router picks between routes</h4>
<ol><li><b>Longest prefix</b> always wins first (/24 beats /16, whatever the source).</li><li>Same prefix from different sources → lowest <b>administrative distance</b> (trustworthiness).</li><li>Same source → lowest <b>metric</b> (cost); equal metrics → <b>ECMP</b> load-sharing.</li></ol>
<table><thead><tr><th>Source</th><th>Admin distance (Cisco)</th></tr></thead><tbody>
<tr><td>Connected</td><td>0</td></tr><tr><td>Static</td><td>1</td></tr><tr><td>eBGP</td><td>20</td></tr><tr><td>EIGRP</td><td>90</td></tr><tr><td>OSPF</td><td>110</td></tr><tr><td>RIP</td><td>120</td></tr><tr><td>iBGP</td><td>200</td></tr></tbody></table>`,

  `<h4>See your own table</h4>
<pre><code>route print          # Windows
ip route             # Linux
netstat -rn          # macOS</code></pre>
<p>On a PC you'll see your subnet as "on-link" and <code>0.0.0.0/0</code> pointing to the gateway. That's a host doing routing too!</p>
<h4>Gateway redundancy</h4>
<p>If the one default gateway dies, every host loses off-subnet access. <b>First-hop redundancy protocols</b> fix this: two routers share a <b>virtual IP</b> (e.g. 10.10.10.1) that hosts use as their gateway:</p>
<ul><li><b>HSRP</b> (Cisco), <b>VRRP</b> (open standard), <b>GLBP</b> (Cisco, load-balancing)</li></ul>
<p>If the active router fails, the standby takes over the virtual IP and MAC within seconds; hosts don't notice.</p>
<h4>A floating static route</h4>
<p>A backup route with a higher admin distance only gets used when the primary disappears:</p>
<pre><code>ip route 0.0.0.0 0.0.0.0 203.0.113.1        ! primary ISP
ip route 0.0.0.0 0.0.0.0 198.51.100.1 250   ! backup ISP</code></pre>`,

  `<h4>Routing protocol families</h4>
<table><thead><tr><th>Type</th><th>Idea</th><th>Examples</th></tr></thead><tbody>
<tr><td>Distance vector</td><td>Tell neighbours what you know ("routing by rumour")</td><td>RIP, EIGRP (advanced DV)</td></tr>
<tr><td>Link state</td><td>Everyone shares a full map, each runs Dijkstra's shortest-path algorithm</td><td>OSPF, IS-IS</td></tr>
<tr><td>Path vector</td><td>Advertise the full AS path; policy-driven</td><td>BGP</td></tr></tbody></table>
<h4>IGP vs EGP</h4>
<p><b>IGPs</b> (OSPF, IS-IS, EIGRP) route <i>inside</i> one organisation and optimise for speed/cost. <b>BGP</b> routes <i>between</i> organisations (autonomous systems, each with an AS number) and optimises for <b>policy</b>: business relationships, who pays whom.</p>
<h4>Minimal OSPF config</h4>
<pre><code>router ospf 1
 router-id 1.1.1.1
 network 10.0.0.0 0.0.255.255 area 0</code></pre>
<h4>How traceroute works</h4>
<p>It sends packets with TTL = 1, 2, 3… Each router that drops one (TTL hit 0) replies with ICMP "Time exceeded", revealing itself. Windows <code>tracert</code> uses ICMP; Linux/macOS <code>traceroute</code> uses UDP by default.</p>`,
];
