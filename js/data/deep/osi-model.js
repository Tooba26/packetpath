export default [
  `<h4>Where did the OSI model come from?</h4>
<p>The ISO published the <b>Open Systems Interconnection</b> model in 1984 so equipment from different vendors could interoperate. The OSI <i>protocols</i> lost to TCP/IP, but the <i>model</i> became the industry's shared vocabulary.</p>
<h4>Layers talk in two directions</h4>
<ul><li><b>Vertically</b>: each layer offers a <b>service</b> to the layer above (e.g. Transport offers "reliable delivery" to the application).</li><li><b>Horizontally</b>: each layer talks to the <b>same layer on the other device</b> using a protocol (TCP talks to TCP, HTTP talks to HTTP). This is called <b>peer-to-peer communication</b> between layers.</li></ul>
<h4>The benefits, concretely</h4>
<ul><li><b>Modularity</b>: replace Wi-Fi 5 with Wi-Fi 7 without changing a single website.</li><li><b>Interoperability</b>: Cisco, Juniper, Linux and Windows all agree on the layer boundaries.</li><li><b>Troubleshooting</b>: isolate problems to a layer, then a device.</li><li><b>Learning</b>: one mental shelf to put every protocol on.</li></ul>`,

  `<h4>Each layer's job in one line</h4>
<table><thead><tr><th>#</th><th>Layer</th><th>Job</th><th>Examples</th></tr></thead><tbody>
<tr><td>7</td><td>Application</td><td>Network services for apps</td><td>HTTP, DNS, SMTP, SSH, FTP</td></tr>
<tr><td>6</td><td>Presentation</td><td>Format, encode, encrypt, compress</td><td>TLS, UTF-8, JPEG, gzip</td></tr>
<tr><td>5</td><td>Session</td><td>Open, manage and close dialogues</td><td>RPC, NetBIOS, session resumption</td></tr>
<tr><td>4</td><td>Transport</td><td>End-to-end delivery, ports, reliability</td><td>TCP, UDP, QUIC</td></tr>
<tr><td>3</td><td>Network</td><td>Logical addressing and routing between networks</td><td>IPv4, IPv6, ICMP, OSPF</td></tr>
<tr><td>2</td><td>Data Link</td><td>Delivery on one link, MAC addressing, error detection</td><td>Ethernet, Wi-Fi (802.11), PPP, ARP*</td></tr>
<tr><td>1</td><td>Physical</td><td>Bits as signals: voltage, light, radio</td><td>Cables, connectors, transceivers, hubs</td></tr></tbody></table>
<p class="small muted">*ARP sits between L2 and L3. It's often called "Layer 2.5".</p>
<h4>Layer 2 has two sub-layers</h4>
<p><b>LLC</b> (Logical Link Control) talks upward to the network layer. <b>MAC</b> (Media Access Control) handles addressing and who may transmit on the medium.</p>
<h4>Real protocols don't fit perfectly</h4>
<p>TLS does encryption (L6) but runs over TCP and is used by apps, so people place it anywhere from L5 to L7. Don't fight it: the model is a guide, not a law.</p>`,

  `<h4>Data unit names (PDUs) in full</h4>
<table><thead><tr><th>Layer</th><th>PDU name</th></tr></thead><tbody>
<tr><td>5–7</td><td>Data / message</td></tr><tr><td>4</td><td>Segment (TCP) or datagram (UDP)</td></tr>
<tr><td>3</td><td>Packet</td></tr><tr><td>2</td><td>Frame</td></tr><tr><td>1</td><td>Bits / symbols</td></tr></tbody></table>
<h4>Devices by layer, extended</h4>
<ul><li><b>L1</b>: hubs, repeaters, media converters, cables, patch panels</li><li><b>L2</b>: switches, bridges, wireless access points, NICs</li><li><b>L3</b>: routers, Layer 3 switches</li><li><b>L4</b>: stateful firewalls, basic load balancers</li><li><b>L7</b>: proxies, web application firewalls (WAF), L7 load balancers, next-gen firewalls</li></ul>
<h4>Exam-style memory hook</h4>
<p>Group them: <b>"media layers"</b> (1–3) move data across the network; <b>"host layers"</b> (4–7) live on the end devices.</p>`,

  `<h4>Layer-by-layer troubleshooting examples</h4>
<table><thead><tr><th>Symptom</th><th>Likely layer</th><th>Check</th></tr></thead><tbody>
<tr><td>No link light, "cable unplugged"</td><td>L1</td><td>Cable, port, transceiver, power</td></tr>
<tr><td>CRC errors on an interface</td><td>L1/L2</td><td>Bad cable, duplex mismatch</td></tr>
<tr><td>Can't reach devices on the same subnet</td><td>L2</td><td>VLAN, ARP, switch port state</td></tr>
<tr><td>Can reach local but not remote networks</td><td>L3</td><td>Gateway, routing, ACLs</td></tr>
<tr><td>Ping works but the app port doesn't</td><td>L4</td><td>Firewall rule, service listening?</td></tr>
<tr><td>Port open, but "certificate error"</td><td>L6/L7</td><td>TLS cert, app config</td></tr></tbody></table>
<h4>OSI vs TCP/IP side by side</h4>
<p>OSI 7-6-5 → TCP/IP <b>Application</b>; OSI 4 → <b>Transport</b>; OSI 3 → <b>Internet</b>; OSI 2-1 → <b>Link</b> (sometimes called Network Access). You'll meet the TCP/IP model in the next lesson.</p>
<div class="callout tip"><b>Engineer's tip</b><p>In job interviews, "walk me through what happens when you type a URL" is really "walk me through the layers". Practise it out loud.</p></div>`,
];
