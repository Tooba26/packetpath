// Curated reading list. `free` = legally free to read online.
const gb = (q) => `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(q)}`;

export const BOOKS = [
  { title: 'Computer Networking: A Top-Down Approach', authors: 'James F. Kurose & Keith W. Ross', level: 'Beginner', tags: ['fundamentals', 'university'], why: 'The friendliest textbook. Starts from apps you know and digs down the stack.', url: gb('Computer Networking A Top-Down Approach Kurose Ross') },
  { title: 'Computer Networks: A Systems Approach', authors: 'Larry Peterson & Bruce Davie', level: 'Intermediate', tags: ['fundamentals', 'free'], free: true, why: 'Explains the "why" behind protocol design. Free online edition.', url: 'https://book.systemsapproach.org/' },
  { title: 'The TCP/IP Guide', authors: 'Charles M. Kozierok', level: 'Beginner', tags: ['reference', 'free'], free: true, why: 'Encyclopaedic but readable reference for every TCP/IP protocol. Free online.', url: 'http://www.tcpipguide.com/free/' },
  { title: 'CCNA 200-301 Official Cert Guide (Vol. 1 & 2)', authors: 'Wendell Odom', level: 'Beginner', tags: ['certification', 'cisco'], why: 'The standard path into a networking job. Hands-on, exam-aligned.', url: gb('CCNA 200-301 Official Cert Guide Wendell Odom') },
  { title: 'Network Warrior', authors: 'Gary A. Donahue', level: 'Intermediate', tags: ['real-world', 'cisco'], why: 'What the certs don\'t teach: real-world advice from the trenches.', url: gb('Network Warrior Gary Donahue') },
  { title: 'Practical Packet Analysis', authors: 'Chris Sanders', level: 'Beginner', tags: ['wireshark', 'troubleshooting'], why: 'Learn Wireshark and see every concept here with your own eyes.', url: gb('Practical Packet Analysis Chris Sanders') },
  { title: 'TCP/IP Illustrated, Volume 1', authors: 'W. Richard Stevens & Kevin R. Fall', level: 'Advanced', tags: ['protocols', 'deep-dive'], why: 'The classic deep dive. Protocols explained through real packet traces.', url: gb('TCP/IP Illustrated Volume 1 Stevens Fall') },
  { title: 'Computer Networks', authors: 'Andrew S. Tanenbaum, Nick Feamster & David Wetherall', level: 'Intermediate', tags: ['fundamentals', 'university'], why: 'A thorough bottom-up textbook, great alongside Kurose & Ross.', url: gb('Computer Networks Tanenbaum Feamster Wetherall') },
  { title: 'Routing TCP/IP, Volume 1', authors: 'Jeff Doyle', level: 'Advanced', tags: ['routing', 'cisco'], why: 'The bible for OSPF, EIGRP, IS-IS and routing theory.', url: gb('Routing TCP/IP Volume 1 Jeff Doyle') },
  { title: 'Network Programmability and Automation', authors: 'Matt Oswalt, Christian Adell, Scott S. Lowe & Jason Edelman', level: 'Intermediate', tags: ['automation', 'python'], why: 'Python, Ansible, APIs and Git for the modern network engineer.', url: gb('Network Programmability and Automation O\'Reilly') },
  { title: 'High Performance Browser Networking', authors: 'Ilya Grigorik', level: 'Intermediate', tags: ['web', 'performance', 'free'], free: true, why: 'TCP, TLS, HTTP/2, Wi-Fi and mobile from a web-performance angle. Free online.', url: 'https://hpbn.co/' },
  { title: 'Beej\'s Guide to Network Programming', authors: 'Brian "Beej" Hall', level: 'Intermediate', tags: ['programming', 'sockets', 'free'], free: true, why: 'Write your own client and server with sockets. Fun and free.', url: 'https://beej.us/guide/bgnet/' },
];

export const LABS = [
  { name: 'Cisco Packet Tracer', what: 'Free network simulator: drag routers and switches, type real IOS commands.', url: 'https://www.netacad.com/cisco-packet-tracer' },
  { name: 'Wireshark', what: 'Capture and inspect real packets on your own machine.', url: 'https://www.wireshark.org/' },
  { name: 'GNS3', what: 'Emulate real network OS images for advanced labs.', url: 'https://www.gns3.com/' },
  { name: 'Containerlab', what: 'Spin up container-based network labs as code.', url: 'https://containerlab.dev/' },
  { name: 'RFC Editor', what: 'The original specs, e.g. RFC 791 (IPv4), RFC 1918 (private IPs), RFC 8200 (IPv6).', url: 'https://www.rfc-editor.org/' },
];
