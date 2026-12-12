// Pure IPv4 subnet math (no DOM) + a renderer. Easy to unit-test.
export const ipToInt = (ip) => {
  const p = ip.trim().split('.');
  if (p.length !== 4 || p.some((x) => !/^\d{1,3}$/.test(x) || +x > 255)) return null;
  return p.reduce((a, o) => ((a << 8) | +o) >>> 0, 0);
};
export const intToIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
export const maskFromPrefix = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
export const toBin = (n) => n.toString(2).padStart(32, '0');

export function prefixFromMask(m) {
  const n = ipToInt(m);
  if (n === null) return null;
  const b = toBin(n);
  return /^1*0*$/.test(b) ? b.indexOf('0') === -1 ? 32 : b.indexOf('0') : null;
}

/** Parse "10.0.0.1/24", "10.0.0.1 255.255.255.0" or "10.0.0.1" (assumes /24). */
export function parse(input) {
  const s = input.trim();
  let m = s.match(/^([\d.]+)\s*\/\s*(\d{1,2})$/);
  if (m) {
    const ip = ipToInt(m[1]); const p = +m[2];
    return ip === null || p > 32 ? null : { ip, prefix: p };
  }
  m = s.match(/^([\d.]+)\s+([\d.]+)$/);
  if (m) {
    const ip = ipToInt(m[1]); const p = prefixFromMask(m[2]);
    return ip === null || p === null ? null : { ip, prefix: p };
  }
  const ip = ipToInt(s);
  return ip === null ? null : { ip, prefix: 24 };
}

export function calc({ ip, prefix }) {
  const mask = maskFromPrefix(prefix);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const size = 2 ** (32 - prefix);
  let first, last, usable;
  if (prefix === 32) { first = last = network; usable = 1; }
  else if (prefix === 31) { first = network; last = broadcast; usable = 2; } // RFC 3021 point-to-point
  else { first = network + 1; last = broadcast - 1; usable = size - 2; }
  const o1 = ip >>> 24;
  const cls = o1 < 128 ? 'A' : o1 < 192 ? 'B' : o1 < 224 ? 'C' : o1 < 240 ? 'D (multicast)' : 'E (reserved)';
  const inR = (a, b, p) => ((ip & maskFromPrefix(p)) >>> 0) === ipToInt(a);
  const type = inR('10.0.0.0', 0, 8) || inR('172.16.0.0', 0, 12) || inR('192.168.0.0', 0, 16) ? 'Private (RFC 1918)'
    : inR('127.0.0.0', 0, 8) ? 'Loopback' : inR('169.254.0.0', 0, 16) ? 'Link-local (APIPA)'
    : inR('100.64.0.0', 0, 10) ? 'Carrier-grade NAT (RFC 6598)' : o1 >= 224 ? 'Multicast / reserved' : 'Public';
  return { ip, prefix, mask, wildcard: ~mask >>> 0, network, broadcast, first, last, size, usable, cls, type };
}

/** List the subnets of `net` when split into /newPrefix (capped). */
export function split(network, prefix, newPrefix, cap = 64) {
  if (newPrefix <= prefix || newPrefix > 32) return { list: [], total: 0 };
  const total = 2 ** (newPrefix - prefix);
  const step = 2 ** (32 - newPrefix);
  const list = [];
  for (let i = 0; i < Math.min(total, cap); i++) {
    const n = network + i * step;
    list.push([n, n + step - 1]);
  }
  return { list, total };
}
