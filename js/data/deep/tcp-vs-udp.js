export default [
  `<h4>What the transport layer adds</h4>
<ul><li><b>Multiplexing with ports</b>: many apps share one IP address.</li><li><b>Segmentation</b>: chops app data to fit the network, and reassembles it.</li><li><b>Optional reliability</b>: TCP gives it; UDP leaves it to the app.</li></ul>
<h4>Why not just always use TCP?</h4>
<p>TCP guarantees <b>in-order</b> delivery. If one packet is lost, everything after it waits until the retransmission arrives (<b>head-of-line blocking</b>). For live audio, waiting for a 200 ms-old sound is worse than skipping it, so real-time apps prefer UDP and handle loss themselves (e.g. by interpolating audio).</p>
<h4>Other transport protocols</h4>
<ul><li><b>QUIC</b>: reliable, encrypted, multiplexed streams over UDP (HTTP/3).</li><li><b>SCTP</b>: message-oriented and multi-homed; used in telecom signalling.</li></ul>`,

  `<h4>What sequence numbers actually count</h4>
<p>TCP numbers <b>bytes</b>, not packets. Each side picks a random <b>Initial Sequence Number</b> (ISN), which makes spoofing harder. The SYN and FIN flags each consume one number, which is why the ACK is ISN + 1.</p>
<h4>Reliability mechanics</h4>
<ul><li><b>ACKs</b>: "I've received everything up to byte N".</li><li><b>Retransmission timeout</b>: no ACK in time → resend.</li><li><b>Fast retransmit</b>: three duplicate ACKs → resend immediately.</li><li><b>SACK</b>: tells the sender exactly which ranges arrived.</li></ul>
<h4>Closing a connection</h4>
<p>Graceful close is a four-way exchange: <b>FIN → ACK, FIN → ACK</b> (each side closes its direction). A <b>RST</b> aborts immediately; you see it when connecting to a closed port ("connection refused").</p>
<h4>Connection states you'll see in netstat</h4>
<p><code>LISTEN</code> (server waiting) · <code>SYN_SENT</code> (stuck here = no reply, often a firewall) · <code>ESTABLISHED</code> · <code>TIME_WAIT</code> (normal after close, lasts ~2 min) · <code>CLOSE_WAIT</code> (app hasn't closed its socket; many of these = app bug).</p>`,

  `<h4>Flow control vs congestion control</h4>
<ul><li><b>Flow control</b> protects the <b>receiver</b>: it advertises a <b>window</b> (how many bytes it can buffer). The sender never exceeds it.</li><li><b>Congestion control</b> protects the <b>network</b>: the sender starts slow (<b>slow start</b>), grows its sending rate until loss or delay signals congestion, then backs off. Algorithms: Reno, <b>CUBIC</b> (Linux/Windows default), <b>BBR</b> (Google).</li></ul>
<h4>The throughput formula</h4>
<p>Max TCP throughput ≈ <b>window size ÷ round-trip time</b>. With a 64 KB window and 100 ms RTT, that's ~5 Mbps no matter how fast the link is. That's why <b>window scaling</b> exists and why high-latency links feel slow.</p>
<h4>UDP doesn't mean "no rules"</h4>
<p>Apps on UDP should still pace themselves. Video calls adapt bitrate, and QUIC implements full congestion control. A UDP app that blasts blindly hurts everyone sharing the link.</p>`,

  `<h4>Who uses what</h4>
<table><thead><tr><th>Application</th><th>Transport</th><th>Why</th></tr></thead><tbody>
<tr><td>Web (HTTP/1.1, HTTP/2)</td><td>TCP</td><td>Every byte matters</td></tr>
<tr><td>Web (HTTP/3)</td><td>QUIC/UDP</td><td>Faster setup, no head-of-line blocking</td></tr>
<tr><td>DNS</td><td>UDP (TCP for large answers)</td><td>One tiny question, one tiny answer</td></tr>
<tr><td>VoIP / video calls (RTP)</td><td>UDP</td><td>Late = useless</td></tr>
<tr><td>Online games</td><td>UDP</td><td>Latest position matters most</td></tr>
<tr><td>Video streaming (Netflix, YouTube)</td><td>TCP or QUIC</td><td>Buffered, so reliability wins</td></tr>
<tr><td>DHCP, NTP, SNMP, syslog</td><td>UDP</td><td>Simple request/response or fire-and-forget</td></tr></tbody></table>
<h4>Why QUIC is faster</h4>
<p>TCP + TLS 1.3 needs about <b>2 round trips</b> before data flows; QUIC combines transport and crypto handshakes into <b>1</b> (or <b>0</b> when resuming). QUIC also survives IP changes, for example switching from Wi-Fi to 4G mid-download.</p>`,
];
