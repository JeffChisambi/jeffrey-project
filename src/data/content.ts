import profileImg from '../assets/profile.jpg';
import caseStudy1Img from '../assets/case-study-1.jpg';
import magengrimImg from '../assets/magengrim.png';
import marketplaceImg from '../assets/marketplace.jpg';
import servicesImg from '../assets/services.jpg';

export const LINKS = {
  getStarted: 'https://framer.link/Z1h7gsj',
  bookCall: 'https://cal.com/rick/get-rick-rolled',
  behance: 'https://www.behance.net/',
  email: 'mailto:jeffrey@magengrim.com',
};

export interface BrandLogo {
  name: string;
  src: string;
  displayHeight: number;
}

export const BRAND_LOGOS: BrandLogo[] = [
  {
    name: 'KwathuDrive',
    src: '/logos/kwathudrive.png',
    displayHeight: 28,
  },
  {
    name: 'KwathuPay',
    src: '/logos/kwathupay.png',
    displayHeight: 26,
  },
  {
    name: 'Ophunzila',
    src: '/logos/ophunzila.png',
    displayHeight: 24,
  },
  {
    name: 'EmployeeUplift',
    src: '/logos/employeeuplift.png',
    displayHeight: 30,
  },
  {
    name: 'Pine',
    src: '/logos/pine.png',
    displayHeight: 32,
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
    image: caseStudy1Img,
    href: 'https://investpine.online/',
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
    id: 'profile-tile',
    image: profileImg,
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
    id: 'proj-6',
    image: marketplaceImg,
    href: LINKS.behance,
    alt: 'Marketplace case study',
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
];

export const WIDE_CASE_STUDY: GridProject = {
  id: 'proj-wide',
  image: magengrimImg,
  href: 'https://magengrim.com/',
  alt: 'Magengrim case study',
  label: 'View Casestudy',
  aspect: 'landscape',
};

export const ABOUT_SKILLS = [
  'Full-Stack Development',
  'AI Engineering',
  'Software Architecture',
  'Web Development',
  'Mobile Applications',
  'UI/UX Design',
  'Machine Learning',
  'Entrepreneurship',
];

export const EXPERIENCE = [
  { role: 'Software Engineer', company: 'Cool Enterprises Limited', period: 'Nov 2025 – Nov 2026' },
  { role: 'Founder & Software Engineer', company: 'Magengrim', period: 'Present' },
  { role: 'Independent Software Developer', company: 'Freelance', period: 'Ongoing' },
];

export const PROFILE_IMAGE = profileImg;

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
    number: '01',
    icon: 'vision' as const,
    title: 'Discovery & Planning',
    description:
      'Every successful product starts with understanding the problem. I work with you to identify your objectives, understand your requirements, define the project scope, and establish a clear technical roadmap.',
  },
  {
    number: '02',
    icon: 'request' as const,
    title: 'Design & Development',
    description:
      'With a clear direction established, I translate requirements into functional solutions. From interface design and system architecture to frontend and backend development, I build with usability, performance, and scalability in mind.',
  },
  {
    number: '03',
    icon: 'deliver' as const,
    title: 'Testing & Deployment',
    description:
      'Before delivery, I thoroughly test the application, resolve issues, and optimise its performance. Once everything is ready, I deploy the solution, provide the necessary documentation, and ensure a smooth handover.',
  },
];

export const SERVICES_IMAGE = servicesImg;

export const SERVICE_TAGS = [
  'Full-Stack Development',
  'AI & Machine Learning Engineering',
  'Web Application Development',
  'Mobile Application Development',
  'Backend & API Engineering',
  'UI/UX Design',
  'Software Architecture',
  'Cloud Infrastructure & Deployment',
];

