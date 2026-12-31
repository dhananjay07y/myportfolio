export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'e-book-management-system',
    title: 'E-Book Management System',
    type: 'Full Stack Web Application',
    role: 'Full Stack Developer',
    tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Apache Tomcat'],
    description:
      'Designed and developed a web-based platform for buying and selling e-books, featuring user authentication, role-based access, and MySQL database integration.',
    overview: 'PLACEHOLDER', // not provided
    architecture: 'PLACEHOLDER', // not provided
    implementation: 'PLACEHOLDER', // not provided
    stats: [], // not provided
    myRole: [], // not provided
    images: ['/Projects/e-book-management-system/1.jpeg'],
    hoverImage: '/Projects/e-book-management-system/1.jpeg',
    github: '', // not provided
    liveUrl: '', // not provided
  },
  {
    id: 2,
    slug: 'sas-shopping-cart',
    title: 'SAS Shopping Cart',
    type: 'Full Stack Web Application',
    role: 'Full Stack Developer',
    tech: ['HTML', 'CSS', 'JavaScript', 'Servlet', 'JSP', 'MySQL'],
    description:
      'Developed a shopping cart web application with user authentication, product browsing, item selection, secure checkout, and MySQL database management.',
    overview: 'PLACEHOLDER', // not provided
    architecture: 'PLACEHOLDER', // not provided
    implementation: 'PLACEHOLDER', // not provided
    stats: [], // not provided
    myRole: [], // not provided
    images: ['/Projects/sas-shopping-cart/1.jpeg'],
    hoverImage: '/Projects/sas-shopping-cart/1.jpeg',
    github: '', // not provided
    liveUrl: '', // not provided
  },
  {
    id: 3,
    slug: 'simon-says-game',
    title: 'Simon Says Game',
    type: 'Frontend Game',
    role: 'Frontend Developer',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Developed an interactive memory-based game with sequence memory logic and increasing difficulty.',
    overview: 'PLACEHOLDER', // not provided
    architecture: 'PLACEHOLDER', // not provided
    implementation: 'PLACEHOLDER', // not provided
    stats: [], // not provided
    myRole: [], // not provided
    images: ['/Projects/simon-says-game/1.jpeg'],
    hoverImage: '/Projects/simon-says-game/1.jpeg',
    github: '', // not provided
    liveUrl: '', // not provided
  },
];

export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
