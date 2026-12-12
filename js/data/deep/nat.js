export default [
  `<h4>The NAT terminology (Cisco)</h4>
<table><thead><tr><th>Term</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td>Inside local</td><td>Inside host's real (private) IP</td><td>192.168.1.10</td></tr>
<tr><td>Inside global</td><td>What the inside host looks like on the internet</td><td>203.0.113.7</td></tr>
<tr><td>Outside global</td><td>The remote host's real IP</td><td>93.184.215.14</td></tr>
<tr><td>Outside local</td><td>The remote host as seen from inside (usually the same)</td><td>93.184.215.14</td></tr></tbody></table>
<h4>What happens to a reply</h4>
<p>The server replies to <code>203.0.113.7:62001</code>. The router looks up its translation table, finds that 62001 belongs to <code>192.168.1.10:51000</code>, rewrites the destination and forwards it inside. Entries time out after inactivity (seconds for UDP, hours for established TCP).</p>
<h4>Checksums</h4>
<p>Changing IPs/ports means the router must also update IP and TCP/UDP checksums. That's one reason NAT costs CPU on small routers.</p>`,

  `<h4>Port preservation</h4>
<p>If possible, the router keeps the original source port; only when two inside hosts collide does it pick a new one. In theory one public IP can carry ~65,000 simultaneous flows <b>per destination</b>.</p>
<h4>Viewing translations</h4>
<pre><code>show ip nat translations
Pro Inside global      Inside local       Outside global
tcp 203.0.113.7:62001  192.168.1.10:51000 93.184.215.14:443
show ip nat statistics</code></pre>
<h4>Minimal PAT config (Cisco)</h4>
<pre><code>interface Gi0/0
 ip nat inside
interface Gi0/1
 ip nat outside
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface Gi0/1 overload</code></pre>
<p><code>overload</code> = PAT. Without it, only one inside host at a time could use the public IP.</p>`,

  `<h4>Double NAT and CGNAT</h4>
<p>If your ISP modem does NAT and your own router does NAT too, that's <b>double NAT</b>. It works for browsing but breaks port forwarding and some games. Fix it by putting the modem in <b>bridge mode</b>.</p>
<p>Many ISPs (especially mobile) put you behind <b>Carrier-Grade NAT</b>: your "public" IP is actually in <code>100.64.0.0/10</code> and shared with many customers. You can't port-forward at all; you need IPv6, a VPS tunnel, or a paid public IP.</p>
<h4>Destination NAT and load balancers</h4>
<p>Port forwarding is <b>destination NAT</b> (DNAT): rewrite the destination of inbound traffic. Load balancers and cloud services (AWS elastic IPs, Kubernetes services) use the same principle at scale.</p>
<h4>NAT64</h4>
<p>Lets IPv6-only devices reach IPv4-only servers; many mobile networks use it with <b>DNS64</b>.</p>`,

  `<h4>What breaks behind NAT</h4>
<ul><li><b>Inbound connections</b>: servers at home, peer-to-peer apps.</li><li><b>Protocols that put IPs inside the payload</b>: FTP active mode, SIP (VoIP). Routers need <b>ALGs</b> (Application Layer Gateways) to fix these, and ALGs are often buggy themselves. Disabling "SIP ALG" is a well-known VoIP fix.</li><li><b>IPsec</b> without NAT-Traversal (it wraps ESP in UDP 4500).</li><li><b>Logging/forensics</b>: one public IP = many users, so you need NAT logs with timestamps and ports.</li></ul>
<h4>How P2P apps get through anyway</h4>
<ul><li><b>STUN</b>: "what's my public IP:port?"</li><li><b>Hole punching</b>: both peers send outward at the same time, so each NAT sees outbound traffic and allows the replies.</li><li><b>TURN</b>: if all else fails, relay traffic through a server (slower, costs bandwidth).</li><li><b>ICE</b> (used by WebRTC) tries all of these in order.</li></ul>`,
];
