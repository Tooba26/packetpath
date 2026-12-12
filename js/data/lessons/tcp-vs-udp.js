export default {
  cards: [
    {
      title: 'Two ways to deliver',
      body: `<p>The transport layer offers two main choices:</p>
<div class="callout analogy"><b>Analogy</b><p><b>TCP</b> is a phone call: you connect first, confirm everything is heard, and repeat what was missed. <b>UDP</b> is shouting postcards: fast, no setup, and if one's lost, it's lost.</p></div>`,
    },
    {
      title: 'TCP\'s three-way handshake',
      body: `<p>Before any data, TCP sets up a connection with <b>SYN → SYN-ACK → ACK</b>.</p>`,
      diagram: 'handshake',
      caption: 'Sequence numbers let both sides track every byte',
    },
    {
      title: 'Side by side',
      body: `<table><thead><tr><th></th><th>TCP</th><th>UDP</th></tr></thead><tbody>
<tr><td>Connection</td><td>Yes (handshake)</td><td>No</td></tr>
<tr><td>Reliable / ordered</td><td>✔ retransmits, reorders</td><td>✘ best effort</td></tr>
<tr><td>Flow & congestion control</td><td>✔</td><td>✘</td></tr>
<tr><td>Header size</td><td>20+ bytes</td><td>8 bytes</td></tr>
<tr><td>Used by</td><td>Web, email, SSH, file transfer</td><td>DNS, VoIP, gaming, streaming, DHCP</td></tr></tbody></table>`,
    },
    {
      title: 'Choosing in real life',
      body: `<p>If late data is <b>useless</b> (a voice frame from 2 seconds ago), use UDP. If <b>every byte matters</b> (a bank transfer), use TCP.</p>
<div class="callout tip"><b>Engineer's tip</b><p><b>QUIC</b> (used by HTTP/3) runs over UDP but rebuilds reliability and encryption itself. That's why modern websites load faster on flaky mobile networks.</p></div>`,
    },
  ],
  takeaways: [
    'TCP: connection-oriented, reliable, ordered. UDP: connectionless, fast.',
    'Handshake: SYN, SYN-ACK, ACK.',
    'UDP for real-time and DNS; TCP for web, SSH, files.',
    'HTTP/3 uses QUIC over UDP.',
  ],
  quiz: [
    { q: 'What is the correct order of the TCP handshake?', options: ['ACK, SYN, SYN-ACK', 'SYN, SYN-ACK, ACK', 'SYN, ACK, FIN', 'HELLO, ACK, DATA'], answer: 1, explain: 'Client SYN → server SYN-ACK → client ACK.' },
    { q: 'Which application is best suited to UDP?', options: ['Downloading a software update', 'Online voice call', 'Sending an email', 'SSH session'], answer: 1, explain: 'Real-time voice prefers speed; retransmitting late audio is pointless.' },
    { q: 'Which feature does UDP NOT provide?', options: ['Port numbers', 'Checksum', 'Guaranteed delivery', 'Low overhead'], answer: 2, explain: 'UDP is best effort: no acknowledgements or retransmissions.' },
    { q: 'HTTP/3 runs on top of…', options: ['TCP', 'QUIC over UDP', 'ICMP', 'SCTP'], answer: 1, explain: 'HTTP/3 uses QUIC, which runs over UDP.' },
  ],
};
