export default [
  `<h4>The full forwarding decision</h4>
<ol><li>Frame arrives on port Gi0/1 → <b>learn</b>: record source MAC + port + VLAN (refresh the timer).</li><li>Look up the <b>destination MAC</b> in that VLAN's table.</li><li>Found on another port → <b>forward</b> out that port only.</li><li>Found on the <i>same</i> port it came from → <b>filter</b> (drop).</li><li>Not found, broadcast or multicast → <b>flood</b> to all other ports in the VLAN.</li></ol>
<h4>Aging</h4>
<p>Entries expire after inactivity (default <b>300 seconds</b> on Cisco), so moved devices are relearned.</p>
<h4>Hub vs switch</h4>
<p>A hub repeated every bit to every port: one big <b>collision domain</b> and half duplex. A switch gives each port its own collision domain and <b>full duplex</b>, so devices send and receive simultaneously at full speed.</p>
<h4>Switching methods</h4>
<ul><li><b>Store-and-forward</b>: receive the whole frame, check FCS, then forward. This is the default; it drops corrupt frames.</li><li><b>Cut-through</b>: start forwarding after reading the destination MAC. Lower latency, used in data centres and trading networks.</li></ul>
<pre><code>show mac address-table
show mac address-table address 3c22.fb9a.104e</code></pre>`,

  `<h4>VLAN = broadcast domain = (usually) subnet</h4>
<p>Best practice maps <b>one VLAN to one IP subnet</b>: VLAN 10 → 10.10.10.0/24, VLAN 20 → 10.10.20.0/24. The router has an interface (or sub-interface) in each, which acts as each VLAN's default gateway.</p>
<h4>Three ways to route between VLANs</h4>
<ul><li><b>Router on a stick</b>: one trunk to a router with sub-interfaces (<code>Gi0/0.10</code>, <code>Gi0/0.20</code>). Cheap, but limited by one link.</li><li><b>Layer 3 switch with SVIs</b>: <code>interface vlan 10</code> on the switch itself. Fast hardware routing; standard in enterprises.</li><li><b>Firewall</b> as the gateway: when you want security policy between VLANs.</li></ul>
<h4>VLAN numbers</h4>
<p>Valid IDs are 1–4094 (12-bit field). VLAN 1 is the default on every port. Best practice: don't use VLAN 1 for users, and park unused ports in an unused "black hole" VLAN.</p>
<pre><code>vlan 10
 name SALES
vlan 20
 name ENG
show vlan brief</code></pre>`,

  `<h4>Inside the 802.1Q tag</h4>
<p>4 bytes inserted after the source MAC: TPID (<code>0x8100</code>, meaning "tagged frame"), 3-bit <b>PCP</b> priority (used for QoS, e.g. voice), 1-bit DEI, and the 12-bit <b>VLAN ID</b>.</p>
<h4>The native VLAN</h4>
<p>On a trunk, one VLAN is sent <b>untagged</b>: the native VLAN (VLAN 1 by default). Both ends must agree, or traffic leaks between VLANs. Set it to an unused VLAN to prevent <b>VLAN hopping</b> attacks.</p>
<h4>A hardened trunk config</h4>
<pre><code>interface Gi0/24
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,30
 switchport nonegotiate</code></pre>
<p><code>nonegotiate</code> disables DTP auto-trunking so a user's device can't trick a port into becoming a trunk.</p>
<h4>Voice VLAN</h4>
<p>An access port can carry one data VLAN plus one <b>voice VLAN</b>: the IP phone tags its traffic, and the PC plugged into the phone stays untagged.</p>`,

  `<h4>Why loops are so destructive</h4>
<p>Ethernet frames have <b>no TTL</b>. In a loop, a single broadcast circulates forever and multiplies at every flood. Within seconds links hit 100%, MAC tables flap, and the network collapses: a <b>broadcast storm</b>.</p>
<h4>How STP fixes it</h4>
<ol><li>Switches elect a <b>root bridge</b> (lowest bridge ID = priority + MAC).</li><li>Each switch picks its best path to the root (<b>root port</b>).</li><li>Each segment gets one forwarding <b>designated port</b>.</li><li>Every other redundant port is <b>blocked</b>, and unblocks automatically if the active path fails.</li></ol>
<p>Classic STP (802.1D) takes 30–50 s to converge; <b>Rapid STP (802.1w)</b> takes about 1–2 s and is the modern default.</p>
<h4>Best practices</h4>
<ul><li>Set the root bridge deliberately: <code>spanning-tree vlan 10 priority 4096</code> on a core switch.</li><li><b>PortFast</b> on user ports so PCs come up immediately.</li><li><b>BPDU Guard</b> on user ports: shut the port if someone plugs in a switch.</li><li>Prefer <b>EtherChannel</b> (bundling links) so redundant links are active, not blocked.</li></ul>`,
];
