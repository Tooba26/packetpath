export default [
  `<h4>Reading a MAC address</h4>
<p><code>3c:22:fb:9a:10:4e</code> = 6 bytes. The first 3 bytes (<code>3c:22:fb</code>) are the <b>OUI</b> (Organizationally Unique Identifier) assigned by the IEEE to a manufacturer; the last 3 are assigned by that vendor. You can look up OUIs in public IEEE registries.</p>
<h4>Formats you'll see</h4>
<ul><li><code>3c:22:fb:9a:10:4e</code> (Linux/macOS)</li><li><code>3C-22-FB-9A-10-4E</code> (Windows)</li><li><code>3c22.fb9a.104e</code> (Cisco)</li></ul>
<h4>Special MACs</h4>
<ul><li><code>ff:ff:ff:ff:ff:ff</code>: broadcast.</li><li>The lowest bit of the first byte = 1 → <b>multicast</b> (e.g. <code>01:00:5e:…</code> for IPv4 multicast).</li><li>The second-lowest bit = 1 → <b>locally administered</b>, i.e. software-set, not burned in.</li></ul>
<h4>MAC randomisation</h4>
<p>Modern phones and laptops use a <b>random MAC per Wi-Fi network</b> for privacy, so you can't rely on a MAC to identify a phone across networks (or sometimes across days). This matters for DHCP reservations and Wi-Fi access control.</p>`,

  `<h4>Inside an ARP packet</h4>
<p>ARP runs directly over Ethernet (EtherType <code>0x0806</code>), not over IP. Key fields: operation (1 = request, 2 = reply), sender MAC, sender IP, target MAC (zeros in a request), target IP.</p>
<h4>Full sequence, first ping to the gateway</h4>
<ol><li>PC checks its ARP cache for 192.168.1.1, and it's not there.</li><li>Broadcasts "Who has 192.168.1.1? Tell 192.168.1.10".</li><li>Every host on the VLAN receives it; the router recognises its IP.</li><li>Router <b>also learns</b> the PC's MAC from the request (saves a lookup later).</li><li>Router unicasts the reply; the PC caches it and sends the queued ping.</li></ol>
<p>That's why the very first ping sometimes shows a slightly higher time, or even one "Request timed out".</p>
<h4>Gratuitous ARP</h4>
<p>A host announces its own IP-to-MAC mapping unprompted. It's used to detect duplicate IPs at boot, and by redundant routers/firewalls (HSRP, VRRP) to tell switches "the gateway moved to me" after a failover.</p>`,

  `<h4>Reading the cache</h4>
<pre><code>C:\\> arp -a
Interface: 192.168.1.10
  Internet Address      Physical Address      Type
  192.168.1.1           aa-bb-cc-00-00-01     dynamic
  192.168.1.255         ff-ff-ff-ff-ff-ff     static</code></pre>
<p><b>Dynamic</b> entries are learned and expire (often after a few minutes; Linux ages them by reachability state). <b>Static</b> entries are manual or built-in.</p>
<h4>Useful commands</h4>
<pre><code>arp -d *                 # Windows: clear cache (admin)
ip neigh flush all       # Linux: clear cache
show ip arp              # Cisco router</code></pre>
<h4>Classic ARP problems</h4>
<ul><li><b>Duplicate IP</b>: two devices answer for the same IP; connectivity flaps. Windows warns about an "IP address conflict".</li><li><b>Stale entry</b> after replacing a device with the same IP: clear the cache or wait.</li><li><b>Wrong mask</b> on a host: it ARPs for remote IPs as if they were local, and nobody replies.</li></ul>`,

  `<h4>How ARP spoofing works</h4>
<p>The attacker sends forged ARP replies: to the victim "the gateway is at <i>attacker's MAC</i>", and to the gateway "the victim is at <i>attacker's MAC</i>". Hosts accept unsolicited replies and update their caches, so all traffic now flows through the attacker (<b>man-in-the-middle</b>). Tools like Ettercap and Bettercap automate this, which is why it's a classic lab exercise.</p>
<h4>Defences</h4>
<ul><li><b>Dynamic ARP Inspection (DAI)</b>: the switch checks ARP replies against the DHCP snooping table and drops forged ones.</li><li><b>DHCP snooping</b>: builds that trusted IP↔MAC↔port table.</li><li><b>Port security / 802.1X</b>: control who can plug in at all.</li><li><b>Encryption (TLS, VPN)</b>: even if intercepted, the traffic can't be read or modified unnoticed.</li><li><b>Static ARP entries</b> for critical devices in small setups.</li></ul>
<div class="callout tip"><b>Lab idea</b><p>In an isolated lab (never on a network you don't own), run Wireshark while a spoofing tool runs. You'll see duplicate replies for the gateway's IP, and Wireshark flags "duplicate use of IP detected".</p></div>`,
];
