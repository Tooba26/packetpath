export default {
  cards: [
    {
      title: 'IP finds the building, port finds the door',
      body: `<p>One server can run many services. A <b>port number</b> (0–65535) tells the OS which application gets the data. <b>IP + port</b> together form a <b>socket</b>, e.g. <code>93.184.215.14:443</code>.</p>`,
      diagram: 'portsSockets',
      caption: 'Your browser uses a random high source port; the server listens on 443',
    },
    {
      title: 'Port ranges',
      body: `<ul><li><b>0–1023</b>: well-known (HTTP, SSH, DNS…)</li><li><b>1024–49151</b>: registered (MySQL 3306, RDP 3389…)</li><li><b>49152–65535</b>: ephemeral/dynamic, picked by clients for their side of a connection</li></ul>`,
    },
    {
      title: 'The ones you must know',
      body: `<table><thead><tr><th>Port</th><th>Proto</th><th>Service</th></tr></thead><tbody>
<tr><td>20/21</td><td>TCP</td><td>FTP</td></tr><tr><td>22</td><td>TCP</td><td>SSH (secure shell)</td></tr>
<tr><td>23</td><td>TCP</td><td>Telnet (insecure, avoid!)</td></tr><tr><td>25</td><td>TCP</td><td>SMTP (mail sending)</td></tr>
<tr><td>53</td><td>UDP/TCP</td><td>DNS</td></tr><tr><td>67/68</td><td>UDP</td><td>DHCP</td></tr>
<tr><td>80</td><td>TCP</td><td>HTTP</td></tr><tr><td>123</td><td>UDP</td><td>NTP (time)</td></tr>
<tr><td>161</td><td>UDP</td><td>SNMP</td></tr><tr><td>443</td><td>TCP/UDP</td><td>HTTPS (UDP = HTTP/3)</td></tr>
<tr><td>3389</td><td>TCP</td><td>RDP</td></tr></tbody></table>
<p class="small muted">Full searchable list in <a href="#/tools/ports">Tools → Port lookup</a>.</p>`,
    },
    {
      title: 'See it yourself',
      body: `<pre><code>netstat -an        # Windows/macOS: all connections
ss -tulpn          # Linux: listening sockets + process</code></pre>
<div class="callout tip"><b>Engineer's tip</b><p>"Connection refused" = host reachable, but nothing listening on that port. "Timed out" = something (often a firewall) is silently dropping packets.</p></div>`,
    },
  ],
  takeaways: [
    'Socket = IP + port + protocol.',
    'Well-known 0–1023; clients use ephemeral high ports.',
    '22 SSH · 53 DNS · 80 HTTP · 443 HTTPS · 3389 RDP.',
    'Refused = no listener; timeout = likely filtered.',
  ],
  quiz: [
    { q: 'Which port does HTTPS use by default?', options: ['80', '8080', '443', '22'], answer: 2, explain: 'HTTPS = TCP 443 (and UDP 443 for HTTP/3).' },
    { q: 'SSH uses which port?', options: ['21', '22', '23', '25'], answer: 1, explain: 'SSH = TCP 22. Telnet (23) is the old, unencrypted alternative.' },
    { q: 'DNS queries normally use…', options: ['UDP 53', 'TCP 80', 'UDP 67', 'TCP 25'], answer: 0, explain: 'DNS uses UDP 53 for most queries; TCP 53 for large responses and zone transfers.' },
    { q: 'You get "connection refused" when connecting to a server. What does that suggest?', options: ['Host is offline', 'Host is up but nothing listens on that port', 'DNS failed', 'The cable is unplugged'], answer: 1, explain: 'A refusal (TCP RST) comes back from a live host with no listening service.' },
  ],
};
