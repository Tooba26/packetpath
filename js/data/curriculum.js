// =============================================================
//  Curriculum — the learning path. Lesson content lives in
//  ./lessons/<id>.js and is loaded only when opened.
//  To add a lesson: add an entry here + create lessons/<id>.js
// =============================================================

export const MODULES = [
  { id: 'foundations', hop: 1, title: 'Foundations', blurb: 'What a network is and how data is packaged.' },
  { id: 'addressing', hop: 2, title: 'Addressing', blurb: 'IPv4, subnetting and IPv6: how every device gets a name tag.' },
  { id: 'lan', hop: 3, title: 'Local networks', blurb: 'MAC addresses, ARP, switches and VLANs.' },
  { id: 'transport', hop: 4, title: 'Routing & transport', blurb: 'Getting packets across networks, reliably or quickly.' },
  { id: 'services', hop: 5, title: 'Core services', blurb: 'DNS, DHCP and NAT: the services that make the internet usable.' },
  { id: 'ops', hop: 6, title: 'Secure & operate', blurb: 'Firewalls and troubleshooting like a pro.' },
];

// layer: L1 L2 L3 L4 L7 SEC ALL — used for the coloured tag
export const LESSONS = [
  { id: 'what-is-a-network', module: 'foundations', title: 'What is a network?', minutes: 4, level: 'Beginner', layer: 'ALL', blurb: 'Nodes, links, LAN vs WAN and topologies.' },
  { id: 'osi-model', module: 'foundations', title: 'The OSI model in 5 minutes', minutes: 5, level: 'Beginner', layer: 'ALL', blurb: 'Seven layers, one mental map for everything.' },
  { id: 'encapsulation', module: 'foundations', title: 'Encapsulation & TCP/IP', minutes: 4, level: 'Beginner', layer: 'ALL', blurb: 'How data gets wrapped in headers like nested envelopes.' },

  { id: 'ipv4-addressing', module: 'addressing', title: 'IPv4 addresses', minutes: 5, level: 'Beginner', layer: 'L3', blurb: 'Octets, network vs host, private ranges.' },
  { id: 'subnetting', module: 'addressing', title: 'Subnetting without tears', minutes: 6, level: 'Intermediate', layer: 'L3', blurb: 'CIDR, masks and the magic number trick.' },
  { id: 'ipv6-basics', module: 'addressing', title: 'IPv6 essentials', minutes: 4, level: 'Intermediate', layer: 'L3', blurb: '128-bit addresses, shortening rules and why it matters.' },

  { id: 'mac-and-arp', module: 'lan', title: 'MAC addresses & ARP', minutes: 4, level: 'Beginner', layer: 'L2', blurb: 'How IP addresses get mapped to hardware addresses.' },
  { id: 'switching-vlans', module: 'lan', title: 'Switches & VLANs', minutes: 5, level: 'Intermediate', layer: 'L2', blurb: 'MAC tables, flooding and splitting one switch into many.' },

  { id: 'routing-basics', module: 'transport', title: 'Routing basics', minutes: 5, level: 'Beginner', layer: 'L3', blurb: 'Routing tables, default gateways and longest match.' },
  { id: 'tcp-vs-udp', module: 'transport', title: 'TCP vs UDP', minutes: 4, level: 'Beginner', layer: 'L4', blurb: 'Reliable phone call vs fast postcard.' },
  { id: 'ports-protocols', module: 'transport', title: 'Ports & common protocols', minutes: 4, level: 'Beginner', layer: 'L4', blurb: 'Sockets, well-known ports and what listens where.' },

  { id: 'dns', module: 'services', title: 'DNS: the internet\'s phonebook', minutes: 5, level: 'Beginner', layer: 'L7', blurb: 'From example.com to an IP address in milliseconds.' },
  { id: 'dhcp', module: 'services', title: 'DHCP & the DORA dance', minutes: 3, level: 'Beginner', layer: 'L7', blurb: 'How devices get an IP automatically.' },
  { id: 'nat', module: 'services', title: 'NAT & private addressing', minutes: 4, level: 'Intermediate', layer: 'L3', blurb: 'Many devices, one public IP.' },

  { id: 'network-security', module: 'ops', title: 'Firewalls & security zones', minutes: 5, level: 'Intermediate', layer: 'SEC', blurb: 'Stateful firewalls, ACLs, DMZs and least privilege.' },
  { id: 'troubleshooting', module: 'ops', title: 'Troubleshooting like an engineer', minutes: 5, level: 'Intermediate', layer: 'ALL', blurb: 'The bottom-up method and the 6 commands you need.' },
];

export const LAYER_TAG = {
  L1: ['tag-l1', 'L1'], L2: ['tag-l2', 'L2 · link'], L3: ['tag-l3', 'L3 · network'], L4: ['tag-l4', 'L4 · transport'],
  L7: ['tag-l7', 'L7 · app'], SEC: ['tag-sec', 'security'], ALL: ['', 'all layers'],
};

export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const lessonsIn = (moduleId) => LESSONS.filter((l) => l.module === moduleId);
export const loadLesson = (id) => import(`./lessons/${id}.js`).then((m) => m.default);
// Optional "Go deeper" content: an array aligned with the lesson's cards (null = none)
export const loadDeep = (id) => import(`./deep/${id}.js`).then((m) => m.default).catch(() => []);
export const totalMinutes = () => LESSONS.reduce((s, l) => s + l.minutes, 0);
