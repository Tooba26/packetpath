export default [
  `<h4>The DNS hierarchy</h4>
<p>Read a name right to left: <code>www.example.com.</code></p>
<ul><li><b>.</b>: the root (the trailing dot is usually hidden)</li><li><b>com</b>: top-level domain (TLD): generic (.com, .org), country (.uk, .pk), or new (.dev, .app)</li><li><b>example</b>: second-level domain, registered via a registrar</li><li><b>www</b>: a host or subdomain defined by the domain owner</li></ul>
<h4>Who runs what</h4>
<ul><li><b>Root servers</b>: 13 named identities (a. to m.root-servers.net) served by well over a thousand anycast instances worldwide.</li><li><b>TLD servers</b>: run by registries (Verisign runs .com).</li><li><b>Authoritative servers</b>: hold a domain's actual records (Cloudflare, Route 53, your own BIND server…).</li><li><b>Recursive resolvers</b>: do the legwork for clients (your ISP, 1.1.1.1, 8.8.8.8, 9.9.9.9).</li></ul>
<h4>FQDN</h4>
<p>A <b>Fully Qualified Domain Name</b> is complete down to the root, e.g. <code>mail.example.com.</code></p>`,

  `<h4>Recursive vs iterative queries</h4>
<p>Your device sends a <b>recursive</b> query: "give me the final answer". The resolver then makes <b>iterative</b> queries: each server answers with a <b>referral</b> ("I don't know, ask them") until the authoritative server gives the answer.</p>
<h4>Caches everywhere</h4>
<p>Browser cache → OS cache → resolver cache. Each obeys the record's <b>TTL</b>. Negative answers ("doesn't exist", NXDOMAIN) are cached too.</p>
<pre><code>ipconfig /displaydns    # see the Windows cache
ipconfig /flushdns      # clear it</code></pre>
<h4>The hosts file</h4>
<p>Checked <b>before</b> DNS: <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code> or <code>/etc/hosts</code>. Handy for testing, and a classic cause of "works on my machine". Malware also abuses it.</p>
<h4>Private and encrypted DNS</h4>
<p>Classic DNS is unencrypted UDP 53, so anyone on the path can see (and tamper with) your lookups. <b>DoH</b> (DNS over HTTPS, 443) and <b>DoT</b> (DNS over TLS, 853) encrypt it. <b>DNSSEC</b> adds signatures so answers can't be forged, but doesn't encrypt.</p>`,

  `<h4>More records worth knowing</h4>
<table><thead><tr><th>Type</th><th>Use</th></tr></thead><tbody>
<tr><td>SOA</td><td>Start of Authority: zone's primary server, admin contact, serial number, timers</td></tr>
<tr><td>SRV</td><td>Service location with port, e.g. <code>_sip._tcp.example.com</code></td></tr>
<tr><td>CAA</td><td>Which certificate authorities may issue certs for the domain</td></tr>
<tr><td>TXT (SPF)</td><td><code>v=spf1 include:_spf.google.com -all</code>: who may send mail as this domain</td></tr>
<tr><td>TXT (DKIM/DMARC)</td><td>Email signing keys and anti-spoofing policy</td></tr></tbody></table>
<h4>CNAME rules</h4>
<ul><li>A CNAME can't coexist with other records at the same name.</li><li>Therefore you can't put a CNAME at the zone apex (<code>example.com</code> itself). Providers offer "ALIAS"/"ANAME"/CNAME flattening to work around this.</li></ul>
<h4>A sample zone</h4>
<pre><code>example.com.      3600 IN A     93.184.215.14
www               3600 IN CNAME example.com.
example.com.      3600 IN MX 10 mail.example.com.
mail              3600 IN A     93.184.215.20</code></pre>`,

  `<h4>Reading dig output</h4>
<pre><code>$ dig example.com A
;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NOERROR
;; ANSWER SECTION:
example.com.   3017   IN   A   93.184.215.14
;; Query time: 12 msec
;; SERVER: 1.1.1.1#53</code></pre>
<p><code>3017</code> = remaining TTL in seconds (a cached answer counts down). Status codes: <b>NOERROR</b> (fine), <b>NXDOMAIN</b> (name doesn't exist), <b>SERVFAIL</b> (resolver couldn't get an answer, often DNSSEC or authoritative server problems), <b>REFUSED</b>.</p>
<h4>Power moves</h4>
<pre><code>dig @8.8.8.8 example.com     # ask a specific resolver
dig +trace example.com       # walk root → TLD → authoritative yourself
dig -x 8.8.8.8               # reverse (PTR) lookup
nslookup -type=mx example.com</code></pre>
<div class="callout tip"><b>Migration tip</b><p>Planning to change a record? Lower its TTL (e.g. to 300 s) a day or two <i>before</i> the change, so caches pick up the new value quickly, then raise it again afterwards.</p></div>`,
];
