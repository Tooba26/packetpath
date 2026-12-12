export default {
  cards: [
    {
      title: 'Bottom-up, every time',
      body: `<p>Random guessing wastes hours. Pros walk the OSI stack <b>from Layer 1 up</b> and stop at the first failure. That's where the problem lives.</p>`,
      diagram: 'troubleshoot',
      caption: 'Answer each question in order; the first "no" points to the fault',
    },
    {
      title: 'The six commands',
      body: `<table><thead><tr><th>Command</th><th>Answers</th></tr></thead><tbody>
<tr><td><code>ipconfig /all</code> · <code>ip a</code></td><td>Do I have a valid IP, mask, gateway, DNS?</td></tr>
<tr><td><code>ping 192.168.1.1</code></td><td>Can I reach this host? (ICMP echo)</td></tr>
<tr><td><code>tracert</code> · <code>traceroute</code></td><td>Where along the path does it stop?</td></tr>
<tr><td><code>nslookup</code> · <code>dig</code></td><td>Does the name resolve correctly?</td></tr>
<tr><td><code>arp -a</code></td><td>Did I learn the gateway's MAC?</td></tr>
<tr><td><code>netstat -an</code> · <code>ss -tulpn</code></td><td>Which ports are open or connected?</td></tr></tbody></table>
<p class="small muted">Copy-ready versions in <a href="#/tools/cli">Tools → CLI cheat sheet</a>.</p>`,
    },
    {
      title: 'Reading ping & traceroute',
      body: `<ul><li><b>Request timed out</b>: no reply (down, or ICMP blocked by a firewall).</li><li><b>Destination host unreachable</b>: a router (or your PC) has no route or ARP answer.</li><li>High or jumpy <b>time=</b> values: congestion or Wi-Fi interference.</li><li>Traceroute <code>* * *</code> on one hop but later hops respond: that router just doesn't answer; not a failure.</li></ul>`,
    },
    {
      title: 'Think like an engineer',
      body: `<ol><li><b>Define</b> the problem: who, what, since when, what changed?</li><li><b>Isolate</b>: one user or everyone? One site or all?</li><li><b>Test one change at a time</b>, and write down what you did.</li><li><b>Verify & document</b> the fix.</li></ol>
<div class="callout tip"><b>Engineer's tip</b><p>"What changed?" solves more outages than any tool. Check recent config changes first.</p></div>`,
    },
  ],
  takeaways: [
    'Troubleshoot bottom-up: L1 → IP → gateway → internet → DNS → app.',
    'ipconfig, ping, traceroute, nslookup, arp, netstat.',
    'Timeout ≠ refused ≠ unreachable.',
    'Change one thing at a time; ask "what changed?"',
  ],
  quiz: [
    { q: 'A user can ping the default gateway but not 8.8.8.8. Where should you look next?', options: ['The user\'s cable', 'Routing, NAT or the ISP link', 'DNS settings', 'The browser cache'], answer: 1, explain: 'Local connectivity works; the problem is beyond the gateway: routing, NAT, firewall or ISP.' },
    { q: 'Which tool shows each router hop to a destination?', options: ['ping', 'traceroute / tracert', 'nslookup', 'arp'], answer: 1, explain: 'Traceroute uses increasing TTL values to reveal each hop.' },
    { q: 'What is the first step of the bottom-up method?', options: ['Check DNS', 'Check physical connectivity (Layer 1)', 'Restart the server', 'Clear the browser cache'], answer: 1, explain: 'Start at Layer 1: link lights, cables, Wi-Fi association.' },
    { q: 'nslookup returns the right IP but the site still fails. Next suspect?', options: ['DNS', 'The cable', 'The application/server, or a firewall on its port', 'ARP'], answer: 2, explain: 'Names resolve fine, so move up: test the port (e.g. curl, Test-NetConnection) and the service.' },
  ],
};
