export default [
  `<h4>How big is 2<sup>128</sup>?</h4>
<p>340,282,366,920,938,463,463,374,607,431,768,211,456 addresses. A single standard /64 LAN contains 2<sup>64</sup> addresses, which is four billion times the <i>entire</i> IPv4 internet.</p>
<h4>What else IPv6 improves</h4>
<ul><li><b>No NAT needed</b>: every device can have a globally unique address (firewalls still protect it).</li><li><b>Simpler, fixed 40-byte header</b>: faster processing; extra options go in extension headers.</li><li><b>No router fragmentation</b>: only the sender fragments, using Path MTU Discovery.</li><li><b>Auto-configuration (SLAAC)</b> built in.</li><li><b>No broadcast</b>: smarter multicast instead.</li></ul>
<h4>Adoption today</h4>
<p>Google measures roughly <b>45–50%</b> of its users reaching it over IPv6. Mobile networks lead because they ran out of IPv4 first. Most networks run <b>dual stack</b> (IPv4 and IPv6 side by side) during the long transition.</p>`,

  `<h4>Hexadecimal refresher</h4>
<p>One hex digit = 4 bits (0–9 then a–f for 10–15). One hextet = 4 hex digits = 16 bits. 8 hextets × 16 bits = 128 bits.</p>
<h4>The standard split</h4>
<ul><li><b>Global routing prefix</b> (often /48): assigned to a site by its ISP.</li><li><b>Subnet ID</b> (16 bits, /48 → /64): the site creates up to 65,536 subnets.</li><li><b>Interface ID</b> (64 bits): the host part.</li></ul>
<h4>How hosts create their interface ID</h4>
<ul><li><b>EUI-64</b> (older): derived from the MAC address by inserting <code>fffe</code> in the middle and flipping one bit. Easy to trace, so bad for privacy.</li><li><b>Privacy / random IDs</b> (modern default in Windows, macOS, iOS, Android): random, changed regularly.</li><li><b>DHCPv6</b>: assigned by a server, like IPv4 DHCP.</li></ul>
<p>Prefix lengths use the same slash notation as IPv4: <code>2001:db8:abcd:12::/64</code>.</p>`,

  `<h4>Worked examples</h4>
<table><thead><tr><th>Full</th><th>Shortened</th></tr></thead><tbody>
<tr><td>2001:0db8:0000:0000:0000:ff00:0042:8329</td><td>2001:db8::ff00:42:8329</td></tr>
<tr><td>0000:0000:0000:0000:0000:0000:0000:0001</td><td>::1</td></tr>
<tr><td>0000:0000:0000:0000:0000:0000:0000:0000</td><td>::</td></tr>
<tr><td>2001:0db8:0000:0001:0000:0000:0000:0001</td><td>2001:db8:0:1::1</td></tr></tbody></table>
<h4>Why only one "::"?</h4>
<p>If you used it twice, e.g. <code>2001::1::2</code>, there'd be no way to know how many zero groups each "::" stands for. The address would be ambiguous.</p>
<h4>Preferred style (RFC 5952)</h4>
<ul><li>Use <b>lowercase</b> hex.</li><li>Compress the <b>longest</b> run of zeros; if tied, the first one.</li><li>Don't use :: for a single zero group (write <code>0</code>).</li></ul>
<p>In URLs, wrap IPv6 in brackets: <code>http://[2001:db8::1]:8080/</code>.</p>`,

  `<h4>NDP: what replaced ARP</h4>
<p>Neighbor Discovery (ICMPv6) handles several jobs:</p>
<ul><li><b>Neighbor Solicitation/Advertisement</b>: find a neighbour's MAC (ARP's job).</li><li><b>Router Solicitation/Advertisement</b>: routers announce prefixes and the default gateway.</li><li><b>Duplicate Address Detection</b>: check nobody else is using the address.</li></ul>
<h4>SLAAC in four steps</h4>
<ol><li>Host creates a <b>link-local</b> fe80:: address.</li><li>Sends a <b>Router Solicitation</b> to ff02::2 (all routers).</li><li>Router replies with a <b>Router Advertisement</b> containing the /64 prefix.</li><li>Host combines prefix + interface ID → global address, done with no DHCP server.</li></ol>
<h4>Useful multicast groups</h4>
<p><code>ff02::1</code> all nodes · <code>ff02::2</code> all routers · <code>ff02::1:2</code> DHCPv6 servers</p>
<div class="callout warn"><b>Security note</b><p>ICMPv6 is essential: blocking it all (as people sometimes did with ICMP in IPv4) breaks IPv6. Filter carefully instead.</p></div>`,
];
