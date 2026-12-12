export default [
  `<h4>What "broadcast domain" means</h4>
<p>A broadcast (like an ARP request) reaches <b>every</b> host in the subnet. With 1,000 hosts in one subnet, every device processes every broadcast. That wastes CPU and bandwidth, and a single misbehaving host disturbs everyone. Routers (and VLANs) stop broadcasts, so subnets keep them contained.</p>
<h4>Typical subnet plan for a small office</h4>
<table><thead><tr><th>Subnet</th><th>Use</th><th>Why separate?</th></tr></thead><tbody>
<tr><td>10.10.10.0/24</td><td>Staff PCs</td><td>Normal users</td></tr>
<tr><td>10.10.20.0/24</td><td>Voice (IP phones)</td><td>QoS priority</td></tr>
<tr><td>10.10.30.0/24</td><td>Guest Wi-Fi</td><td>Internet only, no internal access</td></tr>
<tr><td>10.10.40.0/27</td><td>Servers</td><td>Tight firewall rules</td></tr>
<tr><td>10.10.99.0/28</td><td>Network management</td><td>Only admins reach switch/router admin pages</td></tr></tbody></table>
<h4>Subnetting vs supernetting</h4>
<p><b>Subnetting</b> borrows host bits to make more, smaller networks. <b>Supernetting / route summarisation</b> does the opposite: 10.10.0.0/24 + 10.10.1.0/24 + 10.10.2.0/24 + 10.10.3.0/24 can be advertised as a single <b>10.10.0.0/22</b>, which keeps routing tables small.</p>`,

  `<h4>Why "minus 2"?</h4>
<p>All-zeros in the host part = the <b>network address</b>; all-ones = the <b>broadcast</b>. Neither can be assigned. Exceptions: <b>/31</b> (RFC 3021) uses both addresses on point-to-point links, and <b>/32</b> identifies a single host.</p>
<h4>Counting subnets</h4>
<p>If you borrow <b>s</b> bits from the host part, you get <b>2<sup>s</sup></b> subnets. A /24 split to /27 borrows 3 bits → 2³ = <b>8 subnets</b> of 32 addresses each.</p>
<h4>The full mask cheat table (last octet)</h4>
<table><thead><tr><th>Bits on</th><th>Binary</th><th>Value</th><th>Block size</th></tr></thead><tbody>
<tr><td>1</td><td>10000000</td><td>128</td><td>128</td></tr><tr><td>2</td><td>11000000</td><td>192</td><td>64</td></tr>
<tr><td>3</td><td>11100000</td><td>224</td><td>32</td></tr><tr><td>4</td><td>11110000</td><td>240</td><td>16</td></tr>
<tr><td>5</td><td>11111000</td><td>248</td><td>8</td></tr><tr><td>6</td><td>11111100</td><td>252</td><td>4</td></tr>
<tr><td>7</td><td>11111110</td><td>254</td><td>2</td></tr><tr><td>8</td><td>11111111</td><td>255</td><td>1</td></tr></tbody></table>
<p>The same pattern repeats in the 2nd and 3rd octets: /16–/23 change the 3rd octet, /8–/15 the 2nd.</p>`,

  `<h4>Magic number in a different octet</h4>
<p><code>172.16.45.10/20</code>: the mask is 255.255.<b>240</b>.0, so the interesting octet is the 3rd. Block = 256 − 240 = <b>16</b>. Multiples: 0, 16, <b>32</b>, 48… 45 falls in the 32 block.</p>
<ul><li>Network: <code>172.16.32.0</code></li><li>Broadcast: <code>172.16.47.255</code> (next network 172.16.48.0 minus one)</li><li>Hosts: <code>172.16.32.1</code> – <code>172.16.47.254</code> (4,094 usable)</li></ul>
<h4>The wildcard mask</h4>
<p>Cisco ACLs and OSPF use a <b>wildcard mask</b>: the mask inverted. Compute it as 255 − each octet: /27 = 255.255.255.224 → wildcard <code>0.0.0.31</code>.</p>
<h4>Practice routine (5 minutes a day)</h4>
<ol><li>Pick a random IP and prefix.</li><li>Find block size → network → broadcast → host range.</li><li>Check with the <a href="#/tools/subnet">calculator</a>.</li></ol>
<p>After a week, it's mental arithmetic. Interviewers love it.</p>`,

  `<h4>VLSM: variable length subnet masks</h4>
<p>Don't give every segment the same size. Allocate <b>largest first</b> from one block. Example with 192.168.10.0/24:</p>
<table><thead><tr><th>Need</th><th>Prefix</th><th>Allocated</th></tr></thead><tbody>
<tr><td>100 hosts (Staff)</td><td>/25</td><td>192.168.10.0 – .127</td></tr>
<tr><td>50 hosts (Wi-Fi)</td><td>/26</td><td>192.168.10.128 – .191</td></tr>
<tr><td>20 hosts (Servers)</td><td>/27</td><td>192.168.10.192 – .223</td></tr>
<tr><td>2 hosts (router link)</td><td>/30</td><td>192.168.10.224 – .227</td></tr></tbody></table>
<p>Largest first ensures each block starts on its natural boundary, with no overlaps.</p>
<h4>Cloud gotcha</h4>
<p>AWS reserves <b>5</b> addresses in each subnet (network, router, DNS, future use, broadcast), and Azure also reserves 5. A /28 in AWS gives 11 usable hosts, not 14.</p>
<h4>Rule of thumb for sizing</h4>
<p>Count today's devices × 2 (phones, laptops, IoT multiply quickly), then pick the next prefix up.</p>`,
];
