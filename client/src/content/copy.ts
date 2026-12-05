// All page copy, in English and Vietnamese. Components read it through useLang().
// Shared, untranslated facts (links, photos, tech names) live in `facts`.

export const facts = {
  github: 'https://github.com/dev-nguyenhoanganh',
  // TODO: add the address recruiters should use. Contact buttons only appear when this is set.
  email: 'work.nguyenhoanganh@gmail.com',
  // TODO: optional, e.g. 'https://www.linkedin.com/in/your-handle'
  linkedin: '',
  nameNative: 'グエン・ホアン・アン',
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
    'Embedded C',
    'Altium Designer',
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

export type Photo = {
  src: string;
  srcLarge: string;
  alt: string;
  place: string;
  date: string;
  aspect: number;
};

const en = {
  nav: {
    story: ['My story', 'Story'],
    work: ['Work & career', 'Work'],
    photography: ['Photography', 'Photos'],
    mountains: ['Mountains', 'Peaks'],
    writing: ['Writing', 'Writing'],
  },
  explore: {
    eyebrow: 'Explore',
    title: 'Five small rooms',
    tiles: {
      story: 'From circuits to code, and how I grew up.',
      work: 'Six years of React, tests and small teams. Open to new roles.',
      photography: 'Landscapes, Tokyo and quiet moments from Japan, on a Fujifilm X-M5.',
      mountains: 'Notes from the trail: Fuji, Tateyama, Yên Tử, Tà Chì Nhù, Bạch Mộc, Lùng Cúng.',
      writing: 'Silence Times: old posts and 100 days of things I learned.',
    },
    open: 'Open',
  },
  gallery: {
    count: 'photos',
    prev: 'Previous photo',
    next: 'Next photo',
    close: 'Close',
    hint: 'Use ← → to browse, Esc to close',
  },
  hero: {
    name: 'Nguyen Hoang Anh',
    role: 'Frontend engineer · Hanoi',
    tagline: 'A quiet engineer building meaningful things: fast, tested React apps by day, photographs and mountain notes the rest of the time.',
    primary: 'Work with me',
    secondary: 'Read my story',
    photoAlt: 'Me sitting on the rocky summit of Tateyama at dusk, looking out over the valleys toward the sea',
    avatarAlt: 'Portrait of Nguyen Hoang Anh',
  },
  story: {
    eyebrow: 'My story',
    title: 'From circuits to code',
    lede: "I don't think I'm a particularly special person. But every person has their own path, and this site is where I record mine.",
    chapters: [
      {
        label: 'Growing up',
        title: 'Growing up in quiet observation',
        body: [
          'I was born and raised on the outskirts of Hanoi.',
          "From early on I got used to watching life quietly. I don't talk much, but I think a lot about people, relationships and what it means to live. Those thoughts later became my small blog.",
        ],
      },
      {
        label: 'University',
        title: 'The years that made me grow up',
        body: [
          'I studied Electronics and Telecommunications at Hanoi University of Science and Technology.',
          'Besides the technical knowledge, those years taught me that people change, that close friends can drift away, and that life rarely goes as planned. That is how I grew up.',
        ],
      },
      {
        label: 'Hardware',
        title: 'Starting from hardware and embedded systems',
        body: [
          'My first engineering work was electronic hardware: circuit design in Altium Designer and C for embedded systems.',
          'It taught me how to turn a diagram into something that actually works. Seeing a board come alive for the first time still feels special.',
        ],
      },
      {
        label: 'Turning point',
        title: 'Moving from circuits into software',
        body: [
          'Software logic turned out to have a lot in common with circuits: everything is a system, everything needs structure and precision.',
          'The only difference is that instead of current running through a board, logic runs through code.',
        ],
      },
      {
        label: 'Now',
        title: 'Frontend, where design meets people',
        body: [
          'Today I build modern web applications as a frontend developer.',
          'What I like most is turning design ideas into experiences people can actually see and use.',
        ],
      },
    ],
  },
  work: {
    status: 'Open to frontend and team-lead roles',
    title: 'Contact for work',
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
    stackLabel: 'Tools I use',
    ctaTitle: 'Have a project or a role in mind?',
    ctaBody: 'Tell me about the product and the team. I reply in English, Vietnamese, or simple Japanese.',
    email: 'Email me',
  },
  career: {
    eyebrow: 'Luvina Software · 2020 — now',
    title: 'Career',
    lede: 'From mockups to leading frontend teams: each step added one more part of shipping a product.',
    teamOf: 'team of',
    tech: 'Technologies',
    items: [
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
    ] as CareerItem[],
    sideEyebrow: 'Side project',
    side: {
      title: 'Karaoke Web App',
      body: 'A small project for exploring browser audio in practice.',
      bullets: ['Play music from YouTube', 'Record your singing voice', 'Adjust echo and sound effects', 'Built on the Web Audio API'],
    },
    educationLabel: 'Education',
    school: 'Hanoi University of Science and Technology',
    degree: 'Electronics & Telecommunications · 2020',
    languagesLabel: 'Languages',
    languages: 'Vietnamese (native) · English (working) · Japanese (basic)',
  },
  photography: {
    eyebrow: 'Hobby 01 · Fujifilm X-M5',
    title: 'Photography',
    lede: 'I prefer going alone and catching unexpected moments: morning streets, a corner of a café, late light on rooftops. I like tones that feel vintage, soft and slightly muted.',
    open: 'Open photo',
    close: 'Esc to close',
    photos: [
      {
        src: 'images/hakone-960.webp',
        srcLarge: 'images/hakone-1800.webp',
        alt: 'A red sightseeing ship crossing Lake Ashi, with Mount Fuji behind and the torii of Hakone Shrine on the shore',
        place: 'Lake Ashi, Hakone',
        date: 'Oct 2026',
        aspect: 16 / 9,
      },
      {
        src: 'images/edo-tokyo-800.webp',
        srcLarge: 'images/edo-tokyo-1400.webp',
        alt: 'Looking through wooden door frames and tatami rooms to a painting of a girl in a red kimono',
        place: 'Edo-Tokyo Open Air Architectural Museum',
        date: 'Sep 2026',
        aspect: 2 / 3,
      },
      {
        src: 'images/tateyama-friend-960.webp',
        srcLarge: 'images/tateyama-friend-1800.webp',
        alt: 'A small toy figure holding a torch, resting on a rock among autumn grass on Tateyama',
        place: 'Tateyama, Toyama',
        date: 'Oct 2026',
        aspect: 3 / 2,
      },
    ] as Photo[],
  },
  outdoors: {
    eyebrow: 'Hobby 02 & 03',
    title: 'Mountains & running',
    runTitle: 'Running',
    runLead: 'My work is mostly sitting and thinking, so my free time goes to moving.',
    runBody: 'Outdoor runs are where I clear my head, and the same habit carries me up mountains.',
    climbTitle: 'Notes from the mountains',
    climbBody:
      "I don't climb for the height. I climb to step out of the city, and for the people you meet on the trail, who greet and encourage each other just because they walk the same path.",
    climbPhotoAlt: 'Me smiling on a ridge of Tateyama at dawn, wearing a checked scarf, with mountain ranges behind',
    read: 'Read the note',
    viOnly: 'Written in Vietnamese',
    japan: 'Japan',
    vietnam: 'Vietnam',
  },
  writing: {
    eyebrow: 'Hobby 04 · Silence Times',
    title: 'Writing',
    lede: "I don't write to teach anyone. I write to slow my thoughts down: old memories, notes on life, and 100 days of things I learned.",
    all: 'Browse all posts',
    read: 'Read',
    categories: { all: 'All', reflections: 'Reflections', til: '100daysTIL', mountains: 'Mountains' } as Record<string, string>,
    archiveTitle: 'The Silence Times archive',
    archiveLede: 'Memories, observations and notes that followed me through different stages of life.',
    search: 'Search by title or excerpt…',
    empty: 'No posts match this filter.',
    back: 'Back to home',
    backArchive: 'All posts',
    notFound: 'This post could not be found.',
    loading: 'Loading…',
    next: 'Next',
    prev: 'Previous',
  },
  footer: {
    thoughtEyebrow: 'What gives a life value',
    thought:
      'I used to think a person’s value was how much joy they brought to others. Now I think we also need to build things that carry meaning, to leave a small trace of ourselves: a product, a piece of writing, or one good thing done for someone else.',
    big: "Let's build something, or climb something.",
    cta: 'Get in touch',
    note: 'This site is not a perfect portfolio, just a small corner where I keep what I have done, what I am learning and what I think about life. Thank you for stopping by.',
    meta: 'Photos and words are my own',
  },
};

export type Copy = typeof en;

const vi: Copy = {
  nav: {
    story: ['Câu chuyện', 'Chuyện'],
    work: ['Công việc', 'Việc'],
    photography: ['Nhiếp ảnh', 'Ảnh'],
    mountains: ['Leo núi', 'Núi'],
    writing: ['Bài viết', 'Viết'],
  },
  explore: {
    eyebrow: 'Khám phá',
    title: 'Năm căn phòng nhỏ',
    tiles: {
      story: 'Từ mạch điện đến dòng code, và tôi đã lớn lên thế nào.',
      work: 'Sáu năm với React, kiểm thử và những nhóm nhỏ. Sẵn sàng cho vị trí mới.',
      photography: 'Phong cảnh, Tokyo và những khoảnh khắc lặng ở Nhật Bản, chụp bằng Fujifilm X-M5.',
      mountains: 'Ghi chép trên đường mòn: Phú Sĩ, Tateyama, Yên Tử, Tà Chì Nhù, Bạch Mộc, Lùng Cúng.',
      writing: 'Silence Times: những bài viết cũ và 100 ngày ghi lại điều mình học.',
    },
    open: 'Mở',
  },
  gallery: {
    count: 'ảnh',
    prev: 'Ảnh trước',
    next: 'Ảnh sau',
    close: 'Đóng',
    hint: 'Dùng ← → để xem tiếp, Esc để đóng',
  },
  hero: {
    name: 'Nguyễn Hoàng Anh',
    role: 'Frontend engineer · Hà Nội',
    tagline: 'Một kỹ sư lặng lẽ xây những thứ có ý nghĩa: ứng dụng React nhanh và được kiểm thử kỹ, còn lại là ảnh chụp và những ghi chép trên núi.',
    primary: 'Hợp tác với tôi',
    secondary: 'Đọc câu chuyện',
    photoAlt: 'Tôi ngồi trên đỉnh núi đá Tateyama lúc hoàng hôn, nhìn xuống thung lũng và biển phía xa',
    avatarAlt: 'Ảnh chân dung Nguyễn Hoàng Anh',
  },
  story: {
    eyebrow: 'Câu chuyện',
    title: 'Từ mạch điện đến dòng code',
    lede: 'Tôi không nghĩ mình là người đặc biệt. Nhưng mỗi người đều có một hành trình riêng, và trang web này là nơi tôi ghi lại hành trình của mình.',
    chapters: [
      {
        label: 'Tuổi thơ',
        title: 'Lớn lên trong sự quan sát lặng lẽ',
        body: [
          'Tôi sinh ra và lớn lên ở vùng ngoại ô Hà Nội.',
          'Từ sớm tôi đã quen quan sát cuộc sống một cách lặng lẽ. Tôi không nói nhiều, nhưng nghĩ rất nhiều về con người, các mối quan hệ và ý nghĩa của việc sống. Những suy nghĩ đó sau này thành những dòng chữ trong blog nhỏ của tôi.',
        ],
      },
      {
        label: 'Đại học',
        title: 'Những năm đại học và cảm giác trưởng thành',
        body: [
          'Tôi học Điện tử – Viễn thông tại Đại học Bách Khoa Hà Nội.',
          'Ngoài kiến thức kỹ thuật, những năm ấy dạy tôi rằng con người thay đổi theo từng giai đoạn, người từng rất gần cũng có thể rời xa, và không phải điều gì cũng diễn ra như mong muốn. Chính những điều đó khiến tôi trưởng thành hơn.',
        ],
      },
      {
        label: 'Phần cứng',
        title: 'Bắt đầu từ phần cứng và hệ thống nhúng',
        body: [
          'Công việc kỹ thuật đầu tiên của tôi là thiết kế phần cứng điện tử: thiết kế mạch bằng Altium Designer và lập trình C cho hệ thống nhúng.',
          'Tôi học được cách biến sơ đồ và ý tưởng thành một sản phẩm thực sự hoạt động. Nhìn một mạch điện chạy lần đầu tiên luôn mang lại cảm giác rất đặc biệt.',
        ],
      },
      {
        label: 'Bước ngoặt',
        title: 'Từ mạch điện sang phần mềm',
        body: [
          'Tôi nhận ra logic phần mềm có nhiều điểm giống thiết kế mạch: mọi thứ đều là hệ thống, đều cần cấu trúc và sự chính xác.',
          'Chỉ khác là thay vì dòng điện chạy qua mạch, ở đây là logic chạy qua code.',
        ],
      },
      {
        label: 'Hiện tại',
        title: 'Frontend, nơi thiết kế gặp con người',
        body: [
          'Hiện tại tôi làm Frontend Developer, xây dựng các ứng dụng web hiện đại.',
          'Điều tôi thích nhất là biến ý tưởng thiết kế thành trải nghiệm mà người dùng có thể nhìn thấy và tương tác.',
        ],
      },
    ],
  },
  work: {
    status: 'Sẵn sàng cho vị trí frontend và trưởng nhóm',
    title: 'Liên hệ công việc',
    intro:
      'Sáu năm tại Luvina Software làm sản phẩm cho khách hàng Nhật: từ mockup Adobe XD đến SPA React có unit test và E2E test, triển khai trên AWS, Azure và Firebase.',
    offers: [
      {
        title: 'Ứng dụng React & TypeScript',
        body: 'SPA và CMS quản trị với Material UI hoặc Tailwind, GraphQL hoặc REST, viết để người sau đọc là hiểu.',
      },
      {
        title: 'Từ thiết kế đến sản phẩm',
        body: 'Prototype Figma, Adobe XD, mockup HTML/CSS có animation, kèm tài liệu thiết kế chi tiết cho giao diện và API.',
      },
      {
        title: 'Chất lượng nhìn thấy được',
        body: 'Jest và React Testing Library cho unit test, Playwright cho E2E, JSDoc để code tự giải thích.',
      },
      {
        title: 'Dẫn dắt nhóm nhỏ',
        body: 'Lead nhóm frontend bốn người, làm việc trực tiếp với khách hàng về yêu cầu, đào tạo thành viên mới.',
      },
    ],
    stackLabel: 'Công cụ tôi dùng',
    ctaTitle: 'Bạn có dự án hay vị trí phù hợp?',
    ctaBody: 'Hãy kể cho tôi về sản phẩm và đội ngũ. Tôi trả lời bằng tiếng Việt, tiếng Anh hoặc tiếng Nhật cơ bản.',
    email: 'Gửi email',
  },
  career: {
    eyebrow: 'Luvina Software · 2020 — nay',
    title: 'Sự nghiệp',
    lede: 'Từ mockup đến dẫn dắt nhóm frontend: mỗi chặng thêm một phần trong việc làm ra sản phẩm.',
    teamOf: 'nhóm',
    tech: 'Công nghệ',
    items: [
      {
        period: '10/2023 — nay',
        role: 'Frontend lead',
        project: 'Nền tảng quản lý chăm sóc sức khỏe',
        points: [
          'Tham gia tạo tài liệu thiết kế chi tiết cho giao diện và API.',
          'Phối hợp với team thiết kế xây prototype bằng HTML, CSS, JavaScript.',
          'Lead nhóm 4 thành viên phát triển SPA bằng React và TypeScript.',
          'Viết unit test bằng Jest; training cho member mới.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Jest', 'Azure Static Web Apps', 'Firebase', 'Google Analytics'],
        team: 15,
      },
      {
        period: '03/2023 — 09/2023',
        role: 'Frontend team leader',
        project: 'Hệ thống quản lý nội dung bất động sản',
        points: [
          'Làm việc với khách hàng để hiểu rõ yêu cầu.',
          'Lead team 4 member phát triển ứng dụng React.',
          'Phát triển tính năng và sửa lỗi cùng team.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Tailwind', 'AWS CodeCommit'],
        team: 7,
      },
      {
        period: '01/2022 — 02/2023',
        role: 'Frontend developer',
        project: 'CMS cho nền tảng Metaverse',
        points: [
          'Thiết kế prototype cho ứng dụng web bằng Figma.',
          'Xây dựng ứng dụng bằng React TypeScript.',
          'Unit test bằng Jest, E2E test bằng Playwright.',
          'Viết tài liệu mô tả source code bằng JSDoc.',
        ],
        tech: ['React', 'TypeScript', 'GraphQL', 'AWS Cognito', 'AWS S3', 'Playwright'],
        team: 7,
      },
      {
        period: '03/2021 — 12/2021',
        role: 'UI designer & tester',
        project: 'Hệ thống bán hàng POS (Android)',
        points: [
          'Thiết kế mockup cho thiết bị Android bằng Adobe XD.',
          'Xây dựng giao diện bằng Android Studio.',
          'Cùng khách hàng và developer tạo tài liệu thiết kế chi tiết.',
          'Kiểm thử và cải tiến thiết kế dựa trên phản hồi khách hàng.',
        ],
        tech: ['Adobe XD', 'Android Studio', 'Kotlin', 'XML'],
        team: 21,
      },
      {
        period: '08/2020 — 02/2021',
        role: 'Mockup designer',
        project: 'Hệ thống phân phối hàng hóa và linh kiện',
        points: [
          'Thiết kế và hoàn thiện prototype website bằng Adobe XD.',
          'Chuyển prototype thành giao diện HTML, CSS, JavaScript có animation.',
          'Hỗ trợ team tích hợp mockup vào Magento.',
        ],
        tech: ['HTML5', 'SASS', 'JavaScript', 'jQuery', 'Bootstrap'],
        team: 10,
      },
    ],
    sideEyebrow: 'Dự án cá nhân',
    side: {
      title: 'Karaoke Web App',
      body: 'Một dự án nhỏ để tìm hiểu xử lý âm thanh trên trình duyệt.',
      bullets: ['Phát nhạc từ YouTube', 'Thu âm giọng hát', 'Chỉnh echo và hiệu ứng âm thanh', 'Dựa trên Web Audio API'],
    },
    educationLabel: 'Học vấn',
    school: 'Đại học Bách Khoa Hà Nội',
    degree: 'Điện tử – Viễn thông · 2020',
    languagesLabel: 'Ngôn ngữ',
    languages: 'Tiếng Việt (bản ngữ) · Tiếng Anh (làm việc) · Tiếng Nhật (cơ bản)',
  },
  photography: {
    eyebrow: 'Sở thích 01 · Fujifilm X-M5',
    title: 'Nhiếp ảnh',
    lede: 'Tôi thích đi một mình và ghi lại những khoảnh khắc bất chợt: con phố buổi sáng, một góc quán cà phê, nắng chiều trên mái nhà. Tôi thích những tone màu vintage, nhẹ, hơi trầm.',
    open: 'Mở ảnh',
    close: 'Esc để đóng',
    photos: [
      { ...en.photography.photos[0], alt: 'Tàu du lịch màu đỏ trên hồ Ashi, phía sau là núi Phú Sĩ và cổng torii của đền Hakone', place: 'Hồ Ashi, Hakone', date: '10/2026' },
      { ...en.photography.photos[1], alt: 'Nhìn qua các khung cửa gỗ và phòng chiếu tatami tới bức tranh cô gái mặc kimono đỏ', place: 'Bảo tàng kiến trúc ngoài trời Edo-Tokyo', date: '09/2026' },
      { ...en.photography.photos[2], alt: 'Một chú thú bông nhỏ cầm ngọn đuốc, ngồi trên tảng đá giữa cỏ thu ở Tateyama', place: 'Tateyama, Toyama', date: '10/2026' },
    ],
  },
  outdoors: {
    eyebrow: 'Sở thích 02 & 03',
    title: 'Leo núi & chạy bộ',
    runTitle: 'Chạy bộ',
    runLead: 'Công việc của tôi chủ yếu là ngồi và suy nghĩ, nên thời gian rảnh tôi dành cho vận động.',
    runBody: 'Chạy bộ ngoài trời giúp tôi làm đầu óc nhẹ đi, và cũng chính thói quen ấy đưa tôi lên núi.',
    climbTitle: 'Ghi chép trên núi',
    climbBody:
      'Tôi không leo núi vì độ cao. Tôi leo để bước ra khỏi guồng quay phố thị, và vì những người gặp trên đường, chào nhau, động viên nhau chỉ bởi vì cùng đi chung một con đường.',
    climbPhotoAlt: 'Tôi cười trên sườn núi Tateyama lúc bình minh, quàng khăn kẻ ô, phía sau là các dãy núi',
    read: 'Đọc ghi chép',
    viOnly: 'Viết bằng tiếng Việt',
    japan: 'Nhật Bản',
    vietnam: 'Việt Nam',
  },
  writing: {
    eyebrow: 'Sở thích 04 · Silence Times',
    title: 'Bài viết',
    lede: 'Tôi không viết để dạy ai điều gì. Tôi viết để làm chậm dòng suy nghĩ: những ký ức cũ, những điều về cuộc sống, và 100 ngày ghi lại điều mình học được.',
    all: 'Xem toàn bộ bài viết',
    read: 'Đọc',
    categories: { all: 'Tất cả', reflections: 'Tâm tình', til: '100daysTIL', mountains: 'Leo núi' },
    archiveTitle: 'Lưu trữ Silence Times',
    archiveLede: 'Nơi gom lại ký ức, quan sát và những ghi chép theo tôi qua từng giai đoạn của cuộc sống.',
    search: 'Tìm theo tiêu đề hoặc đoạn trích…',
    empty: 'Không có bài viết nào khớp bộ lọc.',
    back: 'Về trang chủ',
    backArchive: 'Tất cả bài viết',
    notFound: 'Không tìm thấy bài viết này.',
    loading: 'Đang tải…',
    next: 'Bài sau',
    prev: 'Bài trước',
  },
  footer: {
    thoughtEyebrow: 'Điều gì làm nên giá trị một đời người',
    thought:
      'Đã có lúc tôi nghĩ giá trị của một người nằm ở việc mang lại bao nhiêu niềm vui cho người khác. Giờ tôi nghĩ ta còn cần làm ra những thứ có ý nghĩa, để lại một dấu vết nhỏ của mình trên đời: một sản phẩm, một bài viết, hay một điều tốt đã làm cho ai đó.',
    big: 'Cùng làm ra điều gì đó, hoặc cùng leo một ngọn núi.',
    cta: 'Liên hệ',
    note: 'Trang web này không phải một portfolio hoàn hảo, chỉ là một góc nhỏ nơi tôi giữ lại những gì đã làm, đang học và nghĩ về cuộc sống. Cảm ơn bạn đã ghé qua.',
    meta: 'Ảnh và chữ là của tôi',
  },
};

export const copy = { en, vi };
export type Lang = keyof typeof copy;
