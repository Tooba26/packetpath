export default {
  cards: [
    {
      title: 'Nested envelopes',
      body: `<p><b>Encapsulation</b> means each layer wraps the data from the layer above with its own <b>header</b> (and sometimes a trailer). The receiver removes the wrappers in reverse order: <b>decapsulation</b>.</p>`,
      diagram: 'encapsulation',
      caption: 'Each layer adds a header around what it received',
    },
    {
      title: 'What each header carries',
      body: `<table><thead><tr><th>Header</th><th>Key fields</th><th>Answers…</th></tr></thead><tbody>
<tr><td>TCP/UDP</td><td>src port, dst port</td><td>Which app?</td></tr>
<tr><td>IP</td><td>src IP, dst IP, TTL</td><td>Which host, anywhere?</td></tr>
<tr><td>Ethernet</td><td>src MAC, dst MAC</td><td>Which device on this link?</td></tr>
<tr><td>FCS (trailer)</td><td>checksum</td><td>Did bits get corrupted?</td></tr></tbody></table>`,
    },
    {
      title: 'The TCP/IP model',
      body: `<p>The model the internet actually uses has 4 layers:</p>
<ol><li><b>Application</b> = OSI 5–7 (HTTP, DNS, SSH)</li><li><b>Transport</b> = OSI 4 (TCP, UDP)</li><li><b>Internet</b> = OSI 3 (IP, ICMP)</li><li><b>Link</b> = OSI 1–2 (Ethernet, Wi-Fi)</li></ol>
<div class="callout tip"><b>Engineer's tip</b><p>Open <b>Wireshark</b>, click any packet, and you'll see these headers stacked exactly like the diagram. It's the best way to make this click.</p></div>`,
    },
    {
      title: 'Key insight: MACs change, IPs don\'t',
      body: `<p>As a packet crosses routers, the <b>Ethernet header is replaced at every hop</b> (new source/destination MAC), but the <b>IP header stays the same</b> end-to-end (except for TTL, and NAT changes).</p>
<div class="callout analogy"><b>Analogy</b><p>IP is the final address on a parcel. MAC is the label on each delivery truck, and it gets swapped at each depot.</p></div>`,
    },
  ],
  takeaways: [
    'Each layer adds a header; the receiver strips them in reverse.',
    'Ports → app, IP → host, MAC → next device on the link.',
    'TCP/IP model: Application, Transport, Internet, Link.',
    'MAC addresses change per hop; IP addresses stay end-to-end.',
  ],
  quiz: [
    { q: 'What is encapsulation?', options: ['Encrypting the payload', 'Adding a layer\'s header around data from the layer above', 'Compressing packets', 'Splitting a network into VLANs'], answer: 1, explain: 'Each layer wraps the upper layer\'s data with its own header (and maybe trailer).' },
    { q: 'Which header contains the destination port?', options: ['Ethernet', 'IP', 'TCP/UDP', 'FCS'], answer: 2, explain: 'Ports live in the transport-layer header (TCP or UDP).' },
    { q: 'When a packet passes through a router, which addresses are rewritten?', options: ['Source and destination IP', 'Source and destination MAC', 'Ports only', 'Nothing changes'], answer: 1, explain: 'The router builds a new L2 frame for the next link, so the MACs change. The IPs stay the same (unless NAT is involved).' },
    { q: 'Which TCP/IP layer maps to OSI Layer 3?', options: ['Application', 'Transport', 'Internet', 'Link'], answer: 2, explain: 'The Internet layer (IP, ICMP) corresponds to OSI Network layer 3.' },
  ],
};
