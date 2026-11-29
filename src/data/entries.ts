export interface Entry {
  title: string;
  /** Plain-text detail after the title, e.g. organization or amount. */
  detail?: string;
  date: string;
  subtitle?: string;
}

export const grants: Entry[] = [
  {
    title: 'IEEE Computer Society Diversity and Inclusion Fund',
    detail: '$8,000',
    date: '2024',
    subtitle: 'Funded TechAble’s first digital-skills cohort for persons with disabilities in Ghana.',
  },
  {
    title: 'IEEE Computer Society TCSE Grant',
    detail: '$1,500',
    date: '2024',
    subtitle: 'Funded Code2STEM, an outreach program introducing basic school students to computing.',
  },
];

export const honors: Entry[] = [
  { title: 'Yoast Diversity Fund Award', detail: 'funded talk at WordCamp Masaka, Uganda', date: '2025' },
  {
    title: 'Vice-Chancellor’s Student Excellence Award (International Exploit)',
    detail: 'Finalist, KNUST',
    date: '2025',
  },
  {
    title: 'Africa meets Bavaria',
    detail: 'selected participant, Digital Product School, UnternehmerTUM',
    date: '2025',
  },
  { title: 'Broadening Participation in Computing & Software Engineering Award', detail: 'IEEE CS', date: '2024' },
  { title: 'Most Innovative Project Award', detail: 'Enactus Ghana', date: '2022' },
];

export const service: Entry[] = [
  {
    title: 'Founder and Executive Director',
    detail: 'TechAble Foundation',
    date: '2025 – Present',
    subtitle: 'Digital and AI skills for persons with disabilities; more than 60 people trained across programs.',
  },
  {
    title: 'Organizing Team Member',
    detail: 'WordPress Accessibility Day',
    date: '2026 – Present',
    subtitle: 'A 24-hour global conference on web accessibility with 2,000+ participants.',
  },
  {
    title: 'Meetup Organizer',
    detail: 'WordPress and WooCommerce communities, Kumasi and Accra',
    date: '2024 – Present',
  },
  {
    title: 'Founder and Chair',
    detail: 'IEEE Computer Society Student Branch Chapter, KNUST',
    date: '2025',
  },
  { title: 'Vice President', detail: 'IEEE Student Branch, KNUST', date: '2024 – 2025' },
  {
    title: 'Lead',
    detail: 'Google Developer Group on Campus, KNUST',
    date: '2023 – 2024',
    subtitle: 'Organized 24+ workshops, hackathons, and talks; grew membership to more than 500.',
  },
];

export const experience: Entry[] = [
  { title: 'Software Engineer', detail: 'IC Asset Managers, Accra', date: '2025 – Present' },
  { title: 'Full-Stack Engineer', detail: 'Breakeven (independent product)', date: '2026 – Present' },
  { title: 'Software Engineer Intern', detail: 'AmaliTech, Accra', date: '2024' },
];

export const memberships: Entry[] = [
  { title: 'IEEE & IEEE Computer Society', date: '2024 – Present' },
  { title: 'Black in AI', date: '2023 – Present' },
  { title: 'National Society of Black Engineers (NSBE)', date: '2023 – Present' },
];
