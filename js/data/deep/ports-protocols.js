export default [
  `<h4>The 5-tuple: how connections are told apart</h4>
<p>Every connection is uniquely identified by: <b>protocol, source IP, source port, destination IP, destination port</b>. That's how one server on port 443 handles thousands of clients at once: each client's source IP/port pair is different.</p>
<h4>Listening vs connecting</h4>
<ul><li>A <b>server</b> binds to a fixed, known port and <b>listens</b>.</li><li>A <b>client</b> asks the OS for a random <b>ephemeral</b> port and connects to the server's port.</li></ul>
<p>Two different programs can't both listen on the same IP and port. That's the "address already in use" error developers hit.</p>
<h4>TCP and UDP port spaces are separate</h4>
<p>TCP 53 and UDP 53 are different "doors"; DNS happens to use both.</p>`,

  `<h4>Who assigns port numbers?</h4>
<p><b>IANA</b> maintains the official Service Name and Transport Protocol Port Number Registry. Well-known ports (0–1023) traditionally need admin/root privileges to listen on (on Linux, unless you grant special permissions).</p>
<h4>Ephemeral ranges differ by OS</h4>
<ul><li>IANA recommends 49152–65535 (Windows uses this).</li><li>Linux default: 32768–60999 (<code>cat /proc/sys/net/ipv4/ip_local_port_range</code>).</li></ul>
<h4>Port exhaustion</h4>
<p>A busy proxy or NAT device opening many connections to the <i>same</i> destination can run out of source ports (~28,000–64,000 per destination IP/port). Symptoms: random connection failures under load. Fixes: more source IPs, connection reuse (keep-alive, pooling).</p>`,

  `<h4>Secure vs insecure pairs</h4>
<table><thead><tr><th>Insecure</th><th>Secure replacement</th></tr></thead><tbody>
<tr><td>Telnet 23</td><td>SSH 22</td></tr><tr><td>HTTP 80</td><td>HTTPS 443</td></tr>
<tr><td>FTP 20/21</td><td>SFTP 22 or FTPS 990</td></tr><tr><td>POP3 110 / IMAP 143</td><td>POP3S 995 / IMAPS 993</td></tr>
<tr><td>LDAP 389</td><td>LDAPS 636</td></tr><tr><td>SNMP v1/v2c 161</td><td>SNMPv3 161 (auth + encryption)</td></tr></tbody></table>
<h4>Ports attackers scan first</h4>
<p>22 (SSH), 23 (Telnet), 445 (SMB), 3389 (RDP) and databases (1433, 3306, 5432, 6379). Exposing RDP or SMB directly to the internet is a top cause of ransomware incidents. Put them behind a VPN.</p>
<h4>Ports are a convention, not a rule</h4>
<p>Nothing stops anyone running SSH on port 443. Next-generation firewalls identify the <b>application</b> by inspecting traffic, not just by port number.</p>`,

  `<h4>Test a specific port</h4>
<pre><code>Test-NetConnection example.com -Port 443     # PowerShell
nc -vz example.com 443                       # Linux/macOS (netcat)
curl -v telnet://example.com:25              # quick TCP test</code></pre>
<h4>Find which process owns a port</h4>
<pre><code>netstat -ano | findstr :8080      # Windows → PID in last column
tasklist /FI "PID eq 1234"
sudo ss -tlnp | grep :8080        # Linux
sudo lsof -i :8080                # macOS/Linux</code></pre>
<h4>Scanning (only networks you own or are authorised to test)</h4>
<pre><code>nmap -sT -p 1-1024 192.168.1.20   # TCP connect scan
nmap -sU -p 53,123,161 192.168.1.1  # UDP scan</code></pre>
<p>States: <b>open</b> (service answered), <b>closed</b> (RST: host up, nothing listening), <b>filtered</b> (no answer, so likely a firewall).</p>`,
];
