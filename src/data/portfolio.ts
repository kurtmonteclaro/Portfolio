export type Project = {
  id: string;
  name: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  status: string;
  development: string;
  planned?: string;
  note?: string;
  screenshot: { src: string; alt: string };
  github: string;
  demo?: string;
};

type EducationEntry = {
  institution: string;
  program: string;
  details: string;
  graduation: { label: string; dateTime: string };
  highlights: string[];
};

export const portfolio = {
  name: 'Kurt David M. Monteclaro',
  nameLines: ['Kurt David M.', 'Monteclaro'],
  shortName: 'Kurt Monteclaro',
  headline: 'Aspiring Software Developer | IT Student',
  location: 'Cebu City, Philippines',
  email: 'kdmonteclaro@gmail.com',
  github: 'https://github.com/kurtmonteclaro',
  linkedin: 'https://www.linkedin.com/in/kurt-david-monteclaro-661224191/',
  githubHandle: 'kurtmonteclaro',
  introduction:
    'I’m an IT student interested in full-stack development, building useful web applications, and exploring emerging technologies.',
  aboutPortrait: {
    src: '/images/about-portrait.webp',
    alt: 'Kurt David M. Monteclaro wearing a dark suit and tie',
    width: 840,
    height: 1050,
  },
  about: [
    'I’m pursuing a Bachelor of Science in Information Technology at Cebu Institute of Technology – University. Through coursework and team projects, I’ve explored how interfaces, APIs, and databases work together to solve practical problems.',
    'I enjoy breaking down problems and learning the tools that help me solve them. I’m seeking an IT internship or OJT where I can contribute to a development team and learn from its day-to-day work.',
  ],
  education: [
    {
      institution: 'Cebu Institute of Technology – University',
      program: 'Bachelor of Science in Information Technology',
      details: 'Programming, database management, networking, and systems development',
      graduation: { label: 'Expected graduation in June', dateTime: '2027-06' },
      highlights: ['GWA 4.6', '2nd Year – Top 4 Overall BSIT'],
    },
    {
      institution: 'University of Cebu – Main Campus',
      program: 'Senior High School',
      details: 'Science, Technology, Engineering, and Mathematics (STEM)',
      graduation: { label: 'Graduated', dateTime: '2022' },
      highlights: ['High Honors'],
    },
  ] satisfies EducationEntry[],
  resume: {
    href: '/kurt-david-monteclaro-resume.pdf',
    filename: 'Kurt-David-Monteclaro-Resume.pdf',
  },
};


export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Tech Stack' },
  { id: 'education', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const projects: Project[] = [
  {
    id: 'gister', name: 'Gister', title: 'AI-powered code review platform',
    note: 'Latest Project', status: 'In development',
    description: 'A code review workspace for GitHub repositories. Gister brings repository discovery and synchronization into one place, laying the groundwork for automated reviews.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'GitHub API & OAuth', 'Vitest', 'Playwright', 'Vercel'],
    features: ['GitHub sign-in and protected workspace routes', 'Search and filter your public repositories', 'Import repositories and synchronize their metadata', 'Read-only repository access and encrypted credential storage', 'Automated unit, database and browser tests'],
    development: 'Repository integration is implemented and tested locally. Hosted consent, import and synchronization still await end-to-end verification.',
    planned: 'AI analysis, bug and vulnerability detection, code quality assessment and suggested improvements are on the roadmap.',
    screenshot: { src: '/images/projects/gister.webp', alt: 'Gister public landing page with its labeled code review example' },
    github: 'https://github.com/kurtmonteclaro/Gister', demo: 'https://gister-chi.vercel.app/',
  },
  {
    id: 'creditor', name: 'CrediTOR', title: 'Secure transcript of records verification',
    note: 'Capstone Project', status: 'Public demo',
    description: 'A document verification platform for issuing official academic transcripts and checking their authenticity using QR codes or document control numbers.',
    technologies: ['Spring Boot', 'Java', 'PostgreSQL', 'JWT Authentication', 'REST API', 'React', 'Tailwind CSS'],
    features: ['Secure TOR issuance and PDF upload with preview', 'QR verification and document control number lookup', 'Document status management and activity audit trail', 'Public verification with personal information masking'],
    development: 'The transcript verification portal has a public demonstration and source repository.',
    screenshot: { src: '/images/projects/creditor.webp', alt: 'CrediTOR transcript verification portal' },
    github: 'https://github.com/xaviersabornido/CrediTOR', demo: 'https://credi-tor.vercel.app/',
  },
  {
    id: 'probetect', name: 'ProbeTect', title: 'AI-powered learning and quiz generation',
    status: 'Public demo',
    description: 'An educational workspace that turns uploaded learning materials into interactive practice quizzes with personalized AI feedback.',
    technologies: ['Django', 'Python', 'PostgreSQL', 'Supabase', 'Google Gemini API', 'Tailwind CSS'],
    features: ['Generate quizzes from PDF learning materials', 'Structured AI responses and personalized feedback', 'Interactive learning dashboard with progress indicators', 'User profiles with light and dark themes'],
    development: 'The learning platform has a public demonstration and source repository.',
    screenshot: { src: '/images/projects/probetect.webp', alt: 'ProbeTect homepage showing a PDF-to-quiz preview' },
    github: 'https://github.com/primzcm/CSIT327-G7-ProbeTect', demo: 'https://csit327-g7-probetect.onrender.com/',
  },
  {
    id: 'uddnrs', name: 'UDDNRS', title: 'Unified Disaster Damage and Needs Reporting System',
    status: 'Source available',
    description: 'Tracks disaster damage and needs reports through verification workflows, with role-based permissions for platform users.',
    technologies: ['ServiceNow', 'React', 'JavaScript'],
    features: ['Damage and needs report submission', 'Verification workflows and report tracking', 'Role-based permissions'],
    development: 'Project source and documentation are available on GitHub.',
    screenshot: { src: '/images/projects/uddnrs.webp', alt: 'UDDNRS homepage with disaster report submission and tracking options' },
    github: 'https://github.com/kurtmonteclaro/Unified-Disaster-Damage-and-Needs-Reporting-System',
  },
];
