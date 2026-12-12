export default {
  cards: [
    {
      title: 'MAC address = hardware ID',
      body: `<p>Every network interface has a 48-bit <b>MAC address</b>, written in hex: <code>3c:22:fb:9a:10:4e</code>. The first half (the <b>OUI</b>) identifies the vendor.</p>
<p>MACs work only on the <b>local link</b> (Layer 2). IPs work across networks (Layer 3).</p>
<div class="callout analogy"><b>Analogy</b><p>IP = your postal address (it changes when you move). MAC = your fingerprint (tied to the device).</p></div>`,
    },
    {
      title: 'The problem ARP solves',
      body: `<p>Your PC wants to send to <code>192.168.1.1</code>, but an Ethernet frame needs a <b>destination MAC</b>. <b>ARP</b> (Address Resolution Protocol) asks the whole LAN: <i>"Who has this IP?"</i></p>`,
      diagram: 'arp',
      caption: 'Request = broadcast, reply = unicast',
    },
    {
      title: 'The ARP cache',
      body: `<p>Answers are cached for a few minutes so ARP doesn't run for every packet. View the cache:</p>
<pre><code>arp -a            # Windows / macOS
ip neigh          # Linux</code></pre>
<div class="callout tip"><b>Engineer's tip</b><p>To reach a host on <b>another</b> network, your PC ARPs for the <b>gateway's</b> MAC, not the remote host's. That's why a wrong gateway breaks everything off-subnet.</p></div>`,
    },
    {
      title: 'Security note: ARP spoofing',
      body: `<p>ARP has <b>no authentication</b>. An attacker can reply "I'm the gateway!" and intercept traffic (man-in-the-middle). Switches defend against this with <b>Dynamic ARP Inspection</b> and <b>DHCP snooping</b>.</p>`,
    },
  ],
  takeaways: [
    'MAC = 48-bit L2 address; IP = L3 address.',
    'ARP maps IP → MAC on the local network.',
    'Request is broadcast; reply is unicast; results are cached.',
    'Off-subnet traffic → ARP for the gateway.',
  ],
  quiz: [
    { q: 'What does ARP resolve?', options: ['Domain name → IP', 'IP address → MAC address', 'MAC → port number', 'Private IP → public IP'], answer: 1, explain: 'ARP finds the MAC address that belongs to a known IPv4 address on the local network.' },
    { q: 'An ARP request is sent to which destination MAC?', options: ['00:00:00:00:00:00', 'The router\'s MAC', 'ff:ff:ff:ff:ff:ff', 'The DNS server\'s MAC'], answer: 2, explain: 'All-Fs is the Ethernet broadcast address: every host on the LAN receives it.' },
    { q: 'Your PC (192.168.1.10/24) pings 8.8.8.8. Whose MAC does it ARP for?', options: ['8.8.8.8', 'The default gateway', 'The DNS server', 'Nobody, ping doesn\'t use MAC'], answer: 1, explain: '8.8.8.8 is off-subnet, so the frame goes to the gateway\'s MAC.' },
    { q: 'How long is a MAC address?', options: ['32 bits', '48 bits', '64 bits', '128 bits'], answer: 1, explain: 'MAC addresses are 48 bits (6 bytes), shown as 12 hex digits.' },
  ],
};
