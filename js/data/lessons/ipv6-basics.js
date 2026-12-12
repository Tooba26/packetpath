export default {
  cards: [
    {
      title: 'Why IPv6?',
      body: `<p>IPv4 ran out of addresses. <b>IPv6</b> uses <b>128 bits</b>, which is about 3.4 × 10<sup>38</sup> addresses, enough to give every grain of sand its own network. It also removes the need for NAT and simplifies headers.</p>`,
    },
    {
      title: 'Reading an IPv6 address',
      body: `<p>Eight groups (<b>hextets</b>) of 4 hex digits, separated by colons. Usually the first 64 bits are the network <b>prefix</b> and the last 64 are the <b>interface ID</b>.</p>`,
      diagram: 'ipv6Anatomy',
      caption: 'Two rules shorten every IPv6 address',
    },
    {
      title: 'Shortening rules',
      body: `<ol><li>Drop <b>leading zeros</b> in each group: <code>0db8</code> → <code>db8</code></li><li>Replace <b>one</b> run of all-zero groups with <code>::</code>, and only once per address.</li></ol>
<p><code>fe80:0000:0000:0000:0000:0000:0000:0001</code> → <code>fe80::1</code></p>`,
    },
    {
      title: 'Addresses you\'ll meet',
      body: `<table><thead><tr><th>Prefix</th><th>Type</th><th>IPv4-ish equivalent</th></tr></thead><tbody>
<tr><td><code>::1</code></td><td>Loopback</td><td>127.0.0.1</td></tr>
<tr><td><code>fe80::/10</code></td><td>Link-local (every interface has one)</td><td>169.254.x.x</td></tr>
<tr><td><code>fc00::/7</code></td><td>Unique local (private)</td><td>10/8, 192.168/16</td></tr>
<tr><td><code>2000::/3</code></td><td>Global unicast (public)</td><td>public IPs</td></tr>
<tr><td><code>ff00::/8</code></td><td>Multicast (no broadcast in IPv6!)</td><td>broadcast</td></tr></tbody></table>
<div class="callout tip"><b>Engineer's tip</b><p>IPv6 replaces ARP with <b>NDP</b> (Neighbor Discovery), and hosts can self-configure with <b>SLAAC</b>.</p></div>`,
    },
  ],
  takeaways: [
    'IPv6 = 128 bits, written as 8 hex groups.',
    'Drop leading zeros; use :: once for a run of zero groups.',
    'Typical LAN = /64.',
    'No broadcast; multicast and NDP replace it and ARP.',
  ],
  quiz: [
    { q: 'How long is an IPv6 address?', options: ['32 bits', '64 bits', '128 bits', '256 bits'], answer: 2, explain: 'IPv6 addresses are 128 bits long.' },
    { q: 'Which is a valid shortening of 2001:0db8:0000:0000:0000:0000:0000:0001?', options: ['2001:db8::1', '2001:db8:::1', '2001::db8::1', '21:db8::1'], answer: 0, explain: 'Drop leading zeros and replace the single zero-run with ::. You can\'t use :: twice.' },
    { q: 'What does an fe80:: address indicate?', options: ['Global public address', 'Link-local address', 'Multicast group', 'Loopback'], answer: 1, explain: 'fe80::/10 is link-local: valid only on the local segment.' },
    { q: 'Which IPv4 feature does IPv6 NOT have?', options: ['Multicast', 'Broadcast', 'Routing', 'Headers'], answer: 1, explain: 'IPv6 has no broadcast; it uses multicast (e.g. ff02::1) instead.' },
  ],
};
