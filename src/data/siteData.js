import partnerCoreMining from '../assets/partner-site-core-mining.jpg';
import partnerXinyang from '../assets/partner-site-xinyang.jpg';
import partnerCaminco from '../assets/partner-site-caminco.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Our Story', href: '/about#story' },
      { label: 'Our Values', href: '/about#values' },
    ],
  },
  { label: 'Services', href: '/services' },
  { label: 'Contact Us', href: '/contact' },
];

export const STATS = [
  { value: 8, suffix: '', label: 'Years of Experience' },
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
      'Gold exploration and geological project coordination across Cameroon and the wider Central African region, from reconnaissance to drill-target development.',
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
      'Coordination of environmental and social assessments for mineral projects across Cameroon, working with accredited environmental consultants.',
  },
  {
    id: 'compliance',
    icon: 'Shield',
    title: 'Compliance & Licensing',
    description:
      'Support with licensing, permitting, regulatory documentation, and community relations for gold exploration, development, and trading in Cameroon.',
  },
  {
    id: 'trading',
    icon: 'BarChart2',
    title: 'Gold Trading Advisory',
    description:
      'Trusted connections between legitimate gold producers, sellers, buyers, and investors across Cameroon and the Central African gold market.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dr. James Okafor',
    role: 'CEO, Okafor Resources Ltd.',
    text: 'Africa Gateway Consultancy transformed our exploration programme. Their geological expertise and knowledge of African regulatory landscapes is second to none. We moved from concept to drilling permit in under six months.',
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

export const CONTACT = {
  address: 'Douala, Carrefour Lycée Makepe',
  phone: '+256 700 123 456',
  email: 'africangatewaytradeinvestment@gmail.com',
  hours: 'Monday – Friday: 08:00 – 17:00 EAT',
};

export const PARTNER_COMPANIES = [
  {
    name: 'Core Mining Ltd',
    image: partnerCoreMining,
  },
  {
    name: 'Xin Yang',
    image: partnerXinyang,
  },
  {
    name: 'Caminco SA',
    image: partnerCaminco,
  },
];
