export default [
  `<h4>Step by step: sending "GET /" to a web server</h4>
<ol><li><b>Application</b>: the browser creates the HTTP request text.</li>
<li><b>Transport</b>: TCP adds a header with source port (e.g. 51514) and destination port 443, plus sequence numbers. Result: a <b>segment</b>.</li>
<li><b>Network</b>: IP adds source IP, destination IP, TTL and protocol number (6 = TCP). Result: a <b>packet</b>.</li>
<li><b>Data Link</b>: Ethernet adds source MAC, destination MAC (the gateway's!) and a type field (0x0800 = IPv4), then appends the <b>FCS</b> checksum. Result: a <b>frame</b>.</li>
<li><b>Physical</b>: the NIC turns the frame into electrical, light or radio signals.</li></ol>
<p>The receiver runs it in reverse. Each layer reads <i>its</i> header, uses a field to decide who gets the payload next (EtherType → IP, protocol 6 → TCP, port 443 → web server), and strips the header off.</p>
<h4>Overhead is real</h4>
<p>Ethernet (14 + 4 bytes) + IPv4 (20) + TCP (20+) = about <b>58 bytes</b> of headers per frame. For a 1500-byte MTU that's ~4% overhead; for tiny packets like VoIP it can be over 50%.</p>`,

  `<h4>Key header fields worth knowing</h4>
<p><b>Ethernet II frame</b>: Destination MAC (6 B) · Source MAC (6 B) · EtherType (2 B) · Payload (46–1500 B) · FCS (4 B). An 802.1Q VLAN tag adds 4 bytes between the source MAC and the EtherType.</p>
<p><b>IPv4 header</b> (20 bytes minimum): Version · Header length · DSCP (QoS priority) · Total length · Identification/Flags/Fragment offset · <b>TTL</b> · <b>Protocol</b> (1 = ICMP, 6 = TCP, 17 = UDP) · Header checksum · <b>Source IP</b> · <b>Destination IP</b>.</p>
<p><b>TCP header</b> (20 bytes minimum): Source port · Destination port · Sequence number · Acknowledgement number · Flags (SYN, ACK, FIN, RST, PSH, URG) · Window size · Checksum.</p>
<p><b>UDP header</b> (8 bytes total): Source port · Destination port · Length · Checksum. That's it!</p>
<h4>Demultiplexing in one sentence</h4>
<p>Every header contains a "next header" hint (EtherType, IP Protocol, port number) telling the receiver which handler gets the payload. That's how one wire carries many protocols to many apps.</p>`,

  `<h4>Why TCP/IP won</h4>
<p>TCP/IP was built in the 1970s for ARPANET, was simple, and was running and free (shipped in BSD Unix) while OSI protocols were still being standardised. On 1 January 1983 ARPANET switched to TCP/IP. That date is often called the birth of the internet.</p>
<h4>Protocols in each TCP/IP layer</h4>
<ul><li><b>Application</b>: HTTP(S), DNS, DHCP, SSH, SMTP, IMAP, SNMP, NTP</li><li><b>Transport</b>: TCP, UDP, QUIC</li><li><b>Internet</b>: IPv4, IPv6, ICMP, ICMPv6, IPsec</li><li><b>Link</b>: Ethernet, Wi-Fi, ARP, PPP, cellular</li></ul>
<h4>Five-layer "hybrid" model</h4>
<p>Many textbooks (including Kurose & Ross) use five layers: Application, Transport, Network, Link, Physical. That is TCP/IP with the bottom layer split in two, and it's the most practical model for day-to-day work.</p>
<h4>Try it in Wireshark</h4>
<p>Capture while loading a website, click one packet, and expand the tree. You'll see <i>Frame → Ethernet II → Internet Protocol Version 4 → Transmission Control Protocol → TLS</i>, which is the encapsulation stack, literally.</p>`,

  `<h4>Following one packet across two routers</h4>
<table><thead><tr><th>Hop</th><th>Src MAC → Dst MAC</th><th>Src IP → Dst IP</th><th>TTL</th></tr></thead><tbody>
<tr><td>PC → R1</td><td>PC → R1</td><td>10.0.1.5 → 10.0.9.8</td><td>64</td></tr>
<tr><td>R1 → R2</td><td>R1 → R2</td><td>10.0.1.5 → 10.0.9.8</td><td>63</td></tr>
<tr><td>R2 → Server</td><td>R2 → Server</td><td>10.0.1.5 → 10.0.9.8</td><td>62</td></tr></tbody></table>
<p>The router <b>de-encapsulates</b> up to L3, makes a routing decision, decrements TTL, recalculates the IPv4 header checksum, then <b>re-encapsulates</b> in a fresh frame for the next link. The next link might not even be Ethernet: it could be a fibre WAN or a 5G link.</p>
<h4>The exceptions</h4>
<ul><li><b>NAT</b> rewrites IP addresses (and often ports) at the edge.</li><li><b>Tunnels/VPNs</b> wrap the whole packet inside another IP packet with different outer addresses.</li><li><b>Proxies and load balancers</b> terminate the connection and open a new one, so the server sees the proxy's IP.</li></ul>`,
];
