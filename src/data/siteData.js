export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Our Story', href: '/about#story' },
      { label: 'Our Team', href: '/about#team' },
      { label: 'Our Values', href: '/about#values' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Mineral Exploration', href: '/services#exploration' },
      { label: 'Feasibility Studies', href: '/services#feasibility' },
      { label: 'Project Management', href: '/services#management' },
      { label: 'Environmental Advisory', href: '/services#environmental' },
      { label: 'Compliance & Licensing', href: '/services#compliance' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export const STATS = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 120, suffix: '+', label: 'Projects Completed' },
  { value: 48, suffix: '+', label: 'Expert Consultants' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
];

export const SERVICES = [
  {
    id: 'exploration',
    icon: 'Search',
    title: 'Mineral Exploration',
    description:
      'Comprehensive geological surveys and resource assessment across sub-Saharan Africa using advanced remote sensing and field techniques.',
  },
  {
    id: 'feasibility',
    icon: 'FileText',
    title: 'Feasibility Studies',
    description:
      'Rigorous technical and economic evaluations that give investors and operators the clarity needed to move projects forward with confidence.',
  },
  {
    id: 'management',
    icon: 'Settings',
    title: 'Project Management',
    description:
      'End-to-end oversight of mining projects from scoping to production, ensuring timelines, budgets, and safety benchmarks are met.',
  },
  {
    id: 'environmental',
    icon: 'Leaf',
    title: 'Environmental Advisory',
    description:
      'Environmental impact assessments and sustainability strategies that meet international standards and protect local ecosystems.',
  },
  {
    id: 'compliance',
    icon: 'Shield',
    title: 'Compliance & Licensing',
    description:
      'Expert navigation of regulatory frameworks, mining licences, and community engagement processes across African jurisdictions.',
  },
  {
    id: 'trading',
    icon: 'BarChart2',
    title: 'Commodity Trading Advisory',
    description:
      'Market intelligence, pricing analysis, and offtake strategy for gold, copper, cobalt, and other critical minerals.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dr. James Okafor',
    role: 'CEO, Okafor Resources Ltd.',
    text: 'Fongang Cyril Consultancy transformed our exploration programme. Their geological expertise and knowledge of African regulatory landscapes is second to none. We moved from concept to drilling permit in under six months.',
    rating: 5,
  },
  {
    name: 'Sarah Ndlovu',
    role: 'Investment Director, Horizon Capital',
    text: 'Their feasibility study was thorough, well-documented, and stood up to the scrutiny of our technical advisors. We were able to secure financing because the report inspired complete confidence.',
    rating: 5,
  },
  {
    name: 'Michel Dupont',
    role: 'VP Operations, GlobalMine Group',
    text: 'The environmental advisory team helped us achieve compliance ahead of schedule and maintain strong community relations. Their work was instrumental in our social licence to operate.',
    rating: 5,
  },
];

export const PROJECTS = [
  {
    title: 'Kitwe Copper Belt Assessment',
    country: 'Zambia',
    type: 'Feasibility Study',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
  },
  {
    title: 'Liptako Gold Corridor',
    country: 'Burkina Faso',
    type: 'Exploration',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80',
  },
  {
    title: 'Katanga Cobalt Project',
    country: 'DRC',
    type: 'Project Management',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&q=80',
  },
];

export const CONTACT = {
  address: 'Back 14 Jenkins Street, Malingo Junction, Buea, Cameroon',
  phone: '+256 700 123 456',
  email: 'info@fongangcyrilconsultancy.com',
  hours: 'Monday – Friday: 08:00 – 17:00 EAT',
};
