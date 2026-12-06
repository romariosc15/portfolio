export const profile = {
  name: 'Jaime Sarmiento',
  firstName: 'Jaime',
  role: 'Frontend developer',
  email: 'hello@jaimesarmiento.dev',
  github: 'https://github.com/romariosc15',
  linkedin: 'https://www.linkedin.com/in/romariosarmiento/',
  city: 'Ilo, Peru',
  timeZone: 'America/Lima',
  timeZoneLabel: 'PET · UTC−5',
  cv: '/Jaime_Sarmiento_CV_EN_2026.pdf',
  // Short status for the hero chip; the contact card adds the detail.
  availability: 'Open to frontend roles',
  availabilityDetail: 'Full-time or part-time, remote',
};

export interface Job {
  company: string;
  role: string;
  start: string;
  end: string | null;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const experience: Job[] = [
  {
    company: 'Globant',
    role: 'Web UI Developer',
    start: '2024-05',
    end: null,
    period: 'May 2024 — Present',
    location: 'Remote',
    summary: 'Vue 3 features for a large product built on microfrontends and a design system.',
    highlights: [
      'Developed and deployed Vue 3 features to improve user experience and accessibility.',
      'Implemented unit tests and analytics tracking.',
      'Managed application releases and deployment cycles.',
      'Supported new-hire onboarding through pair programming.',
    ],
    tags: ['Vue 3', 'Microfrontends', 'Design systems'],
  },
  {
    company: 'Intive',
    role: 'Software Developer',
    start: '2022-12',
    end: '2023-12',
    period: 'Dec 2022 — Dec 2023',
    location: 'Remote',
    summary: 'Nuxt.js features and the migration of a codebase from Vue 2 to Vue 3.',
    highlights: [
      'Delivered Nuxt.js features with unit tests in Jest.',
      'Led migration efforts from Vue 2 to Vue 3.',
      'Configured CI/CD pipelines and managed releases with Azure DevOps.',
    ],
    tags: ['Nuxt.js', 'Jest', 'Azure DevOps'],
  },
  {
    company: 'Globant',
    role: 'Web UI Developer',
    start: '2021-11',
    end: '2022-11',
    period: 'Nov 2021 — Nov 2022',
    location: 'Remote',
    summary: 'Content delivery through Contentful and custom Node.js REST APIs.',
    highlights: [
      'Integrated Contentful CMS with custom Node.js REST APIs.',
      'Mentored team members and helped solve development challenges.',
    ],
    tags: ['Contentful', 'Node.js', 'REST APIs'],
  },
  {
    company: 'Oktana',
    role: 'Software Engineer',
    start: '2020-09',
    end: '2021-10',
    period: 'Sep 2020 — Oct 2021',
    location: 'Remote',
    summary: 'Salesforce development with Lightning Web Components, Apex and React tooling.',
    highlights: [
      'Developed Lightning Web Components and Apex services, querying data with SOQL.',
      'Contributed to a React and JSforce app that generated demo data for reports.',
    ],
    tags: ['Salesforce', 'React', 'JavaScript'],
  },
  {
    company: 'Innovahora',
    role: 'Full-Stack Web Developer',
    start: '2019-09',
    end: '2020-08',
    period: 'Sep 2019 — Aug 2020',
    location: 'Ilo, Peru',
    summary: 'Online stores, website maintenance and backend work for local clients.',
    highlights: [
      'Built online stores with Vue and jQuery from Photoshop designs.',
      'Developed Python features and PHP REST APIs, modeled SQL databases.',
    ],
    tags: ['Vue', 'PHP', 'Python', 'SQL'],
  },
];

export const highlights = [
  { value: '6+', label: 'Years building for the web', tone: 'blue' },
  { value: '4', label: 'Companies, from agency to global teams', tone: 'yellow' },
  { value: '5+', label: 'Years working fully remote', tone: 'green' },
  { value: '3', label: 'Personal products in progress', tone: 'coral' },
] as const;

export const capabilities = [
  {
    title: 'Vue & Nuxt interfaces',
    text: 'Accessible, responsive features in Vue 3 and Nuxt.js, from component to release.',
    icon: 'layers',
    tone: 'blue',
  },
  {
    title: 'Framework migrations',
    text: 'Moving codebases from Vue 2 to Vue 3 step by step, without stopping delivery.',
    icon: 'arrow',
    tone: 'yellow',
  },
  {
    title: 'Testing & quality',
    text: 'Unit tests with Jest, analytics tracking and reviews that keep releases calm.',
    icon: 'check',
    tone: 'green',
  },
  {
    title: 'Design systems',
    text: 'Building features inside microfrontends and shared component libraries.',
    icon: 'grid',
    tone: 'coral',
  },
  {
    title: 'CI/CD & releases',
    text: 'Pipelines and release cycles with Azure DevOps, Git and Docker.',
    icon: 'rocket',
    tone: 'violet',
  },
  {
    title: 'Mentoring',
    text: 'Onboarding new developers through pair programming and technical guidance.',
    icon: 'people',
    tone: 'blue',
  },
] as const;

export const stack = [
  'Vue 3',
  'Nuxt.js',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Jest',
  'Azure DevOps',
  'Docker',
  'AWS',
];

export const education = {
  degree: "Bachelor's degree in Systems Engineering and Informatics",
  school: 'Universidad Nacional de Moquegua',
  period: '2015 — 2019',
  location: 'Ilo, Peru',
};

export interface Course {
  title: string;
  issuer: string;
  /** Issue date as YYYY-MM, rendered as "Mon YYYY". */
  issued: string;
  /** Language of the title when it is not English, such as a Spanish program name. */
  lang?: string;
}

// From LinkedIn, newest first.
export const courses: Course[] = [
  {
    title: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'VMEdu',
    issued: '2021-07',
  },
  {
    title: 'Salesforce Certified JavaScript Developer I',
    issuer: 'Salesforce',
    issued: '2021-06',
  },
  {
    title: 'Salesforce Certified Platform Developer I',
    issuer: 'Salesforce',
    issued: '2021-04',
  },
  {
    title: 'Desarrollo Web Full Stack',
    issuer: 'TECSUP',
    issued: '2021-01',
    lang: 'es',
  },
];

export const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'Upper intermediate' },
];

export const learning = [
  'Building Inti Reserve, online booking and returning customers for barbershops and beauty salons in Peru.',
  'Building Ranti Store, a technology e-commerce site with Nuxt, Supabase and Cloudflare Workers.',
  'Growing Chapa11, football mini-games with a custom API and PostgreSQL.',
  'Using AI-assisted programming in day-to-day work.',
];
