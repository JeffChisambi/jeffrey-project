export const LINKS = {
  getStarted: 'https://framer.link/Z1h7gsj',
  bookCall: 'https://cal.com/rick/get-rick-rolled',
  behance: 'https://www.behance.net/',
  email: 'mailto:hello@framebase.design',
};

export interface BrandLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export const BRAND_LOGOS: BrandLogo[] = [
  {
    name: 'Opal',
    src: 'https://framerusercontent.com/images/otv1rEDn2X7h8TFtKPCksQmAEKQ.svg?width=75&height=17',
    width: 96,
    height: 22,
  },
  {
    name: 'Dune',
    src: 'https://framerusercontent.com/images/rrRoFs4icQtustYbIGm5r5DXREI.svg?width=50&height=17',
    width: 78,
    height: 24,
  },
  {
    name: 'Oasis',
    src: 'https://framerusercontent.com/images/hhTRf8RciR9bakkAgIckAkEiQM.svg?width=57&height=18',
    width: 82,
    height: 24,
  },
  {
    name: 'Asterisk',
    src: 'https://framerusercontent.com/images/1ph1389RD4RtUDEfqVhWbujyF7s.svg?width=56&height=20',
    width: 98,
    height: 24,
  },
  {
    name: 'Eooks',
    src: 'https://framerusercontent.com/images/Yn3MOOL9rTXhK9U8MLvSnEoNP8.svg?width=45&height=14',
    width: 78,
    height: 22,
  },
];

