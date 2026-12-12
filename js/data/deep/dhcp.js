export default [
  `<h4>What a DHCP lease can contain</h4>
<p>Settings are delivered as numbered <b>options</b>:</p>
<table><thead><tr><th>Option</th><th>Meaning</th></tr></thead><tbody>
<tr><td>1</td><td>Subnet mask</td></tr><tr><td>3</td><td>Router (default gateway)</td></tr>
<tr><td>6</td><td>DNS servers</td></tr><tr><td>15</td><td>Domain name</td></tr>
<tr><td>42</td><td>NTP servers</td></tr><tr><td>51</td><td>Lease time</td></tr>
<tr><td>66 / 67</td><td>TFTP server / boot file (network booting, IP phones)</td></tr></tbody></table>
<h4>Scopes, exclusions, reservations</h4>
<ul><li><b>Scope / pool</b>: the range to hand out (e.g. .100–.200).</li><li><b>Exclusions</b>: addresses never given out (gateway, printers, servers).</li><li><b>Reservations</b>: always give MAC X the same IP. This keeps central management with a predictable address.</li></ul>
<h4>A Cisco IOS DHCP pool</h4>
<pre><code>ip dhcp excluded-address 192.168.1.1 192.168.1.99
ip dhcp pool LAN
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 1.1.1.1 8.8.8.8
 lease 1</code></pre>`,

  `<h4>Why broadcasts?</h4>
<p>The client has no IP address and doesn't know the server's, so the Discover is sent from <code>0.0.0.0:68</code> to <code>255.255.255.255:67</code>. The client is identified by its MAC (the <b>chaddr</b> field) and a random transaction ID.</p>
<h4>Why "Request" after an Offer?</h4>
<p>Several DHCP servers might answer with Offers. The Request is <b>broadcast</b> so every server learns which offer was accepted; the others put their offered address back in the pool.</p>
<h4>Before using the address</h4>
<p>Many clients send an ARP probe for the new address to make sure no one else is using it (duplicate detection). If someone answers, the client sends <b>DHCPDECLINE</b> and starts again.</p>
<h4>Other DHCP messages</h4>
<ul><li><b>DHCPNAK</b>: "you can't have that" (e.g. you moved to a different subnet).</li><li><b>DHCPRELEASE</b>: client gives the address back.</li><li><b>DHCPINFORM</b>: client has an IP but wants other options.</li></ul>`,

  `<h4>Renewal timers</h4>
<ul><li><b>T1 = 50%</b> of the lease: client unicasts a Request to its server to renew.</li><li><b>T2 = 87.5%</b>: no answer yet? Broadcast to <i>any</i> server.</li><li><b>100%</b>: lease expired; stop using the address and start DORA again.</li></ul>
<p>Short leases (1–4 h) suit guest Wi-Fi with lots of churn; longer leases (8 h–8 days) suit stable offices.</p>
<h4>How a relay works</h4>
<p>The router interface receiving the broadcast (configured with <code>ip helper-address 10.0.0.5</code>) rewrites it as a <b>unicast</b> to the server, and fills in <b>giaddr</b> (its own interface IP). The server uses giaddr to pick the right pool for that subnet. One central server can serve hundreds of VLANs.</p>
<pre><code>interface vlan 20
 ip address 10.10.20.1 255.255.255.0
 ip helper-address 10.0.0.5</code></pre>
<p>Note: <code>ip helper-address</code> also forwards some other UDP broadcasts by default (TFTP, DNS, NetBIOS…).</p>`,

  `<h4>Symptoms and causes</h4>
<table><thead><tr><th>Symptom</th><th>Likely cause</th></tr></thead><tbody>
<tr><td>169.254.x.x address</td><td>No DHCP answer: server down, wrong VLAN, missing relay, pool exhausted</td></tr>
<tr><td>Wrong subnet/gateway</td><td>Rogue DHCP server on the network</td></tr>
<tr><td>Works for some users, not new ones</td><td>Pool exhausted; shorten the lease or enlarge the scope</td></tr>
<tr><td>Phone gets data VLAN address</td><td>Voice VLAN / option config issue</td></tr></tbody></table>
<h4>Useful views</h4>
<pre><code>ipconfig /all                       # lease obtained/expires, DHCP server
show ip dhcp binding                # Cisco: who has what
show ip dhcp pool                   # utilisation
show ip dhcp snooping binding       # snooping table</code></pre>
<h4>DHCP snooping in 3 lines</h4>
<pre><code>ip dhcp snooping
ip dhcp snooping vlan 10,20
interface Gi0/24
 ip dhcp snooping trust        ! uplink towards the real server</code></pre>
<p>Untrusted ports may only send client messages; any Offer arriving on them is dropped.</p>`,
];
