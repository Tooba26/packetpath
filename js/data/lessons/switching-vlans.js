export default {
  cards: [
    {
      title: 'How a switch learns',
      body: `<p>A switch builds a <b>MAC address table</b> by reading the <b>source MAC</b> of every frame it receives:</p>
<table><thead><tr><th>MAC</th><th>Port</th><th>VLAN</th></tr></thead><tbody>
<tr><td>3c:22:fb:9a:10:4e</td><td>Gi0/1</td><td>10</td></tr><tr><td>a4:83:e7:12:00:9b</td><td>Gi0/5</td><td>20</td></tr></tbody></table>
<p>Then it forwards using the <b>destination MAC</b>:</p>
<ul><li><b>Known</b> → send out one port only</li><li><b>Unknown or broadcast</b> → <b>flood</b> to all ports (in the same VLAN)</li></ul>`,
    },
    {
      title: 'VLANs: many switches in one',
      body: `<p>A <b>VLAN</b> splits one physical switch into separate logical networks. Devices in different VLANs can't talk directly. Traffic between them must go through a <b>router</b> or L3 switch.</p>`,
      diagram: 'switchVlan',
      caption: 'Blue = VLAN 10, green = VLAN 20',
    },
    {
      title: 'Access vs trunk ports',
      body: `<ul><li><b>Access port</b>: belongs to one VLAN; connects end devices (PCs, printers).</li><li><b>Trunk port</b>: carries many VLANs between switches/routers, adding an <b>802.1Q tag</b> (VLAN ID) to each frame.</li></ul>
<pre><code>interface Gi0/1
 switchport mode access
 switchport access vlan 10
interface Gi0/24
 switchport mode trunk</code></pre>`,
    },
    {
      title: 'Why engineers love VLANs',
      body: `<ul><li><b>Security</b>: guests can't see finance servers.</li><li><b>Performance</b>: smaller broadcast domains.</li><li><b>Flexibility</b>: move a user's VLAN without re-cabling.</li></ul>
<div class="callout warn"><b>Watch out</b><p>Redundant switch links create <b>loops</b> that can melt a network in seconds (broadcast storm). <b>Spanning Tree Protocol (STP)</b> blocks the extra paths to prevent this.</p></div>`,
    },
  ],
  takeaways: [
    'Switches learn source MACs and forward by destination MAC.',
    'Unknown or broadcast frames are flooded within the VLAN.',
    'VLAN = separate broadcast domain; inter-VLAN traffic needs routing.',
    'Access = 1 VLAN; trunk = many VLANs with 802.1Q tags.',
  ],
  quiz: [
    { q: 'How does a switch populate its MAC table?', options: ['From DHCP', 'By reading the source MAC of incoming frames', 'From DNS', 'An admin types every entry'], answer: 1, explain: 'Switches learn automatically: source MAC + incoming port.' },
    { q: 'What does a switch do with a frame to an unknown destination MAC?', options: ['Drops it', 'Floods it out all ports in that VLAN except the incoming one', 'Sends it to the router', 'Asks DNS'], answer: 1, explain: 'Unknown unicast is flooded, and the reply teaches the switch the location.' },
    { q: 'PC in VLAN 10 wants to reach a PC in VLAN 20. What is required?', options: ['Nothing', 'A Layer 3 device (router or L3 switch)', 'A hub', 'A bigger MAC table'], answer: 1, explain: 'VLANs are separate networks, so traffic between them must be routed.' },
    { q: 'Which standard tags frames on a trunk?', options: ['802.11', '802.3', '802.1Q', '802.1X'], answer: 2, explain: '802.1Q inserts a 4-byte tag carrying the VLAN ID.' },
    { q: 'What protocol prevents switching loops?', options: ['STP', 'ARP', 'OSPF', 'DHCP'], answer: 0, explain: 'Spanning Tree Protocol blocks redundant paths to stop broadcast storms.' },
  ],
};
