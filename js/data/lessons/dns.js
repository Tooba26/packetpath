export default {
  cards: [
    {
      title: 'Names for humans, numbers for machines',
      body: `<p><b>DNS</b> (Domain Name System) turns names like <code>example.com</code> into IP addresses. Without it you'd memorise numbers for every website.</p>
<div class="callout analogy"><b>Analogy</b><p>DNS is the phone's contact list: you tap "Mum", the phone dials the number.</p></div>`,
    },
    {
      title: 'How a lookup travels',
      body: `<p>Your device asks a <b>recursive resolver</b>. On a cache miss, the resolver walks the hierarchy: <b>root → TLD → authoritative</b>.</p>`,
      diagram: 'dnsFlow',
      caption: 'Most lookups stop at step 1: they\'re answered from cache',
    },
    {
      title: 'Record types cheat sheet',
      body: `<table><thead><tr><th>Type</th><th>Maps</th><th>Example</th></tr></thead><tbody>
<tr><td>A</td><td>name → IPv4</td><td>example.com → 93.184.215.14</td></tr>
<tr><td>AAAA</td><td>name → IPv6</td><td>→ 2606:2800:21f:cb07:6820:80da:af6b:8b2c</td></tr>
<tr><td>CNAME</td><td>alias → name</td><td>www → example.com</td></tr>
<tr><td>MX</td><td>mail server</td><td>mail.example.com (prio 10)</td></tr>
<tr><td>NS</td><td>who is authoritative</td><td>ns1.example.com</td></tr>
<tr><td>TXT</td><td>free text</td><td>SPF, domain verification</td></tr>
<tr><td>PTR</td><td>IP → name (reverse)</td><td>14.215.184.93.in-addr.arpa</td></tr></tbody></table>`,
    },
    {
      title: 'Debug it',
      body: `<pre><code>nslookup example.com
dig example.com A +short
dig example.com MX</code></pre>
<div class="callout tip"><b>Engineer's tip</b><p>"Can ping 8.8.8.8 but websites don't load" is almost always DNS. And after changing a record, remember the <b>TTL</b>: old answers live in caches until it expires.</p></div>`,
    },
  ],
  takeaways: [
    'DNS maps names to IPs.',
    'Resolver → root → TLD → authoritative; answers are cached for their TTL.',
    'A/AAAA/CNAME/MX/NS/TXT/PTR.',
    'Use nslookup / dig to troubleshoot.',
  ],
  quiz: [
    { q: 'Which record maps a name to an IPv6 address?', options: ['A', 'AAAA', 'MX', 'PTR'], answer: 1, explain: 'AAAA ("quad-A") = IPv6. A = IPv4.' },
    { q: 'In a full lookup, which server does the resolver ask first?', options: ['Authoritative server', 'TLD server', 'Root server', 'DHCP server'], answer: 2, explain: 'Root servers point to the right TLD servers, which point to the authoritative ones.' },
    { q: 'You can ping 8.8.8.8 but can\'t open any website by name. The most likely culprit?', options: ['Cable', 'DNS', 'Switch VLAN', 'ARP'], answer: 1, explain: 'IP connectivity works, so name resolution is the prime suspect.' },
    { q: 'What determines how long a DNS answer is cached?', options: ['The TTL value of the record', 'The MTU', 'The browser version', 'Port number'], answer: 0, explain: 'Each record carries a TTL in seconds that controls cache lifetime.' },
    { q: 'Which record tells the world where to deliver email for a domain?', options: ['CNAME', 'TXT', 'MX', 'NS'], answer: 2, explain: 'MX = Mail eXchanger.' },
  ],
};
