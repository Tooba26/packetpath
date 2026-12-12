export default {
  cards: [
    {
      title: 'Zones of trust',
      body: `<p>A <b>firewall</b> sits between zones and decides which traffic may pass. Classic design has three zones: <b>Outside</b> (internet), <b>DMZ</b> (public-facing servers) and <b>Inside</b> (users and internal data).</p>`,
      diagram: 'firewallZones',
      caption: 'The internet may reach the web server, never the inside directly',
    },
    {
      title: 'Stateful = remembers conversations',
      body: `<p>A <b>stateful firewall</b> tracks connections. If an inside PC starts a session out, the <b>reply</b> is automatically allowed back in, while unsolicited inbound traffic is dropped.</p>
<p>A simple <b>ACL</b> (access control list) is stateless: it checks each packet against rules in order, <b>first match wins</b>, and ends with an implicit <b>deny all</b>.</p>
<pre><code>permit tcp any host 198.51.100.10 eq 443
permit udp 10.0.0.0 0.0.255.255 any eq 53
deny   ip any any        ! implicit anyway</code></pre>`,
    },
    {
      title: 'Principles engineers live by',
      body: `<ul><li><b>Least privilege</b>: allow only what's needed, deny the rest.</li><li><b>Defence in depth</b>: firewall + segmentation + MFA + patching + monitoring.</li><li><b>Zero Trust</b>: never trust based on network location; verify every user and device.</li><li><b>Segment</b>: VLANs/subnets so one infected laptop can't reach everything.</li></ul>`,
    },
    {
      title: 'Common threats, quick map',
      body: `<table><thead><tr><th>Threat</th><th>Layer</th><th>Defence</th></tr></thead><tbody>
<tr><td>ARP spoofing</td><td>L2</td><td>Dynamic ARP Inspection</td></tr>
<tr><td>Rogue DHCP</td><td>L2/L7</td><td>DHCP snooping</td></tr>
<tr><td>Port scanning</td><td>L4</td><td>Firewall, IDS/IPS</td></tr>
<tr><td>DDoS</td><td>L3–L7</td><td>Scrubbing / CDN, rate limits</td></tr>
<tr><td>Eavesdropping</td><td>any</td><td>Encryption: TLS, VPN (IPsec/WireGuard)</td></tr></tbody></table>`,
    },
  ],
  takeaways: [
    'Zones: outside, DMZ, inside; the firewall controls crossings.',
    'Stateful firewalls auto-allow replies; ACLs are first-match with implicit deny.',
    'Least privilege, defence in depth, zero trust, segmentation.',
    'Encrypt in transit with TLS / VPN.',
  ],
  quiz: [
    { q: 'Where should a public web server usually be placed?', options: ['Inside LAN', 'DMZ', 'Directly on the internet with no firewall', 'On the same VLAN as HR'], answer: 1, explain: 'The DMZ exposes public services while keeping the inside network protected.' },
    { q: 'What happens at the end of every ACL?', options: ['Implicit permit any', 'Implicit deny any', 'The router reboots', 'Logging only'], answer: 1, explain: 'Traffic that matches no rule is denied.' },
    { q: 'A stateful firewall allows an inbound packet if…', options: ['It uses port 80', 'It belongs to a connection initiated from inside', 'It has a large TTL', 'It is UDP'], answer: 1, explain: 'It tracks sessions and permits return traffic for established flows.' },
    { q: '"Grant only the access required for the job" describes…', options: ['Defence in depth', 'Least privilege', 'NAT', 'Port security'], answer: 1, explain: 'Least privilege minimises the blast radius of mistakes and breaches.' },
  ],
};
