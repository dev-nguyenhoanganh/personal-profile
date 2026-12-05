// All page copy lives here, so content can be edited without touching components.

export const profile = {
  name: 'Nguyen Hoang Anh',
  nameNative: 'グエン・ホアン・アン',
  role: 'Frontend engineer',
  tagline: 'I turn designs into fast, tested React apps, and lead the small teams that ship them.',
  location: 'Hanoi, Vietnam',
  github: 'https://github.com/dev-nguyenhoanganh',
  // TODO: add the address you want recruiters to use. The Contact button only appears when this is set.
  email: '',
  // TODO: optional, e.g. 'https://www.linkedin.com/in/your-handle'
  linkedin: '',
};

export const work = {
  status: 'Open to frontend and team-lead roles',
  intro:
    'Six years at Luvina Software building products for Japanese clients: from Adobe XD mockups to React SPAs with unit and end-to-end tests, deployed on AWS, Azure and Firebase.',
  offers: [
    {
      title: 'React & TypeScript apps',
      body: 'Single-page apps and admin CMSs with Material UI or Tailwind, GraphQL or REST, built to be read by the next developer.',
    },
    {
      title: 'Design to production',
      body: 'Figma and Adobe XD prototypes, HTML/CSS mockups with motion, and the detailed UI and API design documents that go with them.',
    },
    {
      title: 'Quality you can see',
      body: 'Jest and React Testing Library for units, Playwright for end-to-end, JSDoc so the code explains itself.',
    },
    {
      title: 'Leading small teams',
      body: 'Leading four-person frontend teams, working directly with clients on requirements, and onboarding new members.',
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Material UI',
    'Tailwind',
    'Jest',
    'Playwright',
    'GraphQL',
    'AWS',
    'Azure Static Web Apps',
    'Firebase',
    'Figma',
    'Git & SVN',
  ],
};

export type CareerItem = {
  period: string;
  role: string;
  project: string;
  points: string[];
  tech: string[];
  team: number;
};

export const career: CareerItem[] = [
  {
    period: 'Oct 2023 — now',
    role: 'Frontend lead',
    project: 'Healthcare management platform',
    points: [
      'Wrote the detailed design for the UI and the API.',
      'Built HTML/CSS/JS prototypes with the design team.',
      'Led four developers building the React + TypeScript SPA.',
      'Unit tests with Jest; trained new members.',
    ],
    tech: ['React', 'TypeScript', 'Material UI', 'Jest', 'Azure Static Web Apps', 'Firebase', 'Google Analytics'],
    team: 15,
  },
  {
    period: 'Mar 2023 — Sep 2023',
    role: 'Frontend team leader',
    project: 'Real-estate content management system',
    points: [
      'Worked with the client to pin down requirements.',
      'Led a team of four building the React application.',
      'Developed features and fixed bugs alongside the team.',
    ],
    tech: ['React', 'TypeScript', 'Material UI', 'Tailwind', 'AWS CodeCommit'],
    team: 7,
  },
  {
    period: 'Jan 2022 — Feb 2023',
    role: 'Frontend developer',
    project: 'CMS for a metaverse platform',
    points: [
      'Prototyped the web app in Figma.',
      'Built it with React and TypeScript.',
      'Unit tests with Jest, end-to-end tests with Playwright.',
      'Documented the source with JSDoc.',
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'AWS Cognito', 'AWS S3', 'Playwright'],
    team: 7,
  },
  {
    period: 'Mar 2021 — Dec 2021',
    role: 'UI designer & tester',
    project: 'Point-of-sale system (Android)',
    points: [
      'Designed the Android screens in Adobe XD.',
      'Built the layouts in Android Studio.',
      'Wrote detailed design documents with the client and developers.',
      'Tested and refined the design from client feedback.',
    ],
    tech: ['Adobe XD', 'Android Studio', 'Kotlin', 'XML'],
    team: 21,
  },
  {
    period: 'Aug 2020 — Feb 2021',
    role: 'Mockup designer',
    project: 'Goods & components distribution system',
    points: [
      'Designed the website prototype in Adobe XD.',
      'Turned it into animated HTML/CSS/JS mockups.',
      'Helped integrate the mockups into Magento.',
    ],
    tech: ['HTML5', 'SASS', 'JavaScript', 'jQuery', 'Bootstrap'],
    team: 10,
  },
];

export const education = {
  school: 'Hanoi University of Science and Technology',
  degree: 'Electronics & Telecommunications',
  year: '2020',
  languages: 'Vietnamese (native) · English (working) · Japanese (basic)',
};

export type Photo = {
  src: string;
  srcLarge: string;
  alt: string;
  place: string;
  date: string;
  aspect: number; // width / height
};

export const photos: Photo[] = [
  {
    src: './images/hakone-960.webp',
    srcLarge: './images/hakone-1800.webp',
    alt: 'A red sightseeing ship crossing Lake Ashi, with Mount Fuji behind and the torii of Hakone Shrine on the shore',
    place: 'Lake Ashi, Hakone',
    date: 'Oct 2026',
    aspect: 16 / 9,
  },
  {
    src: './images/edo-tokyo-800.webp',
    srcLarge: './images/edo-tokyo-1400.webp',
    alt: 'Looking through wooden door frames and tatami rooms to a painting of a girl in a red kimono',
    place: 'Edo-Tokyo Open Air Architectural Museum',
    date: 'Sep 2026',
    aspect: 2 / 3,
  },
  {
    src: './images/tateyama-friend-960.webp',
    srcLarge: './images/tateyama-friend-1800.webp',
    alt: 'A small toy figure holding a torch, resting on a rock among autumn grass on Tateyama',
    place: 'Tateyama, Toyama',
    date: 'Oct 2026',
    aspect: 3 / 2,
  },
];

export const running = {
  lead: 'My work is mostly sitting and thinking, so my free time goes to moving.',
  body: 'Outdoor runs are where I clear my head: an early loop before work, a longer one at the weekend. The same habit carries me up mountains.',
};

export const summits = [
  { name: 'Tateyama', detail: 'Northern Japan Alps · 3,003 m', date: 'Oct 2026' },
  { name: 'Mt. Omuro', detail: 'Izu Peninsula · 580 m', date: 'Aug 2026' },
];
