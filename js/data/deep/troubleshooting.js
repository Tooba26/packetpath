export default [
  `<h4>Three structured approaches</h4>
<ul><li><b>Bottom-up</b>: start at L1 and climb. Best when you have no clue, or for physical/new installs.</li><li><b>Top-down</b>: start at the application. Best when other apps work fine.</li><li><b>Divide and conquer</b>: start in the middle (e.g. ping the gateway) and go up or down depending on the result. Fastest once you're experienced.</li></ul>
<h4>Also use "follow the path"</h4>
<p>Trace the packet's real path device by device (PC → switch → router → firewall → ISP → server) and verify each hop. And "spot the difference": compare a working PC with a broken one (IP config, VLAN, cable, software version).</p>
<h4>Gather information first</h4>
<ul><li>Exact error message and screenshot</li><li>Since when? Constant or intermittent?</li><li>Who is affected: one user, one floor, one site, everyone?</li><li>What changed recently: patches, configs, cabling, ISP work?</li></ul>`,

  `<h4>Ping options worth knowing</h4>
<pre><code>ping -n 100 8.8.8.8            # Windows: 100 pings (loss %)
ping -c 100 -i 0.2 8.8.8.8     # Linux: 100 fast pings
ping -f -l 1472 8.8.8.8        # Windows: test MTU (DF bit, 1472+28=1500)
ping -M do -s 1472 8.8.8.8     # Linux equivalent
ping -6 example.com            # force IPv6</code></pre>
<h4>Beyond the six</h4>
<ul><li><code>mtr</code> / <code>pathping</code>: traceroute + loss statistics per hop over time.</li><li><code>curl -v https://site</code>: see DNS, TCP connect, TLS and HTTP in one go.</li><li><code>tcpdump</code> / <b>Wireshark</b>: the ultimate truth. If it's on the wire, you'll see it.</li><li><code>iperf3</code>: measure real throughput between two hosts.</li></ul>
<h4>Network device commands</h4>
<pre><code>show interfaces Gi0/1          # errors, CRC, drops, duplex, speed
show interfaces status         # all ports at a glance
show logging                   # recent events: flaps, STP changes
show cdp neighbors detail      # what's plugged in where</code></pre>`,

  `<h4>Reading a traceroute</h4>
<pre><code> 1   1 ms   1 ms   1 ms  192.168.1.1
 2   9 ms   8 ms   9 ms  100.64.0.1
 3   *      *      *     Request timed out.
 4  12 ms  11 ms  12 ms  isp-core.example.net
 5  80 ms  79 ms  81 ms  ae1.ny.transit.net
 6  81 ms  80 ms  82 ms  93.184.215.14</code></pre>
<ul><li>Hop 3: <code>*</code> but later hops answer → that router just doesn't reply to TTL-expired; <b>ignore it</b>.</li><li>Hop 5: big jump that <b>persists</b> to the end → real latency (here a long-distance link). A jump at one hop that <i>doesn't</i> persist is just a busy router CPU.</li><li>Stars from some hop onward to the end → traffic is being dropped there (or the destination blocks ICMP/UDP).</li></ul>
<h4>Interface error counters</h4>
<p><b>CRC/input errors</b> → bad cable or interference. <b>Late collisions</b> → duplex mismatch. <b>Output drops</b> → congestion (consider QoS or more bandwidth). Clear counters (<code>clear counters</code>) and watch if they keep rising.</p>`,

  `<h4>The CompTIA 7-step method</h4>
<ol><li>Identify the problem.</li><li>Establish a theory of probable cause (question the obvious).</li><li>Test the theory.</li><li>Establish a plan of action and identify potential effects.</li><li>Implement the solution or escalate.</li><li>Verify full functionality and implement preventive measures.</li><li>Document findings, actions and outcomes.</li></ol>
<h4>Habits of great engineers</h4>
<ul><li><b>Back up the config</b> before any change; have a rollback plan.</li><li>Change during <b>maintenance windows</b> where possible.</li><li>Keep a <b>network diagram</b> and IP plan up to date. You can't fix what you can't see.</li><li>Use <b>monitoring</b> (SNMP, NetFlow, syslog, ping checks) so you know before users call.</li><li>Write a short <b>post-mortem</b> after big incidents: what happened, why, and what prevents a repeat.</li></ul>
<div class="callout tip"><b>Mindset</b><p>"It's always DNS" is a joke because it's often true. But verify; don't assume. Evidence beats intuition.</p></div>`,
];
