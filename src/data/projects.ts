import type { ImageMetadata } from 'astro';
import techableTeaser from '../assets/teasers/techable-training.webp';
import mentoriumTeaser from '../assets/teasers/mentorium.svg';

export interface Project {
  title: string;
  date: string;
  /** Where or how the work happened: organization, role, or funder. */
  context: string;
  /** Author names; must match `people` below to get a link or bold. Append † for equal contribution.
   *  Leave as just ['Samuel Osei'] for solo work and the author line is hidden. */
  authors: string[];
  note?: string;
  blurb: string;
  teaser?: ImageMetadata;
  links?: { paper?: string; poster?: string; website?: string; code?: string };
}

export const people: Record<string, { link?: string; self?: boolean }> = {
  'Samuel Osei': { self: true },
  'Theresa-Samuelle M. A. Adjaidoo': {
    link: 'https://webapps.knust.edu.gh/staff/dirsearch/profile/summary/7e6952af14b8.html',
  },
};

export const projects: Project[] = [
  {
    title: 'Accessible Digital-Skills Program for Students with Disabilities',
    date: '2025',
    context: 'TechAble, with support from the IEEE Computer Society',
    authors: ['Samuel Osei'],
    blurb:
      'An eight-week program that trained 44 university students with disabilities in web development, graphic design, and digital marketing, with a mentor for every participant and loaned laptops for those without one. In the evaluation (n = 39), participants who met their mentors weekly rated mentorship 8.9/10, against 5.3/10 for those who met monthly. Participant input also led to mid-cohort changes, such as dropping an attendance threshold that penalized people with medical and caregiving commitments.',
    teaser: techableTeaser,
    links: { website: 'https://techable.africa' },
  },
  {
    title: 'Mentorium: An Academic Mentorship Management Platform',
    date: '2024 – 2026',
    context: 'Undergraduate thesis, KNUST',
    authors: ['Samuel Osei', 'Vanessa Ofosu', 'Theresa-Samuelle M. A. Adjaidoo'],
    blurb:
      'A full-stack platform that pairs first-year students with lecturer mentors using a performance-balanced matching algorithm, cutting coordinators’ manual assignment time by 70%. Faculty dashboards track mentee performance across the undergraduate years. Deployed in 2026 to more than 500 students.',
    teaser: mentoriumTeaser,
    links: {
      paper: 'https://docs.google.com/document/d/1r2hTiDmopHf6DNIMQy62dZBYFtcuER9096WIbzvqZ4k/edit?tab=t.0',
      poster: 'https://docs.google.com/presentation/d/1yORTlUvPpynJUeCNJYBE4rzdQ5JUQC0e386aZOxvUmQ/edit?usp=sharing',
    },
  },
  {
    title: 'Accessible Digital Design Framework for Ghanaian Public Services',
    date: '2026',
    context: 'Independent open-source project',
    authors: ['Samuel Osei'],
    blurb:
      'An open specification for government websites built on WCAG 2.2 AA, a low-bandwidth page budget, and verified character support for Twi, Ga, Ewe, and Dagbani, with a reference WordPress theme that implements it. Prepared for presentation to the National Information Technology Agency (NITA).',
  },
  {
    title: 'Project ReL: Online Learning for Deaf and Hard-of-Hearing Students',
    date: '2022',
    context: 'Project lead and developer',
    authors: ['Samuel Osei'],
    blurb:
      'An online learning platform for deaf and hard-of-hearing learners, with Ghanaian Sign Language interpretation and transcripts for every lesson. Tested with students at the Ashanti School for the Deaf and reworked around their feedback; I also organized a stakeholder conference on accessible education for deaf learners.',
  },
];
