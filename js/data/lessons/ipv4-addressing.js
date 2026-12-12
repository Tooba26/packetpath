export default {
  cards: [
    {
      title: '32 bits, four octets',
      body: `<p>An <b>IPv4 address</b> is 32 bits, written as four numbers 0–255 (each is an 8-bit <b>octet</b>) separated by dots: <code>192.168.1.10</code>. That gives about 4.3 billion addresses, which is not enough for today's world.</p>`,
      diagram: 'ipv4Anatomy',
      caption: 'The /24 prefix says the first 24 bits identify the network',
    },
    {
      title: 'Network part + host part',
      body: `<p>Every address has two parts. The <b>subnet mask</b> (or <b>/prefix</b>) tells you where the split is.</p>
<ul><li><code>/24</code> = mask <code>255.255.255.0</code> → first 3 octets are the network</li><li>Devices with the <b>same network part</b> talk directly. Anything else goes to the <b>default gateway</b> (router).</li></ul>
<div class="callout analogy"><b>Analogy</b><p>Network part = street name. Host part = house number.</p></div>`,
    },
    {
      title: 'Private vs public (RFC 1918)',
      body: `<p>These ranges are <b>private</b>: free to use inside any LAN, but not routed on the internet:</p>
<table><thead><tr><th>Range</th><th>CIDR</th><th>Typical use</th></tr></thead><tbody>
<tr><td>10.0.0.0 – 10.255.255.255</td><td>10.0.0.0/8</td><td>Enterprises, cloud VPCs</td></tr>
<tr><td>172.16.0.0 – 172.31.255.255</td><td>172.16.0.0/12</td><td>Corporate, Docker</td></tr>
<tr><td>192.168.0.0 – 192.168.255.255</td><td>192.168.0.0/16</td><td>Home routers</td></tr></tbody></table>`,
    },
    {
      title: 'Special addresses to recognise',
      body: `<ul><li><code>127.0.0.1</code>: loopback ("myself")</li>
<li><code>169.254.x.x</code>: APIPA, meaning <b>DHCP failed</b> 🚩</li>
<li><code>0.0.0.0</code>: "any/unknown" address</li>
<li><code>x.x.x.255</code> in a /24: broadcast to all hosts on the subnet</li></ul>
<div class="callout tip"><b>Engineer's tip</b><p>See <code>169.254.*</code> on a user's PC? Skip everything else and check DHCP, cabling or the switch port VLAN.</p></div>`,
    },
  ],
  takeaways: [
    'IPv4 = 32 bits = 4 octets (0–255).',
    'Mask / prefix splits the network part from the host part.',
    'Private ranges: 10/8, 172.16/12, 192.168/16.',
    '169.254.x.x means DHCP didn\'t answer.',
  ],
  quiz: [
    { q: 'How many bits are in an IPv4 address?', options: ['16', '32', '64', '128'], answer: 1, explain: '4 octets × 8 bits = 32 bits.' },
    { q: 'Which address is private?', options: ['8.8.8.8', '172.20.5.4', '172.32.0.1', '11.0.0.1'], answer: 1, explain: '172.16.0.0/12 covers 172.16.x.x to 172.31.x.x. 172.32.0.1 is just outside that range.' },
    { q: 'A PC shows 169.254.33.7. What is the most likely issue?', options: ['DNS is down', 'It couldn\'t get an address from DHCP', 'The website is blocked', 'IPv6 is disabled'], answer: 1, explain: 'APIPA addresses (169.254/16) are self-assigned when no DHCP server responds.' },
    { q: '/24 is equivalent to which subnet mask?', options: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'], answer: 2, explain: '24 one-bits = 255.255.255.0.' },
    { q: 'What is 127.0.0.1?', options: ['The default gateway', 'The loopback address (the device itself)', 'A public DNS server', 'The broadcast address'], answer: 1, explain: 'The 127.0.0.0/8 block is loopback; 127.0.0.1 always means "this machine".' },
  ],
};
