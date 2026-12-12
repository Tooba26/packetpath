export default {
  cards: [
    {
      title: 'One public IP, many devices',
      body: `<p>Your ISP gives your home <b>one</b> public IPv4 address, but you have 15 devices with private addresses. <b>NAT</b> (Network Address Translation) on the router rewrites private source addresses to the public one on the way out, and back again on the way in.</p>`,
      diagram: 'nat',
      caption: 'The router remembers each flow so replies find the right device',
    },
    {
      title: 'PAT: the port trick',
      body: `<p>Most home NAT is really <b>PAT / NAT overload</b>: many inside hosts share one public IP, kept apart by unique <b>source ports</b>.</p>
<table><thead><tr><th>Inside</th><th>Outside</th><th>Destination</th></tr></thead><tbody>
<tr><td>192.168.1.10:51000</td><td>203.0.113.7:62001</td><td>93.184.215.14:443</td></tr>
<tr><td>192.168.1.11:51000</td><td>203.0.113.7:62002</td><td>93.184.215.14:443</td></tr></tbody></table>`,
    },
    {
      title: 'Types of NAT',
      body: `<ul><li><b>Static NAT</b>: one private ↔ one public (e.g. a public server)</li><li><b>Dynamic NAT</b>: private hosts borrow from a pool of public IPs</li><li><b>PAT</b>: many ↔ one using ports (by far the most common)</li><li><b>Port forwarding</b>: "send inbound :25565 to my game server at .20"</li></ul>`,
    },
    {
      title: 'Trade-offs',
      body: `<p>NAT saved IPv4 from running out years ago, but it <b>breaks end-to-end connectivity</b>: outsiders can't start connections to you without port forwarding. Peer-to-peer apps and games need tricks like <b>STUN/TURN</b>.</p>
<div class="callout warn"><b>Myth</b><p>NAT is <b>not</b> a firewall. It hides addresses by accident; a stateful firewall is what actually protects you.</p></div>`,
    },
  ],
  takeaways: [
    'NAT rewrites private ↔ public addresses at the edge router.',
    'PAT shares one public IP using unique ports.',
    'Static, dynamic, PAT and port forwarding.',
    'NAT ≠ security; IPv6 largely removes the need for it.',
  ],
  quiz: [
    { q: 'What does PAT use to distinguish inside hosts sharing one public IP?', options: ['MAC addresses', 'Source port numbers', 'VLAN tags', 'TTL values'], answer: 1, explain: 'Port Address Translation maps each flow to a unique public source port.' },
    { q: 'You host a game server at 192.168.1.20 and friends must connect in. What do you configure?', options: ['DHCP relay', 'Port forwarding', 'A new VLAN', 'ARP entry'], answer: 1, explain: 'Port forwarding (static PAT) sends inbound traffic on a port to the inside host.' },
    { q: 'Which statement about NAT is TRUE?', options: ['NAT replaces a firewall', 'NAT helped conserve IPv4 addresses', 'NAT is required in IPv6', 'NAT works at Layer 2'], answer: 1, explain: 'NAT let many devices share few IPv4 addresses. It isn\'t a security control.' },
    { q: 'Which NAT type permanently maps one private IP to one public IP?', options: ['Static NAT', 'Dynamic NAT', 'PAT', 'Double NAT'], answer: 0, explain: 'Static NAT is a fixed 1:1 mapping.' },
  ],
};