export interface GridProject {
  id: string;
  image: string;
  href: string;
  alt: string;
  isProfile?: boolean;
  label?: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const PORTFOLIO_GRID: GridProject[] = [
  {
    id: 'proj-1',
    image: 'https://framerusercontent.com/images/GkhJfmw17Q5eehve51WR25Ijjnk.png?width=880&height=661',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'proj-2',
    image: 'https://framerusercontent.com/images/En1SV0rP485Zf5WOrpnHl3Nz658.png?width=960&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'proj-3',
    image: 'https://framerusercontent.com/images/bed888CTflXNK3KFX1R7VhRMtE.png?width=933&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'profile-tile',
    image: 'https://framerusercontent.com/images/roWFLkzHAotwSx5UxGPxpxMeA.jpg?width=904&height=1200',
    href: '#about-me',
    alt: 'profile pic',
    isProfile: true,
    label: 'About Me',
    aspect: 'portrait',
  },
  {
    id: 'proj-4',
    image: 'https://framerusercontent.com/images/QqqmFNIdzb0HbOiMSHvqZXkwT7w.png?width=1200&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'square',
  },
  {
    id: 'proj-5',
    image: 'https://framerusercontent.com/images/RYRvZnstUexQMOl8zRyrvDfDT0.png?width=800&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'proj-6',
    image: 'https://framerusercontent.com/images/jlIAaI4caPj3oVLaxetMd2RvY.png?width=800&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'proj-7',
    image: 'https://framerusercontent.com/images/MM7F7DNjn9gGQjHqbiowegENsRY.png?width=960&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
  {
    id: 'proj-8',
    image: 'https://framerusercontent.com/images/W7bXB4tsou7l5mHYU8sze3sBeg.png?width=933&height=1200',
    href: LINKS.behance,
    alt: 'project img',
    label: 'View Casestudy',
    aspect: 'portrait',
  },
];

export const ABOUT_SKILLS = [
  'Product Design',
  'Brand Identity Design',
  'UX Design',
  'Branding',
  'Packaging Design',
  'Figma',
  'Photoshop',
];

export const EXPERIENCE = [
  { role: 'Freelance', company: 'GreenLeaf Co', period: 'Currently' },
  { role: 'Brand Designer', company: 'UrbanFit Studio', period: '2023-24' },
  { role: 'Package Designer', company: 'GreenK Studio', period: '2020-22' },
];

export const PROFILE_IMAGE =
  'https://framerusercontent.com/images/roWFLkzHAotwSx5UxGPxpxMeA.jpg?width=904&height=1200';

export const RECENT_WORKS = [
  {
    id: 'rw-1',
    image: 'https://framerusercontent.com/images/bed888CTflXNK3KFX1R7VhRMtE.png?width=933&height=1200',
    href: LINKS.behance,
    alt: 'project img',
  },
  {
    id: 'rw-2',
    image: 'https://framerusercontent.com/images/JGI1jOpxUUfW0IRfPmx7eMGhc.png?width=686&height=1200',
    href: LINKS.behance,
    alt: 'project img',
  },
  {
    id: 'rw-3',
    image: 'https://framerusercontent.com/images/fsFDlU7CKq0E96MXMN9fUXrNw.png?width=1200&height=801',
    href: LINKS.behance,
    alt: 'project img',
  },
  {
    id: 'rw-4',
    image: 'https://framerusercontent.com/images/jlIAaI4caPj3oVLaxetMd2RvY.png?width=800&height=1200',
    href: LINKS.behance,
    alt: 'project img',
  },
  {
    id: 'rw-5',
    image: 'https://framerusercontent.com/images/RYRvZnstUexQMOl8zRyrvDfDT0.png?width=800&height=1200',
    href: LINKS.behance,
    alt: 'project img',
  },
];

export const PROCESS_IMAGE =
  'https://framerusercontent.com/images/djbcRHCD89IflJ1okJAa1J65cuM.png?width=1200&height=600';

export const PROCESS_STEPS = [
  {
    number: '1',
    icon: 'vision' as const,
    title: 'Define Your Vision',
    description:
      'Find the perfect plan tailored to your needs, offering the right balance of features, flexibility, and value to help you achieve your goals effortlessly.',
  },
  {
    number: '2',
    icon: 'request' as const,
    title: 'Submit Your Request',
    description:
      'Easily submit your design requirements through our private design portal, ensuring a seamless process where your vision is understood, refined, and brought to life with precision and creativity.',
  },
  {
    number: '3',
    icon: 'deliver' as const,
    title: 'Project Delivered',
    description:
      'As a dedicated freelancer, I ensure your project is completed with precision and delivered within 2-3 days. With a keen eye for detail and a passion for quality, I bring your vision to life—on time and beyond expectations.',
  },
];

export const SERVICES_IMAGE =
  'https://framerusercontent.com/images/p6Im6dfknHAI0ig4NqDcO4WNpc.jpg?width=898&height=1200';

export const SERVICE_TAGS = [
  'Product Design',
  'Brand Identity Design',
  'Branding',
  'Packaging Design',
  'Mochup Design',
];

export const SERVICE_CARDS = [
  {
    id: 'brand-identity',
    icon: 'crop' as const,
    title: 'Brand Identity',
    description:
      "Crafting unique, memorable brand identities that resonate with your audience — from logos to visual systems — ensuring every touchpoint reflects your brand's essence.",
  },
  {
    id: 'brand-design',
    icon: 'command' as const,
    title: 'Brand Design',
    description:
      'Designing sleek, impactful packaging that not only looks stunning but also connects with your ideal customers — turning first impressions into lasting brand loyalty.',
  },
  {
    id: 'package-design',
    icon: 'box' as const,
    title: 'Package Design',
    description:
      'Bringing your brand to life through high-fidelity product mockups, giving you a clear, realistic preview of how your packaging and visuals will stand out in the real world.',
  },
  {
    id: 'mochup-design',
    icon: 'layout' as const,
    title: 'Mochup Design',
    description:
      "Tailored design mockups that align perfectly with your brand's aesthetic — because every detail matters when showcasing your product's true potential.",
  },
];

export const MARQUEE_ROW_1 = [
  { label: 'Slide Decks', icon: 'presentation' as const },
  { label: 'Copywriting', icon: 'pen' as const },
  { label: 'Brand Graphics', icon: 'image' as const },
  { label: 'Brand Migration', icon: 'arrows' as const },
  { label: 'Package Design', icon: 'box' as const },
  { label: 'Branding', icon: 'sparkle' as const },
];

export const MARQUEE_ROW_2 = [
  { label: 'Optimization', icon: 'gauge' as const },
  { label: 'Brand Landing Pages', icon: 'globe' as const },
  { label: 'Social Media', icon: 'share' as const },
  { label: 'Icons', icon: 'shapes' as const },
  { label: 'Brand Visibility', icon: 'eye' as const },
  { label: 'Brand Integrations', icon: 'layers' as const },
];

export const REVIEWS_HERO_IMAGE =
  'https://framerusercontent.com/images/PjaPY2S6qP6ii6fCxTJHhHU66SM.png?width=1200&height=904';

export interface ReviewItem {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: string;
}

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    name: 'Richards Johnson',
    role: 'Creative Director & Lead Designer',
    avatar:
      'https://framerusercontent.com/images/GTWhJyJde9nAeuMXqgYJh6jQhrU.jpg?width=800&height=1200',
    quote:
      '"Working with Meily was a seamless experience. Her ability to merge creativity with functionality resulted in designs that not only looked stunning but also drove meaningful engagement. Highly recommended!"',
    rating: '5.0',
  },
  {
    name: 'June Lee',
    role: 'CEO of GreenRoots',
    avatar:
      'https://framerusercontent.com/images/c5E9pkEhKO6BmnqFuXLWa9Xqw34.png?width=904&height=1200',
    quote:
      '"Meily\'s strategic approach to design brought our brand vision to life. The packaging and brand elements she developed elevated our aesthetic and aligned perfectly with our sustainability values."',
    rating: '5.0',
  },
  {
    name: 'Jona Carter',
    role: 'Founder of EcoLux',
    avatar:
      'https://framerusercontent.com/images/hSbSnYWGLq3elsCJfJAmFGgQZOc.png?width=1200&height=904',
    quote:
      '"Every project Meily touches turns into a perfect blend of design and purpose. She crafted packaging that reflected our eco-friendly mission while making our products stand out on the shelves."',
    rating: '5.0',
  },
  {
    name: 'Sofia Toms',
    role: 'Founder at GreenK Studios',
    avatar:
      'https://framerusercontent.com/images/VG4Ga2U7ZktrC75M3Vg8eUynj4M.png?width=600&height=600',
    quote:
      '"Meily\'s designs speak for themselves — bold, strategic, and impactful. She took the time to understand our brand, delivering packaging concepts that resonated with our target audience and boosted our product\'s visibility."',
    rating: '5.0',
  },
];

