export const profile = {
  name: 'Tarang Agrawal',
  github: 'https://github.com/Tarang06go',
  linkedin: 'https://www.linkedin.com/in/tarang-agrawal-19774b2a9/',
  email: 'goyal03tarang@gmail.com',
  portrait: '/images/tarang.webp',
  resumeFile: '/Tarang_Agrawal_Resume.pdf',
};

export const navigation = [
  { title: 'Work', href: '/work/' },
  { title: 'About', href: '/about/' },
  { title: 'Resume', href: '/resume/' },
  { title: 'Contact', href: '/#contact' },
];

export const currently = {
  text: 'I’m building this corner of the web and experimenting with how a few lines of math can bring a surface to life.',
  link: { title: 'Explore the wave study', href: '/lab/' },
};

export interface ResumeEntry {
  title: string;
  detail: string;
  date?: string;
  url?: string;
}
export const resumeSections: { title: string; entries: ResumeEntry[] }[] = [
  { title: 'Experience', entries: [] },
  { title: 'Certifications', entries: [] },
  { title: 'Achievements', entries: [] },
  { title: 'Hackathons', entries: [] },
  { title: 'Releases', entries: [] },
];
