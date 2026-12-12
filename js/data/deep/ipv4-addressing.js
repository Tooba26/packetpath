export default [
  `<h4>Converting an octet to binary</h4>
<p>Each octet has 8 bit positions worth <b>128 64 32 16 8 4 2 1</b>. Subtract from left to right:</p>
<p><code>168</code> = 128 (left 40) + 32 (left 8) + 8 → <code>10101000</code></p>
<p>Going back, add the values where there's a 1: <code>11000000</code> = 128 + 64 = 192. Practise with the <a href="#/tools/binary">Bit flipper</a>.</p>
<h4>Why exactly 4.3 billion?</h4>
<p>2<sup>32</sup> = 4,294,967,296 addresses. Large blocks are reserved (private, multicast, experimental), so even fewer are usable. IANA handed out the last free /8 blocks to the regional registries in <b>2011</b>; today IPv4 addresses are bought and sold on a secondary market.</p>
<h4>Unicast, broadcast, multicast</h4>
<ul><li><b>Unicast</b>: one to one (most traffic).</li><li><b>Broadcast</b>: one to all on the local subnet (e.g. 192.168.1.255 for a /24, or 255.255.255.255).</li><li><b>Multicast</b>: one to a group that asked to listen (224.0.0.0–239.255.255.255), used for routing protocols and IPTV.</li></ul>`,

  `<h4>How a host decides "local or remote?"</h4>
<p>The host does a bitwise <b>AND</b> of its own IP with its mask, and of the destination IP with the same mask. If the results match, the destination is <b>local</b> (send directly after ARP); if not, it's <b>remote</b> (send to the default gateway).</p>
<p>Example, host 192.168.1.10/24:</p>
<ul><li>to 192.168.1.77 → both AND to 192.168.1.0 → <b>local</b></li><li>to 192.168.2.5 → 192.168.2.0 ≠ 192.168.1.0 → <b>remote → gateway</b></li></ul>
<h4>A short history: classful addressing</h4>
<table><thead><tr><th>Class</th><th>First octet</th><th>Default mask</th></tr></thead><tbody>
<tr><td>A</td><td>1–126</td><td>/8</td></tr><tr><td>B</td><td>128–191</td><td>/16</td></tr><tr><td>C</td><td>192–223</td><td>/24</td></tr><tr><td>D</td><td>224–239</td><td>multicast</td></tr><tr><td>E</td><td>240–255</td><td>experimental</td></tr></tbody></table>
<p>Classes wasted huge numbers of addresses, so in 1993 <b>CIDR</b> replaced them with any prefix length. You still hear "class C" used loosely to mean a /24.</p>
<h4>Static vs dynamic</h4>
<p>Servers, printers and network gear usually get <b>static</b> (fixed) addresses or DHCP reservations; laptops and phones get <b>dynamic</b> addresses from DHCP.</p>`,

  `<h4>Why private ranges exist</h4>
<p>RFC 1918 (1996) set aside three blocks that will never be assigned on the internet, so any organisation can reuse them internally. Routers on the internet drop traffic destined to them. To reach the internet, private addresses must be translated by <b>NAT</b> (see the NAT lesson).</p>
<h4>Sizes of the private blocks</h4>
<ul><li>10.0.0.0/8 → 16,777,216 addresses</li><li>172.16.0.0/12 → 1,048,576 addresses</li><li>192.168.0.0/16 → 65,536 addresses</li></ul>
<h4>Other reserved ranges you'll meet</h4>
<table><thead><tr><th>Range</th><th>Purpose</th></tr></thead><tbody>
<tr><td>100.64.0.0/10</td><td>Carrier-grade NAT (ISP side, RFC 6598)</td></tr>
<tr><td>192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24</td><td>Documentation and examples (never real)</td></tr>
<tr><td>224.0.0.0/4</td><td>Multicast</td></tr>
<tr><td>240.0.0.0/4</td><td>Reserved</td></tr></tbody></table>
<div class="callout tip"><b>Engineer's tip</b><p>Plan private addressing to avoid overlaps. Two companies that both used 192.168.1.0/24 will suffer when they merge or connect over VPN. Many enterprises pick unusual 10.x ranges for this reason.</p></div>`,

  `<h4>Network and broadcast addresses</h4>
<p>In every subnet the <b>first</b> address (all host bits 0) names the network itself, and the <b>last</b> (all host bits 1) is the broadcast. Neither can be given to a host. That's why a /24 has 254 usable hosts, not 256.</p>
<h4>Loopback in practice</h4>
<p>Developers use <code>127.0.0.1</code> (or <code>localhost</code>) to run servers only reachable from their own machine. Routers also have <b>loopback interfaces</b>: virtual interfaces that never go down, used as stable router IDs and management addresses.</p>
<h4>0.0.0.0 has two meanings</h4>
<ul><li>As a <b>source</b>: "I don't have an address yet" (used in DHCP Discover).</li><li>As a <b>listening address</b>: "all my interfaces" (a server bound to 0.0.0.0:80 accepts on every IP).</li><li>As a <b>route</b>, 0.0.0.0/0 means "everything", which is the default route.</li></ul>
<h4>Checking your own address</h4>
<pre><code>ipconfig            # Windows
ip -4 addr          # Linux
ifconfig            # macOS</code></pre>
<p>Your <b>public</b> address is different: it's what websites see after NAT. Search "what is my IP" to see it.</p>`,
];