export const STATS = [
  { value: 180, suffix: '+', label: 'design projects completed.' },
  { value: 96, suffix: '%', label: 'Client satisfaction rate.' },
  { value: 15, suffix: '+', label: 'Years of experience' },
];

export const FAQ_IMAGE =
  'https://framerusercontent.com/images/QqqmFNIdzb0HbOiMSHvqZXkwT7w.png?width=1200&height=1200';

export const FAQ_TAGS = ['Product Design', 'Brand Identity Design', 'Branding'];

export const FAQ_ITEMS = [
  {
    question: 'What services do you provide?',
    answer:
      'I specialize in brand identity and package design, with experience in web design, UI/UX, and to create brand experiences.',
  },
  {
    question: 'How do I start working with you?',
    answer:
      'Simply book a free discovery call or send over a brief about your project, goals, and timeline. We will align on scope and kick off within days.',
  },
  {
    question: 'What design tools do you use?',
    answer:
      'I primarily work in Figma, Adobe Illustrator, Adobe Photoshop, and Blender for high-fidelity 3D packaging mockups and visual systems.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Focused design requests are typically delivered within 2–3 days, while full brand identity and packaging systems generally take 2–4 weeks depending on scope.',
  },
  {
    question: 'Do you provide revisions?',
    answer:
      'Yes — every project includes structured revision rounds so we refine every visual detail together until it aligns seamlessly with your brand vision.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'I collaborate with founders and teams across skincare, sustainable packaging, food & beverage, lifestyle, wellness, and modern tech startups.',
  },
  {
    question: 'Do you offer development services?',
    answer:
      'Alongside brand identity and packaging, I build interactive Framer websites and partner with trusted engineers for custom web development.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'Projects are scoped transparently around your deliverables and timeline, with both fixed-fee brand packages and flexible ongoing creative retainers.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Absolutely. I can elevate your existing website with a sharper visual identity, refined typography, and a cohesive, conversion-ready design system.',
  },
];
