export default {
  cards: [
    {
      title: 'Why subnet?',
      body: `<p><b>Subnetting</b> splits one big network into smaller ones. This gives you smaller broadcast domains, better security boundaries (e.g. Guest vs Staff), and less wasted address space.</p>`,
      diagram: 'subnetSplit',
      caption: 'Borrowing host bits creates more, smaller subnets',
    },
    {
      title: 'The two formulas',
      body: `<p>With <b>h</b> host bits (32 − prefix):</p>
<ul><li>Total addresses = <b>2<sup>h</sup></b></li><li>Usable hosts = <b>2<sup>h</sup> − 2</b> (minus the network & broadcast address)</li></ul>
<table><thead><tr><th>Prefix</th><th>Mask</th><th>Addresses</th><th>Usable</th></tr></thead><tbody>
<tr><td>/24</td><td>255.255.255.0</td><td>256</td><td>254</td></tr>
<tr><td>/25</td><td>255.255.255.128</td><td>128</td><td>126</td></tr>
<tr><td>/26</td><td>255.255.255.192</td><td>64</td><td>62</td></tr>
<tr><td>/27</td><td>255.255.255.224</td><td>32</td><td>30</td></tr>
<tr><td>/28</td><td>255.255.255.240</td><td>16</td><td>14</td></tr>
<tr><td>/30</td><td>255.255.255.252</td><td>4</td><td>2</td></tr></tbody></table>`,
    },
    {
      title: 'The magic-number trick',
      body: `<p><b>Block size = 256 − the interesting mask octet.</b> Subnets start at multiples of the block size.</p>
<p>Example: <code>192.168.1.77/27</code> → mask octet 224 → block = 256 − 224 = <b>32</b>. Multiples: 0, 32, <b>64</b>, 96… 77 sits in the block starting at 64.</p>
<ul><li>Network: <code>192.168.1.64</code></li><li>First host: <code>.65</code> · Last host: <code>.94</code></li><li>Broadcast: <code>192.168.1.95</code></li></ul>
<div class="callout tip"><b>Try it</b><p>Check your answers with the <a href="#/tools/subnet">Subnet Calculator</a>.</p></div>`,
    },
    {
      title: 'Real-world sizing',
      body: `<ul><li><b>/30</b> or <b>/31</b>: point-to-point router links</li><li><b>/24</b>: a typical office VLAN</li><li><b>/32</b>: a single host (loopbacks, firewall rules)</li></ul>
<div class="callout warn"><b>Gotcha</b><p>Always plan for growth: a /26 for a team of 60 is already full on day one.</p></div>`,
    },
  ],
  takeaways: [
    'Hosts = 2^(32−prefix) − 2.',
    'Block size = 256 − mask octet; networks start at multiples of it.',
    'Broadcast = next network − 1.',
    '/30 for links, /24 for LANs, /32 for single hosts.',
  ],
  quiz: [
    { q: 'How many usable hosts are in a /26?', options: ['30', '62', '64', '126'], answer: 1, explain: '2^(32−26) = 64 addresses, minus network and broadcast = 62.' },
    { q: 'What is the network address of 10.1.1.77/27?', options: ['10.1.1.0', '10.1.1.64', '10.1.1.72', '10.1.1.96'], answer: 1, explain: 'Block size 32 → subnets at 0, 32, 64, 96. 77 falls into 64–95.' },
    { q: 'What is the broadcast address of 192.168.10.0/25?', options: ['192.168.10.127', '192.168.10.128', '192.168.10.255', '192.168.10.126'], answer: 0, explain: '/25 = 128 addresses: .0 to .127. The broadcast is the last one, .127.' },
    { q: 'Which mask matches /28?', options: ['255.255.255.192', '255.255.255.224', '255.255.255.240', '255.255.255.248'], answer: 2, explain: '28 bits = 24 + 4 → last octet 11110000 = 240.' },
    { q: 'You need a subnet for 50 hosts. What is the smallest prefix that fits?', options: ['/25', '/26', '/27', '/28'], answer: 1, explain: '/27 gives 30 hosts (too few); /26 gives 62.' },
  ],
};
