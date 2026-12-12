export default [
  `<h4>Types of firewalls</h4>
<table><thead><tr><th>Type</th><th>Looks at</th><th>Example</th></tr></thead><tbody>
<tr><td>Packet filter (ACL)</td><td>IPs, ports, protocol, one packet at a time</td><td>Router ACLs, cloud NACLs</td></tr>
<tr><td>Stateful firewall</td><td>+ connection state</td><td>iptables/nftables, AWS security groups</td></tr>
<tr><td>Next-gen firewall (NGFW)</td><td>+ application ID, users, IPS, URL filtering, TLS inspection</td><td>Palo Alto, Fortinet, Cisco Firepower</td></tr>
<tr><td>WAF</td><td>HTTP requests: SQL injection, XSS</td><td>Cloudflare WAF, ModSecurity</td></tr>
<tr><td>Host firewall</td><td>Traffic on one machine</td><td>Windows Defender Firewall, ufw</td></tr></tbody></table>
<h4>Why a DMZ?</h4>
<p>Public servers are the most likely to be hacked. In a DMZ, a compromised web server still can't freely reach internal systems; the firewall only allows specific, minimal flows (e.g. web server → database on 5432 only).</p>
<h4>Security levels</h4>
<p>Many firewalls assign trust levels per zone (e.g. inside 100, DMZ 50, outside 0). By default, traffic may flow from higher to lower, and lower to higher only if explicitly permitted.</p>`,

  `<h4>Inside the state table</h4>
<p>For each connection the firewall stores the 5-tuple, TCP state (SYN seen, established, closing…) and a timeout. Return packets are matched against this table instead of the rule list, which is faster and much safer than opening "all high ports" for replies.</p>
<h4>Writing ACLs that work</h4>
<ul><li><b>Order matters</b>: most specific rules first; first match wins.</li><li>Every ACL ends with an invisible <b>deny any</b>. Forget a permit and you block everything else.</li><li><b>Standard ACLs</b> (Cisco, source IP only) go close to the destination; <b>extended ACLs</b> (source, destination, protocol, port) go close to the source.</li><li>Document each rule: who asked, why, when to review.</li></ul>
<h4>Linux example (nftables)</h4>
<pre><code>table inet filter {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    iif lo accept
    tcp dport { 22, 443 } accept
  }
}</code></pre>`,

  `<h4>Zero Trust in practice</h4>
<ul><li>Strong identity for every user <b>and</b> device (SSO + MFA + device health checks).</li><li>Access granted per application, not per network ("ZTNA" replaces broad VPN access).</li><li>Continuous verification and logging; assume breach.</li></ul>
<h4>Network access control: 802.1X</h4>
<p>Switch ports and Wi-Fi only open after the device authenticates (with a certificate or username/password) to a RADIUS server, which can also assign the right VLAN. WPA2/WPA3-<b>Enterprise</b> on Wi-Fi is 802.1X.</p>
<h4>Microsegmentation</h4>
<p>Instead of a few big zones, apply policy per workload, for example "web servers may only talk to app servers on 8443". This is common in data centres and Kubernetes (network policies) to stop <b>lateral movement</b>.</p>
<h4>Don't forget the basics</h4>
<p>Change default passwords, disable unused ports and services, patch network OS images, back up configs, and centralise logs (syslog/SIEM).</p>`,

  `<h4>More threats, briefly</h4>
<ul><li><b>MAC flooding</b>: fill the switch MAC table so it floods everything → port security limits MACs per port.</li><li><b>VLAN hopping</b>: abuse DTP or the native VLAN → disable DTP, use an unused native VLAN.</li><li><b>DNS spoofing / cache poisoning</b> → DNSSEC, trusted resolvers, DoH/DoT.</li><li><b>Rogue access points / evil twins</b> → wireless IDS, 802.1X, user awareness.</li><li><b>Brute force on SSH/RDP</b> → VPN only, MFA, key auth, rate limits.</li></ul>
<h4>DDoS in three flavours</h4>
<ul><li><b>Volumetric</b> (UDP floods, amplification via DNS/NTP/memcached) fills the pipe. Needs upstream scrubbing or a CDN.</li><li><b>Protocol</b> (SYN floods) exhausts state tables. SYN cookies and firewalls help.</li><li><b>Application</b> (HTTP floods) exhausts servers. WAF, rate limiting and caching help.</li></ul>
<h4>IDS vs IPS</h4>
<p>An <b>IDS</b> watches a copy of traffic and alerts (Snort, Suricata, Zeek); an <b>IPS</b> sits inline and blocks. IPS = more protection but a risk of blocking legitimate traffic (false positives).</p>`,
];
