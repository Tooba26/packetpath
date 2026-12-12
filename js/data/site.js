// Site-wide configuration. Edit these values before you launch.
export const SITE = {
  name: 'PacketPath',
  hackathon: {
    name: 'PacketPath Hack: Route 0',
    // Tentative launch date (ISO, UTC). Update when confirmed.
    launch: '2027-03-20T09:00:00Z',
    durationHours: 48,
    // Optional: a link to a sign-up form (Google Forms, Tally, etc.). Leave empty to hide the button.
    signupUrl: '',
    tracks: [
      { icon: 'detective', title: 'Packet Detective', body: 'A forensics CTF: hunt for clues inside pcap files with Wireshark.', tag: 'L2–L7' },
      { icon: 'build', title: 'Build-a-Network', body: 'Design and build a branch-office network in Packet Tracer or Containerlab against a spec.', tag: 'L2–L3' },
      { icon: 'bot', title: 'NetAutomation', body: 'Automate config, backups or health checks with Python, Ansible or APIs.', tag: 'DevNet' },
      { icon: 'shield', title: 'Secure the Perimeter', body: 'Write the tightest firewall ruleset that still keeps the business running.', tag: 'Security' },
    ],
    timeline: [
      ['T-30 days', 'Registration opens', 'Solo or teams of up to 4'],
      ['T-7 days', 'Warm-up challenges', 'Practice rounds published'],
      ['T-0', 'Kick-off', 'Problem statements revealed'],
      ['T+48h', 'Submissions close', 'Demo video + repo or pcap answers'],
      ['T+7 days', 'Results', 'Winners, writeups and certificates'],
    ],
  },
};
