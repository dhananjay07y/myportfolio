// Made by Dhananjay Yadav

export const site = {
  name: 'Dhananjay Yadav',
  firstName: 'Dhananjay',
  lastName: 'Yadav',
  handle: 'dhananjay07y',
  brand: 'PLACEHOLDER_BRAND', // e.g. 'dhananjayyadav.dev' — provide your domain
  email: 'dhananjay0439@gmail.com',
  location: 'Lucknow, Uttar Pradesh, India',
  timeZone: 'Asia/Kolkata', // inferred from location
  timeZoneLabel: 'IST',     // inferred from location
  url: 'https://vercel.app',   // e.g. your Vercel deployment URL
  tagline: 'Java Developer | Full Stack Developer | AI & ML Enthusiast',
  roles: [
    'Java Developer',
    'Full Stack Developer',
    'AI & ML Enthusiast',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/dhananjay07y' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhananjayyadav07' },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/djay_here07?lqvp=Nms3djYwNnhjNXVl' },
  source: { label: 'Source Code', href: '#PLACEHOLDER' }, // not provided
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.github,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#services' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
