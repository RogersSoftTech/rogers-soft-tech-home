export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string;
  /** The product's site, or its page here. Omit for a description-only card, such as a private project. */
  url?: string;
  callToAction?: string;
  status?: string;
  disclaimer?: string;
  image?: {
    src: string;
    alt: string;
  };
}

/** Every product except RunbookAtlas, which has its own section above these on the home page. */
export const products: readonly Product[] = [
  {
    id: 'my_money',
    name: 'My Money',
    category: 'Personal Finance',
    status: 'Coming Soon',
    description:
      'A clear, private view of your income, bills, and pay dates, planned month by month.',
    technologies: 'TypeScript and C#',
    url: 'https://my-money.rogers-soft-tech.com/',
    callToAction: 'Explore My Money',
    image: {
      src: '/my-money-logo.webp',
      alt: 'My Money logo with a laptop, a rising chart and coins',
    },
  },
  {
    id: 'hestialink',
    name: 'HestiaLink',
    category: 'School and Family',
    status: 'In Development',
    description:
      'School and home, connected. One simple place for families to see grades, assignments, and messages from teachers, in English and Spanish.',
    technologies: 'C#, Angular, and PostgreSQL',
    image: {
      src: '/hestialink-badge.webp',
      alt: 'HestiaLink logo with a house, a flame, and an open book',
    },
  },
  {
    id: 'dev_tools',
    name: 'DevFlightDeck',
    category: 'Developer Tooling',
    status: 'In Development',
    description:
      'A Windows desktop app that brings a software developer’s everyday tasks into one place. Search code across GitHub and Bitbucket, call and load test APIs, and estimate how much traffic a system can handle.',
    technologies: 'Angular and Electron',
    url: '/devflightdeck',
    callToAction: 'Try DevFlightDeck in your browser',
    image: {
      src: '/devflightdeck-logo-mark.webp',
      alt: 'DevFlightDeck logo with an aircraft cockpit',
    },
  },
  {
    id: 'workstation_provisioning',
    name: 'RigWrench',
    category: 'Developer Tooling',
    status: 'Release Candidate',
    description:
      'A desktop app that gets a new Windows 11 PC ready for software development. It checks the PC, installs and configures the tools, then verifies the setup. Businesses can tailor it with their own branding, applications, and roles.',
    technologies: 'Angular, C#, and PowerShell',
    url: '/rigwrench',
    callToAction: 'Click through RigWrench',
    image: {
      src: '/rigwrench-logo-mark.webp',
      alt: 'RigWrench logo with a wrench across a desktop monitor that shows a checklist',
    },
  },
];

/** Experiments and recreational projects. */
export const labs: readonly Product[] = [
  {
    id: 'career_vector',
    name: 'CareerVector',
    category: 'Job Search',
    status: 'In Development',
    description:
      'A Windows desktop app for a job search. It finds openings at the employers you follow, shows how well each one matches your experience, and prepares a résumé for you to review. You decide what to send, and you send it yourself.',
    technologies: 'Angular, C#, and SQLite',
    image: {
      src: '/careervector-badge.webp',
      alt: 'CareerVector logo with a compass',
    },
  },
  {
    id: 'mass_lottery',
    name: 'MassLottery',
    category: 'Recreational Application',
    description:
      'An independent recreational application for Massachusetts Lottery random number generation.',
    technologies: 'Python and Flask',
    url: 'https://mass-lottery.rogers-soft-tech.com/',
    callToAction: 'Explore MassLottery',
    disclaimer:
      'For entertainment purposes only. This application is not affiliated with the Massachusetts State Lottery and does not improve the odds of winning.',
    image: {
      src: '/mass-lottery-emblem.webp',
      alt: 'Mass Lottery logo with lottery balls',
    },
  },
];
