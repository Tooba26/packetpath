export default async function notfound(root) {
  const path = location.hash.replace(/^#/, '') || '/';
  root.innerHTML = `
    <section class="wrap nf">
      <div class="terminal">
        <p class="term-cmd"><span class="term-prompt">$</span> ping packetpath${path.replace(/[<>"&]/g, '')}</p>
        <p>Pinging with 32 bytes of data:</p>
        <p class="term-bad">Reply from 10.0.0.1: Destination host unreachable.</p>
        <p class="term-bad">Reply from 10.0.0.1: Destination host unreachable.</p>
        <p class="term-dim">Packets: Sent = 2, Received = 0, Lost = 2 (100% loss)</p>
      </div>
      <h1>404: no route to this page.</h1>
      <p class="muted">The page you asked for doesn't exist (or moved). Let's route you somewhere useful.</p>
      <div class="row"><a class="btn btn-signal" href="#/">Home <span class="arrow">→</span></a><a class="btn btn-ghost" href="#/learn">Learning path</a></div>
    </section>`;
}
