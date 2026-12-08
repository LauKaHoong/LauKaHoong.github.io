// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site —
//  you shouldn't need to touch App.jsx for normal changes.
//  Anything marked TODO is a placeholder for you to fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Lau Ka Hoong',
  role: 'Software Engineering (AI) student',
  tagline:
    'I build software that solves practical problems — from concurrent systems in Java to a co-op 3D cooking game and a chatbot written from scratch.',
  location: 'Kuala Lumpur, Malaysia',
  email: 'laukh988@gmail.com',
  github: 'https://github.com/LauKaHoong',
  linkedin: 'https://www.linkedin.com/in/lau-ka-hoong/',
  cv: './cv.pdf',
};

export const about = [
  "I'm a Software Engineering (AI) student at Asia Pacific University (APU), where I completed my Diploma in ICT (Software Engineering) with a 3.7 CGPA and am continuing into a Degree in Artificial Intelligence. I enjoy taking a problem apart, building it piece by piece, and testing each part until it works.",
  "Outside class I'm part of APU's Agrihub, where I've been an assistant trainer for two workshops. I speak English, Chinese and Malay, I'm learning Japanese, and I boulder at around V4–V5.",
];

export const skills = [
  { group: 'Programming', items: ['Java', 'Python', 'JavaScript', 'PHP'] },
  { group: 'Web & Database', items: ['HTML / CSS', 'MySQL'] },
  { group: 'Tools', items: ['VS Code', 'Android Studio', 'Blender', 'Google Apps Script', 'VMware', 'Cisco Packet Tracer'] },
  { group: 'Languages', items: ['English (fluent)', 'Chinese (intermediate)', 'Malay (intermediate)', 'Japanese (beginner)'] },
];

export const projects = [
  {
    title: "Chef's Encore",
    tag: 'Team · 3D Game',
    description:
      "A co-op 3D cooking game with three themed kitchens (the Frozen Galley, Sakura Kaiten and the Jade Garden), a Story Mode that runs through all three, and online play for two. I created and integrated the 3D kitchen assets and sound effects, built cutscenes and visual effects, and developed the Frozen Galley kitchen.",
    tech: ['Python', 'Ursina', 'Blender', 'Multiplayer'],
    github: '', // TODO: add https://github.com/WebSinker/Multiplayer-imaging_and_special_effect if the repo is public
    demo: '', // TODO: gameplay video link would be great here
  },
  {
    title: 'Asia Pacific Airport Simulation',
    tag: 'Concurrent Programming',
    description:
      'A multithreaded Java simulation of a busy airport: six planes share one runway, three gates and a single refuelling truck, while an air traffic controller enforces a 3-planes-on-the-ground limit, runs sanity checks and reports statistics.',
    tech: ['Java', 'Threads', 'Synchronisation'],
    github: '', // TODO: repo link
    demo: '',
  },
  {
    title: 'AI Chatbot',
    tag: 'Built from scratch',
    description:
      'A working chatbot built without relying on any online chatbot APIs — the response logic is implemented by hand.',
    tech: ['TODO: language'],
    github: '',
    demo: '',
  },
  {
    title: 'PPE Inventory Management System',
    tag: 'Java',
    description: 'An object-oriented Java system for tracking personal protective equipment stock, supplies and distribution.',
    tech: ['Java', 'OOP'],
    github: '',
    demo: '',
  },
  {
    title: 'Bakery Management System',
    tag: 'Python',
    description: "A Python system for managing a bakery's products, orders and records.",
    tech: ['Python'],
    github: '',
    demo: '',
  },
  {
    title: 'Responsive Website',
    tag: 'Web',
    description: 'A responsive multi-page website with a PHP back end.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    github: '',
    demo: '',
  },
];

export const experience = [
  {
    title: 'Technical Support Intern',
    org: 'Menara Chin Hin',
    period: 'Sep 2025 – Feb 2026',
    points: [
      'Diagnosed and resolved Microsoft 365 issues for staff.',
      'Helped colleagues automate Google Forms workflows with Google Apps Script.',
    ],
  },
  {
    title: 'Waiter (part-time)',
    org: 'Shabuyo',
    period: '4 months',
    points: ['Served customers in a fast-paced restaurant, building communication and teamwork.'],
  },
  {
    title: 'Member & Assistant Trainer',
    org: 'Agrihub, APU',
    period: '',
    points: ['Assistant trainer for two workshops.', 'Help with planting, seeding and site upkeep.'],
  },
  {
    title: 'Hackathon Participant',
    org: 'Team hackathon',
    period: 'Nov 2026',
    points: ['Competed in a team hackathon.'],
  },
];

export const education = [
  {
    title: 'Degree in Artificial Intelligence',
    org: 'Asia Pacific University (APU)',
    period: 'In progress',
  },
  {
    title: 'Diploma in ICT (Software Engineering)',
    org: 'Asia Pacific University (APU)',
    period: 'CGPA 3.7 · Jan 2026',
  },
  {
    title: 'IGCSE · 4A*, 4A',
    org: 'Wesley Methodist School Ipoh (International)',
    period: '2023',
  },
];