export const SERVICE_CARDS = [
  {
    id: 'full-stack',
    icon: 'code' as const,
    title: 'Full-Stack Development',
    description:
      'Building modern, responsive web applications backed by robust architectures, secure APIs, and scalable databases. From frontend interfaces to backend infrastructure, I engineer complete software solutions.',
  },
  {
    id: 'ai-ml',
    icon: 'cpu' as const,
    title: 'AI & Machine Learning',
    description:
      'Developing intelligent systems that transform data into actionable insights, automate complex processes, and solve real-world problems through machine learning and AI technologies.',
  },
  {
    id: 'mobile-dev',
    icon: 'smartphone' as const,
    title: 'Mobile Application Development',
    description:
      'Creating intuitive, high-performance mobile applications that deliver seamless experiences across devices, combining thoughtful interfaces with powerful backend systems.',
  },
  {
    id: 'backend-api',
    icon: 'server' as const,
    title: 'Backend & API Engineering',
    description:
      'Engineering secure, reliable, and scalable backend systems. Designing RESTful APIs, database architectures, authentication systems, and integrations that power modern applications.',
  },
  {
    id: 'ui-ux-design',
    icon: 'layout' as const,
    title: 'UI/UX & Product Design',
    description:
      'Translating ideas into intuitive digital experiences through user-centred design, thoughtful interaction patterns, and clean, functional interfaces.',
  },
  {
    id: 'cloud-devops',
    icon: 'cloud' as const,
    title: 'Cloud & DevOps Engineering',
    description:
      'Deploying, managing, and optimising production-ready applications using modern infrastructure, containerisation, server management, and automated deployment workflows.',
  },
];

export const MARQUEE_ROW_1 = [
  { label: 'RESTful APIs', icon: 'arrows' as const },
  { label: 'Database Design', icon: 'layers' as const },
  { label: 'AI & ML Models', icon: 'sparkle' as const },
  { label: 'React & TypeScript', icon: 'shapes' as const },
  { label: 'Mobile Apps', icon: 'box' as const },
  { label: 'UI/UX Systems', icon: 'pen' as const },
];

export const MARQUEE_ROW_2 = [
  { label: 'Performance Tuning', icon: 'gauge' as const },
  { label: 'Web Applications', icon: 'globe' as const },
  { label: 'Cloud Deployment', icon: 'share' as const },
  { label: 'CI/CD Pipelines', icon: 'arrows' as const },
  { label: 'Observability', icon: 'eye' as const },
  { label: 'System Architecture', icon: 'layers' as const },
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

export const FAQ_TAGS = [
  'Full-Stack Development',
  'AI Engineering',
  'Software Architecture',
];

export const FAQ_ITEMS = [
  {
    question: 'What services do you provide?',
    answer:
      'I specialize in full-stack software development, web and mobile application development, AI engineering, backend systems, API development, and UI/UX design. I build complete digital solutions tailored to specific business and technical needs.',
  },
  {
    question: 'How do I start working with you?',
    answer:
      "Simply reach out through my contact form or book a consultation. We'll discuss your idea, objectives, technical requirements, and the best approach to bringing your project to life.",
  },
  {
    question: 'What technologies and tools do you use?',
    answer:
      "I work with modern technologies including JavaScript, TypeScript, React, React Native, Node.js, NestJS, PostgreSQL, Docker, and AI/ML technologies. My technology choices depend on the project's requirements, scalability, and long-term objectives.",
  },
  {
    question: 'How long does a project take?',
    answer:
      'Project timelines depend on complexity, features, and technical requirements. Smaller applications may take a few weeks, while more sophisticated systems can require several months. I establish realistic milestones before development begins.',
  },
  {
    question: 'Do you provide revisions?',
    answer:
      'Yes. I believe in collaborative development. I welcome feedback throughout the project and make adjustments to ensure the final product aligns with the agreed requirements and expectations.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      "I'm interested in building technology solutions across finance, education, healthcare, agriculture, business automation, and other industries where software can solve meaningful problems.",
  },
  {
    question: 'Do you offer both design and development?',
    answer:
      'Absolutely. I work across the entire product development process, from UI/UX design and frontend development to backend engineering, database architecture, and deployment.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'Pricing depends on the scope, complexity, and technical requirements of each project. I provide tailored quotations after understanding the project objectives and expected deliverables.',
  },
  {
    question: 'Can you redesign my existing website or application?',
    answer:
      'Yes. I can help modernize existing digital products through improved interfaces, better performance, cleaner architecture, enhanced functionality, and scalable backend solutions.',
  },
];
