// All page copy, in English and Vietnamese. Components read it through useLang().
// Shared, untranslated facts (links, tech names) live in `facts`.
// Voice: warm and personal. Vietnamese uses "mình" for me and "bạn" for the reader.

import type { Hobby } from '@/components/HobbySlider';

export const facts = {
  github: 'https://github.com/dev-nguyenhoanganh',
  email: 'work.nguyenhoanganh@gmail.com',
  // optional, e.g. 'https://www.linkedin.com/in/your-handle'
  linkedin: '',
  facebook: 'https://www.facebook.com/ldcapt',
  messenger: 'https://m.me/ldcapt',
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

const en = {
  nav: {
    story: ['My story', 'Story'],
    work: ['Work & career', 'Work'],
    photography: ['Photography', 'Photos'],
    mountains: ['Mountains', 'Peaks'],
    writing: ['Writing', 'Writing'],
  },
  season: {
    title: 'Seasons',
    auto: 'Auto',
    spring: 'Spring',
    summer: 'Summer',
    autumn: 'Autumn',
    winter: 'Winter',
    off: 'Off',
  },
  settings: {
    title: 'Settings',
    language: 'Language',
    theme: 'Appearance',
    light: 'Light',
    dark: 'Dark',
  },
  search: {
    title: 'Search',
    placeholder: 'Trips, photos, posts…',
    close: 'Close search',
    results: 'results',
    empty: 'Nothing found. Try another word?',
    loading: 'Loading…',
    failed: 'Search couldn’t load. Close it and try again.',
    kinds: { pages: 'Pages', trips: 'Trips', photos: 'Photos', story: 'My story', writing: 'Writing' },
  },
  hero: {
    greeting: 'Hi, I’m Hoàng Anh',
    name: 'Nguyen Hoang Anh',
    role: 'Hanoi, Vietnam',
    tagline: 'I like taking my camera for a walk around the park, going for a run when my mood dips, and sitting down to talk with people I don’t know at all.',
    photoAlt: 'Me sitting on the rocky summit of Tateyama at dusk, looking out over the valleys toward the sea',
    avatarAlt: 'Portrait of Nguyen Hoang Anh',
    quote:
      '“There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.”',
    quoteBy: 'Albert Einstein',
  },
  about: {
    label: 'Foreword',
    parts: [
      [
        'Each of my days begins early in the morning and closes when the city lights are already on. Outside of work as a frontend developer, I wanted to build this website to keep a little of my memories, a little of what I miss, a few colours I’ve gathered along my wandering days.',
        'I love listening to music, reading books, taking my camera for a walk around the park, going places and sitting down to talk with people I don’t know at all ... I always want to be close to nature, and I love running, cycling and outdoor activities. Sometimes just a short trip, a road I’ve never set foot on or a street corner I happen upon is enough to make me feel life holds many more interesting things. My joy sometimes comes from very small things too: a green leaf, a cold breeze, a cluster of golden trumpet flowers, the innocent smile of some little kids I happen to meet on the road ...',
      ],
      [
        'I believe joy doesn’t have to come from big things. Sometimes it’s simply an afternoon of lacing up my shoes for a run, a moment of strolling around the park with my camera, a photo I’m happy with or a good page in a book. Joy can even come from the most everyday things: the smile of the man selling things at the end of the lane, the familiar greeting from the lady at the noodle stall whenever I get off work late, or a chance conversation on the road. Those seemingly trivial things, gathered day by day, make life warmer and more lovable.',
        'When all is said and done, I only come into this world once, so whatever happens, I have to try to live a really good life.',
      ],
    ],
  },
  explore: {
    hobbies: {
      title: 'Little patches of sky outside of work',
      lead: [
        'Some days I just want to step away from the screen, head outside and spend time on the things I love.',
        'A bit of movement, a long trip, a camera by my side, or simply an afternoon walk with nowhere in particular to go. Those simple things help me find my balance again and enjoy life in my own way.',
      ],
      more: 'See more',
      prev: 'Previous hobby',
      next: 'Next hobby',
      items: [
        {
          id: 'running',
          title: 'Running',
          alt: 'Running a relay on a track in a blue bib, baton in hand',
          body: [
            'Whenever my mood takes a dip, I go for a run.',
            'Just lacing up my shoes and stepping onto the road is enough to make my mind a little lighter. People do say running is a kind of meditation in motion.',
          ],
          link: '',
        },
        {
          id: 'mountains',
          title: 'Mountain climbing',
          alt: 'Sitting with my back to the camera in a forest, next to a backpack and trekking poles',
          body: [
            'I stumbled into this one after a coworker talked me into a climb.',
            'It took a trip or two before I started to love it, to miss it, and to notice how lovely the people out there are.',
            'The views are beautiful, sure, but I’ve grown even fonder of the people I meet along the way.',
          ],
          link: '/mountains',
        },
        {
          id: 'photography',
          title: 'Photography',
          alt: 'A blurred hand reaching up in front of out-of-focus night lights',
          body: [
            'Photography found me on a work trip to Japan, a country I’ve come to adore.',
            'Without that trip I probably would never have thought of buying a camera. Then after a shoot or two I was hooked, and the world around me suddenly looked so vivid.',
          ],
          link: '/photography',
        },
        {
          id: 'walking',
          title: 'Slow walks',
          alt: 'People strolling between tall concrete walls, with the words “It’s time to explore”',
          body: [
            'On weekends I love taking my camera for a slow loop or two around the park.',
            'Often I go alone, then run into a few people fiddling with their own angles. I get curious and want to walk over and chat… Maybe, besides the nice frames, I love those chance encounters too.',
          ],
          link: '',
        },
        {
          id: 'music',
          title: 'Music',
          alt: 'Two red spider lilies in the sun',
          body: [
            'Music has helped me live a little slower, without being swept up in the whirl of time and the clutter of life.',
            'I only need to stop for a song and, just like that, my heart is at peace again. Strange, when you think about it ...',
          ],
          link: '/writing/100daystil-day-13-ve-gu-am-nhac-cua-minh',
        },
        {
          id: 'writing',
          title: 'Writing',
          alt: 'Writing by hand at a classroom desk, head bent over the page',
          body: [
            'Some things seem perfectly ordinary now, but who knows, looking back many years later, they may turn out to be memories worth keeping.',
            'I don’t write here to tell some grand story. I simply want to hold on to a little of what I felt at each moment.',
          ],
          link: '/writing',
        },
      ] as Hobby[],
    },
    // one line per page, used in the meta description (seo.ts)
    tiles: {
      story: 'A kid who skipped naps for the fields, and a quiet person learning to strike up a chat.',
      work: 'What I’ve built over six years, and how we might build something together.',
      mountains: 'Notes from the trail: Fuji, Tateyama, Yên Tử, Tà Chì Nhù, Bạch Mộc, Lùng Cúng, Hàm Lợn.',
      writing: 'Silence Times, the little blog where I used to think out loud.',
    },
  },
  gallery: {
    count: 'photos',
    prev: 'Previous photo',
    next: 'Next photo',
    close: 'Close',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen',
    hint: 'Use ← → to browse, scroll or double-click to zoom, Esc to close',
  },
  story: {
    eyebrow: 'My story',
    title: 'The years gone by',
    lede: 'I’m not a particularly special person. But I believe everyone walks their own road, and this is a little corner where I write mine down.',
    indexLabel: 'Chapters',
    jumpLabel: 'Chapter',
    // a paragraph starting with "> " quotes Hoàng Anh's own old notes: the Vietnamese stays word for word; `short` is the label in the phone's top bar
    chapters: [
      {
        label: 'The early years',
        short: 'Early years',
        title: 'Skipping naps for the fields',
        body: [
          'When I was little I went to a village school called Phú Kim. Years later, this is how I wrote about those days:',
          '> On scorching middays we’d skip our naps and head out to the fields together :v A bunch of naughty, rowdy kids :v Playing all sorts of silly games =)) Like burning haystacks and setting off firecrackers :v Fighting until our shirts and trousers were torn . . .',
          'Then I moved to Mễ Trì Primary School. On my very first day, a boy from the class next door bought me a cup of lemon ice cream and a nem chua, a little fermented pork roll. I’ve remembered it ever since. I’m only sorry we had to part before I could do anything for him.',
          'Whenever I go back to the village, I still long for that feeling of friends sitting together under the bamboo, catching up.',
        ],
      },
      {
        label: 'Growing up',
        short: 'Growing up',
        title: 'The kid who took up push-ups',
        body: [
          'Partway through secondary school I changed schools yet again. This was me back then:',
          '> I was a kid with a faint little voice, a rickety body, and not much to show at school . . . Stepping into a new environment, I thought this side of me had to change. And so I started doing push-ups, sit-ups, pull-ups . . . It didn’t bring me all that much :v But it did give me a bit more energy to keep tumbling along with life.',
          'In high school, it took me until the final year to start getting to know my classmates. Luckily, in the last few days I still managed to collect a few lines from them in my farewell notebook. Now and then I take it out to read, laugh quietly and shake my head.',
          'Then came Bách Khoa, my university in Hanoi. I wandered through every corner of the campus and found one or two friends who stood shoulder to shoulder with me. It was also where I began to understand something:',
          '> My life is tied to its seasons, and in each season there are things that fit me. Those things may stop fitting someday, maybe soon, but at least they fit me in that season.',
        ],
        link: { to: '/writing/bach-khoa', label: 'Read all I wrote about Bách Khoa' },
      },
      {
        label: 'Turns in the road',
        short: 'Turns',
        title: 'A book I treasured',
        body: [
          'At Bách Khoa I studied Electronics and Telecommunications, then went to work in hardware: drawing circuits in Altium Designer and writing C for tiny embedded chips.',
          'As a student I came across a Vietnamese book on embedded programming, “Lập trình nhúng: Chuyện chưa kể” (The untold stories), in a Facebook group. I treasured it, and shared it with every close friend I had. In April 2020, when I got to the part on coding style, I wrote on my blog:',
          '> I’m not someone who works deeply in programming, but I have looked into a few of the basics, like Coding Style.',
          'And yet that same year I turned to software. Now I’m a frontend developer, and one thing I learned from that book is still with me: write code that other people can understand.',
        ],
        link: { to: '/work', label: 'More about my work' },
      },
      {
        label: 'Out into the world',
        short: 'Out there',
        title: 'A quiet person strikes up a chat',
        body: [
          'I came to hiking because a colleague talked me into it. After climbing Lùng Cúng, I wrote:',
          '> I’ve always been a young man of few words, shy around people, not keen on sharing much about my own life. And yet when I’m climbing, I want to strike up a conversation with everyone I meet, to forget the knee that still hurts, to forget the weariness closing in on my mind.',
          'On the way up Tà Chì Nhù, I happened to meet someone I had chatted with on the climb to Bạch Mộc. It lasted only a few moments, but my chest was bursting with happiness.',
          'Then a work trip took me to Japan. Without it, I would probably never have thought of buying a camera.',
        ],
        link: { to: '/mountains', label: 'Read my mountain notes' },
      },
      {
        label: 'Me, now',
        short: 'Me, now',
        title: 'No need to hurry',
        body: [
          'It was also in Japan that I went to Kamikochi with friends I had happened to meet through work. Along the way I saw many elderly men and women who, though unsteady on their feet, still came with their walking sticks to enjoy the green mountains and blue water.',
          '> Watching them stroll slowly through the mountains and forest, I realised that life doesn’t need to be in such a hurry after all.',
          'I’ve always been a person of few words. But when I take my camera around the park at the weekend and see someone else fiddling with an angle of their own, I want to walk over and talk to them.',
        ],
        link: { to: '/writing/kamikochi-2026', label: 'Read about the Kamikochi trip' },
      },
    ],
  },
  work: {
    status: 'Open to frontend and team-lead roles',
    title: 'Let’s build something together',
    intro:
      'For six years at Luvina Software I’ve built products for Japanese clients, from the first Adobe XD sketch to React apps with proper tests, running on AWS, Azure and Firebase. Here’s what I can bring to your team.',
    offers: [
      {
        title: 'React & TypeScript apps',
        body: 'Single-page apps and admin dashboards that are fast to use and easy to read, so the next developer can pick them up without a headache.',
      },
      {
        title: 'From design to the real thing',
        body: 'I enjoy the in-between: turning Figma or XD screens into working prototypes, and writing the design notes that keep everyone on the same page.',
      },
      {
        title: 'Code you can trust',
        body: 'Unit tests with Jest and React Testing Library, end-to-end tests with Playwright, and comments that explain the “why”.',
      },
      {
        title: 'Looking after a small team',
        body: 'I’ve led teams of four, talked through requirements directly with clients, and helped new members find their feet.',
      },
    ],
    stackLabel: 'Tools I use',
    ctaTitle: 'Have a project or a role in mind?',
    ctaBody: 'Drop me a line and tell me a bit about the product and the people. I’m happy to chat in English, Vietnamese or simple Japanese.',
    email: 'Email me',
  },
  career: {
    eyebrow: 'Luvina Software · 2020 — now',
    title: 'The road so far',
    lede: 'I started by drawing mockups and slowly took on more: building, testing, then looking after a team. Each step taught me one more piece of how good products get made.',
    teamSize: 'team of {n}',
    tech: 'Technologies',
    items: [
      {
        period: 'Oct 2023 — now',
        role: 'Frontend lead',
        project: 'Healthcare management platform',
        points: [
          'Wrote the detailed design for the screens and the API.',
          'Built HTML/CSS/JS prototypes together with the design team.',
          'Led four developers building the React + TypeScript app.',
          'Kept quality up with Jest tests and helped new members settle in.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Jest', 'Azure Static Web Apps', 'Firebase', 'Google Analytics'],
        team: 15,
      },
      {
        period: 'Mar 2023 — Sep 2023',
        role: 'Frontend team leader',
        project: 'Real-estate content management system',
        points: [
          'Sat down with the client to understand what they really needed.',
          'Led a team of four building the React application.',
          'Wrote features and fixed bugs right alongside the team.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Tailwind', 'AWS CodeCommit'],
        team: 7,
      },
      {
        period: 'Jan 2022 — Feb 2023',
        role: 'Frontend developer',
        project: 'CMS for a metaverse platform',
        points: [
          'Sketched the app in Figma first.',
          'Built it with React and TypeScript.',
          'Covered it with Jest unit tests and Playwright end-to-end tests.',
          'Documented the code with JSDoc.',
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
          'Wrote the detailed design with the client and the developers.',
          'Tested and polished the design based on client feedback.',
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
          'Helped the team fit the mockups into Magento.',
        ],
        tech: ['HTML5', 'SASS', 'JavaScript', 'jQuery', 'Bootstrap'],
        team: 10,
      },
    ] as CareerItem[],
    educationLabel: 'Education',
    school: 'Hanoi University of Science and Technology',
    degree: 'Electronics & Telecommunications · 2020',
    languagesLabel: 'Languages',
    languages: 'Vietnamese (native) · English (working) · Japanese (basic)',
  },
  featured: {
    eyebrow: 'From the album',
    title: 'A few frames I keep coming back to',
    lede: 'Maples around Fuji, a sea of clouds below the summit, a road through the silver grass of Sengokuhara. Swipe through as long as you like, it comes back round, or tap the middle one to see it big.',
    cta: 'See all photos',
  },
  lately: {
    title: 'Lately',
    read: 'Read on',
    cta: 'Read my story',
  },
  photography: {
    eyebrow: 'Shot on a Fujifilm X-M5',
    title: 'Photography',
    lede: 'I like heading out alone, with no plan, and catching moments as they happen: a quiet street in the morning, the corner of a café, late sun on a rooftop. I lean toward soft, slightly faded colours that feel like an old memory.',
    open: 'Open photo',
    swipe: 'Swipe to see more',
  },
  album: {
    eyebrow: 'Japan & Vietnam, 2025–2026',
    title: 'Album',
    lede: 'Everything I kept from a year of weekend trips: lakes and ridges, old houses, small flowers, nights in a tent. Pick a trip, or just keep scrolling.',
    all: 'All',
    filter: 'Trips',
    loading: 'more on the way as you scroll',
    cta: 'Browse by trip',
  },
  outdoors: {
    eyebrow: 'On weekends',
    title: 'Mountains & running',
    runTitle: 'Running',
    runLead: 'My job is mostly sitting and thinking, so when I’m free I want to move.',
    runBody: 'An easy run outside clears my head better than anything else. It’s also what keeps my legs ready for the next mountain.',
    climbTitle: 'Notes from the mountains',
    climbBody:
      'I don’t climb for the height. I climb to step out of the city for a while, and for the people on the trail, strangers who still say hello and cheer each other on, simply because we’re walking the same path.',
    climbPhotoAlt: 'Me smiling on a ridge of Tateyama at dawn, wearing a checked scarf, with mountain ranges behind',
    read: 'Read the note',
    viOnly: 'Written in Vietnamese',
    japan: 'Japan',
    vietnam: 'Vietnam',
  },
  writing: {
    eyebrow: 'Silence Times',
    title: 'Writing',
    lede: 'I never wrote to teach anyone anything. I wrote to slow my thoughts down: old memories, small things about life, and a hundred days of noting what I learned.',
    all: 'Browse all posts',
    read: 'Read',
    categories: { all: 'All', reflections: 'Reflections', til: '100daysTIL', mountains: 'Mountains' } as Record<string, string>,
    archiveTitle: 'The Silence Times archive',
    archiveLede: 'Memories, little observations and notes that have followed me through different seasons of life.',
    search: 'Search by title or excerpt…',
    empty: 'No posts match this filter.',
    back: 'Back to home',
    backArchive: 'All posts',
    notFound: 'Hmm, I couldn’t find that post.',
    loading: 'Loading…',
    next: 'Next',
    prev: 'Previous',
  },
  notFound: {
    eyebrow: '404',
    title: 'This trail doesn’t lead anywhere yet',
    body: 'Maybe the link is old, or a letter slipped while typing. Head back home, or wander into another corner of mine.',
    home: 'Back to home',
    seo: 'Page not found',
  },
  footer: {
    big: 'If you’d like one more friend, don’t hesitate to send me a message',
    reply: 'Tap to reply on Messenger',
    quote: '“The darkest day, if you live till tomorrow, will have passed away.”',
    quoteBy: 'William Cowper',
    credit: 'Hoang Anh',
    made: 'Made with curiosity & care',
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
  season: {
    title: 'Hiệu ứng mùa',
    auto: 'Tự động',
    spring: 'Xuân',
    summer: 'Hè',
    autumn: 'Thu',
    winter: 'Đông',
    off: 'Tắt',
  },
  settings: {
    title: 'Cài đặt',
    language: 'Ngôn ngữ',
    theme: 'Giao diện',
    light: 'Sáng',
    dark: 'Tối',
  },
  search: {
    title: 'Tìm kiếm',
    placeholder: 'Chuyến đi, bức ảnh, bài viết…',
    close: 'Đóng tìm kiếm',
    results: 'kết quả',
    empty: 'Mình không tìm thấy gì. Bạn thử một từ khác nhé?',
    loading: 'Đang tải…',
    failed: 'Chưa tải được phần tìm kiếm. Bạn đóng lại rồi thử lần nữa nhé.',
    kinds: { pages: 'Trang', trips: 'Chuyến đi', photos: 'Ảnh', story: 'Câu chuyện', writing: 'Bài viết' },
  },
  hero: {
    greeting: 'Xin chào, mình là Hoàng Anh',
    name: 'Nguyễn Hoàng Anh',
    role: 'Hà Nội, Việt Nam',
    tagline: 'Mình thích cầm máy ảnh đi một vòng công viên, xỏ giày chạy bộ khi tâm trạng xuống dốc, và ngồi trò chuyện với những người mình không hề quen biết.',
    photoAlt: 'Mình ngồi trên đỉnh núi đá Tateyama lúc hoàng hôn, nhìn xuống thung lũng và biển phía xa',
    avatarAlt: 'Ảnh chân dung Nguyễn Hoàng Anh',
    quote:
      '“Bạn có thể lựa chọn sống cuộc đời của mình theo 2 cách. Một là nhìn mọi thứ như thể chẳng có phép màu nào tồn tại. Hai là nhìn mọi thứ như thể tất cả đều là phép màu”',
    quoteBy: 'Albert Einstein',
  },
  about: {
    label: 'Lời nói đầu',
    parts: [
      [
        'Mỗi ngày của mình bắt đầu từ sáng sớm và khép lại khi thành phố đã lên đèn. Bên ngoài công việc là một frontend developer, mình muốn dựng lên trang web này để lưu lại một chút kỉ niệm, chút nhớ thương, chút sắc màu mình gom nhặt được trong những ngày lang thang.',
        'Mình thích nghe nhạc, đọc sách, thích cầm máy ảnh đi một vòng công viên, thích đi đây đó và ngồi trò chuyện với những người mình không hề quen biết ... Mình luôn muốn được gần gũi với thiên nhiên, thích chạy bộ, đạp xe và những hoạt động ngoài trời. Đôi khi, chỉ là một chuyến đi ngắn, một con đường chưa từng đặt chân tới hay một góc phố tình cờ bắt gặp cũng đủ khiến mình thấy cuộc sống có thêm nhiều điều thú vị. Niềm vui của mình đôi khi cũng đến từ những điều rất nhỏ, một chiếc lá xanh, một làn gió lạnh, một chùm hoa hoàng yến, một nụ cười hồn nhiên của mấy bạn nhỏ mình vô tình gặp gỡ trên đường ...',
      ],
      [
        'Mình tin rằng niềm vui không nhất thiết phải đến từ những điều lớn lao. Đôi khi, nó chỉ đơn giản là một buổi chiều xỏ giày chạy bộ, một thoáng cầm máy ảnh tản bộ quanh công viên, một bức ảnh ưng ý hay một trang sách hay. Thậm chí, niềm vui còn có thể đến từ những điều rất đỗi đời thường: nụ cười của chú bán hàng đầu ngõ, lời chào hỏi thân quen của cô bán bún mỗi khi tan ca về muộn, hay một cuộc trò chuyện tình cờ trên đường. Những điều tưởng chừng vụn vặt ấy, góp nhặt qua từng ngày, lại khiến cuộc sống trở nên ấm áp và đáng yêu hơn.',
        'Suy cho cùng, mình cũng chỉ đến thế giới này một lần, dù thế nào cũng phải cố gắng sống một cuộc đời thật tốt.',
      ],
    ],
  },
  explore: {
    hobbies: {
      title: 'Những khoảng trời riêng bên ngoài công việc',
      lead: [
        'Có những ngày mình muốn rời khỏi màn hình máy tính, bước ra ngoài và dành thời gian cho những điều mình thích.',
        'Một chút vận động, một chuyến đi xa, chiếc máy ảnh mang theo bên mình hay đơn giản là một buổi chiều đi bộ không cần điểm đến. Những điều bình dị ấy giúp mình tìm lại sự cân bằng và tận hưởng cuộc sống theo cách riêng.',
      ],
      more: 'Xem thêm',
      prev: 'Sở thích trước',
      next: 'Sở thích tiếp theo',
      items: [
        {
          id: 'running',
          title: 'Chạy bộ',
          alt: 'Chạy tiếp sức trên sân vận động, mặc áo xanh, tay cầm gậy',
          body: [
            'Mỗi khi tâm trạng xuống dốc, mình lại tìm đến chạy bộ.',
            'Chỉ cần xỏ giày bước xuống đường, cũng đủ để tâm trí mình nhẹ nhàng thêm một chút. Người ta vẫn bảo, chạy bộ là hình thức thiền bằng vận động mà.',
          ],
          link: '',
        },
        {
          id: 'mountains',
          title: 'Leo núi',
          alt: 'Ngồi quay lưng giữa rừng, bên cạnh là balo và gậy leo núi',
          body: [
            'Mình vô tình tìm đến bộ môn này qua lời rủ rê của một bạn đồng nghiệp.',
            'Trải nghiệm một hai lần mình mới thấy thích, thấy nhớ, thấy mọi người ở đó dễ thương ghê.',
            'Cảnh thì đẹp đấy, nhưng mình lại thấy mến những con người ở đó hơn kìa.',
          ],
          link: '/mountains',
        },
        {
          id: 'photography',
          title: 'Nhiếp ảnh',
          alt: 'Bàn tay mờ giơ lên trước những đốm đèn đêm',
          body: [
            'Mình bén duyên với nhiếp ảnh từ một chuyến công tác đến đất nước Nhật Bản xinh tươi.',
            'Nếu không có chuyến đi này, có lẽ chẳng bao giờ mình nghĩ đến việc sẽ mua một chiếc máy ảnh. Rồi chụp một hai lần lại thấy ghiền, thấy thế giới xung quanh mình rực rỡ biết bao.',
          ],
          link: '/photography',
        },
        {
          id: 'walking',
          title: 'Tản bộ',
          alt: 'Mọi người thong thả đi giữa những bức tường bê tông cao, cùng dòng chữ “It’s time to explore”',
          body: [
            'Mỗi cuối tuần, mình lại thích cảm giác cầm máy ảnh đi tản bộ vài vòng công viên.',
            'Nhiều khi là đi một mình, rồi gặp một vài bạn ở đó cũng đang loay hoay với những góc máy của riêng họ. Mình lại thấy tò mò, lại muốn bước đến gần trò chuyện ... Có lẽ, ngoài những khung hình đẹp, mình cũng thích cả những cuộc gặp gỡ tình cờ như thế.',
          ],
          link: '',
        },
        {
          id: 'music',
          title: 'Nghe nhạc',
          alt: 'Hai bông bỉ ngạn đỏ trong nắng',
          body: [
            'Âm nhạc đã giúp mình sống chậm hơn, không bị cuốn vào vòng xoáy của thời gian, và những bộn bề cuộc sống.',
            'Chỉ cần nghỉ chân nghe một bản nhạc, tự dưng tâm hồn lại được bình an trở lại, kể ra thì cũng lạ kỳ thật nhỉ ...',
          ],
          link: '/writing/100daystil-day-13-ve-gu-am-nhac-cua-minh',
        },
        {
          id: 'writing',
          title: 'Viết lách',
          alt: 'Cúi đầu viết tay trên bàn trong lớp học',
          body: [
            'Có những điều tưởng chừng rất bình thường ở hiện tại, nhưng biết đâu nhiều năm sau nhìn lại, chúng lại trở thành những ký ức đáng nhớ.',
            'Mình viết ở đây không phải để kể một câu chuyện thật lớn lao, mà đơn giản là muốn giữ lại một chút cảm xúc của mình ở từng thời điểm.',
          ],
          link: '/writing',
        },
      ],
    },
    tiles: {
      story: 'Một cậu nhóc trốn ngủ trưa ra đồng, rồi một người kiệm lời đi bắt chuyện.',
      work: 'Sáu năm qua mình đã làm những gì, và biết đâu mình có thể cùng bạn làm gì đó.',
      mountains: 'Ghi chép trên đường mòn: Phú Sĩ, Tateyama, Yên Tử, Tà Chì Nhù, Bạch Mộc, Lùng Cúng, Hàm Lợn.',
      writing: 'Silence Times, cái blog nhỏ ngày xưa mình hay ngồi viết cho chính mình.',
    },
  },
  gallery: {
    count: 'bức ảnh',
    prev: 'Ảnh trước',
    next: 'Ảnh sau',
    close: 'Đóng',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    fullscreen: 'Toàn màn hình',
    exitFullscreen: 'Thoát toàn màn hình',
    hint: 'Dùng ← → để xem tiếp, cuộn chuột hoặc nhấp đúp để zoom, Esc để đóng',
  },
  story: {
    eyebrow: 'Câu chuyện',
    title: 'Những năm tháng đã qua',
    lede: 'Mình không nghĩ mình là người đặc biệt. Nhưng mình tin ai cũng có một con đường riêng, và đây là góc nhỏ để mình ghi lại con đường của mình.',
    indexLabel: 'Các chương',
    jumpLabel: 'Chương',
    // a paragraph starting with "> " quotes Hoàng Anh's own old notes: the Vietnamese stays word for word; `short` is the label in the phone's top bar
    chapters: [
      {
        label: 'Những năm tháng đầu đời',
        short: 'Đầu đời',
        title: 'Những trưa nắng trốn ngủ ra đồng',
        body: [
          'Hồi nhỏ, mình học ở một ngôi trường làng tên là Phú Kim. Sau này nhớ lại, mình viết về những ngày ấy thế này:',
          '> Những trưa nắng gắt, bỏ bê giấc ngủ mà rủ nhau ra đồng :v Mấy đứa nhóc nghịch ngợm, quậy phá :v Rủ nhau chơi mấy trò ngây dại =)) Như là đốt đống rơm, đốt pháo :v Uýnh nhau rách áo, rách quần . . .',
          'Rồi mình chuyển sang trường Tiểu học Mễ Trì. Ngay ngày đầu tiên, một cậu bạn lớp bên cạnh mua cho mình một cốc kem chanh, một cái nem chua. Từ đó tới giờ mình cứ nhớ mãi, chỉ tiếc là chưa giúp gì được cho bạn thì tụi mình đã phải chia xa.',
          'Bây giờ mỗi lần về quê, mình vẫn thèm cái cảm giác bạn bè rủ nhau ngồi dưới khóm tre làng mà hàn huyên.',
        ],
      },
      {
        label: 'Những năm tháng trưởng thành',
        short: 'Trưởng thành',
        title: 'Cậu nhóc tập chống đẩy',
        body: [
          'Đang học cấp 2, mình lại chuyển trường thêm lần nữa. Mình của hồi đó là thế này đây:',
          '> Vốn là một cậu nhóc thều thều thào, thân hình thì rệu rạo, học hành lại chẳng ra sao . . . Bước sang một môi trường mới, mình nghĩ rằng phần nhân cách này phải thay đổi đi thôi. Và thế là mình bắt đầu tập chống đẩy, gập bụng, lên xà . . . Tuy rằng nó không đem lại cho mình quá nhiều kết quả :v Nhưng cũng giúp mình có thêm chút sinh lực để tiếp tục lăn lộn với dòng đời.',
          'Cấp 3, phải tới năm cuối mình mới bắt đầu làm quen với mọi người trong lớp. May là những ngày cuối cùng vẫn kịp xin được đôi ba dòng lưu bút. Thi thoảng mình lại lôi ra đọc, khẽ cười một tiếng rồi lắc đầu.',
          'Rồi mình vào Bách Khoa, dạo quanh từng ngóc ngách của trường, có được một hai người anh em kề vai sát cánh. Cũng ở đó, mình bắt đầu hiểu ra một điều:',
          '> Cuộc đời của mình nó gắn liền với từng giai đoạn, và trong từng giai đoạn đó có những thứ phù hợp với mình. Những thứ phù hợp đó, có thể là sắp tới, tương lai nó sẽ không còn phù hợp nữa, nhưng ít nhất là nó phù hợp với mình trong giai đoạn đó.',
        ],
        link: { to: '/writing/bach-khoa', label: 'Đọc trọn những dòng mình viết về Bách Khoa' },
      },
      {
        label: 'Những ngã rẽ',
        short: 'Ngã rẽ',
        title: 'Cuốn sách quý như báu vật',
        body: [
          'Ở Bách Khoa mình học Điện tử – Viễn thông, rồi đi làm hardware: thiết kế circuit bằng Altium Designer, viết C cho những con chip embedded nhỏ xíu.',
          'Hồi sinh viên, mình tìm được cuốn “Lập trình nhúng: Chuyện chưa kể” trong một group Facebook. Mình quý nó như báu vật, bạn bè thân thiết gì là chia sẻ hết cả. Tháng 4 năm 2020, đọc tới phần coding style, mình viết trên blog:',
          '> Bản thân mình không phải là một người hoạt động chuyên sâu về lĩnh vực lập trình, nhưng mình cũng có tìm hiểu về một vài điều căn bản như là Coding Style.',
          'Vậy mà cũng trong năm đó, mình rẽ sang phần mềm. Bây giờ mình là frontend developer, và một điều học được từ cuốn sách ngày ấy vẫn theo mình: phải viết code để người khác có thể hiểu được.',
        ],
        link: { to: '/work', label: 'Xem thêm về công việc của mình' },
      },
      {
        label: 'Bước ra ngoài thế giới',
        short: 'Bước ra ngoài',
        title: 'Một người kiệm lời đi bắt chuyện',
        body: [
          'Mình tìm đến leo núi qua lời rủ rê của một bạn đồng nghiệp. Sau chuyến Lùng Cúng, mình viết:',
          '> Mình vốn là một thanh niên kiệm lời, ngại giao tiếp, không thích chia sẻ quá nhiều về cuộc sống của bản thân. Ấy vậy mà khi leo núi, gặp ai mình cũng muốn mở lời trò chuyện để quên đi cái đầu gối còn đau, quên đi những cơn uể oải đang bủa vây trong tâm trí mình.',
          'Lần lên Tà Chì Nhù, mình vô tình gặp lại một người đã cùng mình trò chuyện trên đường lên Bạch Mộc. Chỉ thoáng qua vài phút giây, mà niềm hạnh phúc cứ căng tràn trong lồng ngực.',
          'Rồi một chuyến công tác đưa mình tới Nhật Bản. Nếu không có chuyến đi này, có lẽ chẳng bao giờ mình nghĩ đến việc sẽ mua một chiếc máy ảnh.',
        ],
        link: { to: '/mountains', label: 'Đọc ghi chép trên núi' },
      },
      {
        label: 'Mình của hiện tại',
        short: 'Hiện tại',
        title: 'Chẳng cần phải vội vàng',
        body: [
          'Cũng ở Nhật, mình đi Kamikochi cùng những người bạn tình cờ quen qua công việc. Trên đường, mình gặp nhiều cụ ông, cụ bà dù chân đi không vững vẫn chống gậy đi ngắm non xanh, nước biếc.',
          '> Nhìn họ chậm rãi bước giữa núi rừng, mình lại thấy hoá ra, cuộc sống cũng chẳng cần phải vội vàng đến vậy.',
          'Mình vốn kiệm lời. Nhưng cuối tuần cầm máy ảnh đi vòng quanh công viên, thấy ai đó cũng đang loay hoay với góc máy của riêng họ, mình lại muốn bước đến gần trò chuyện.',
        ],
        link: { to: '/writing/kamikochi-2026', label: 'Đọc về chuyến đi Kamikochi' },
      },
    ],
  },
  work: {
    status: 'Đang tìm vị trí Frontend developer hoặc Team lead',
    title: 'Mình cùng làm gì đó nhé',
    intro:
      'Sáu năm ở Luvina Software, mình làm sản phẩm cho khách hàng Nhật: từ những bản mockup Adobe XD đầu tiên đến React app có test đầy đủ, chạy trên AWS, Azure và Firebase. Đây là những điều mình có thể mang đến cho đội của bạn.',
    offers: [
      {
        title: 'React & TypeScript app',
        body: 'SPA và admin dashboard dùng mượt, code dễ đọc, để người đến sau tiếp nhận mà không phải đau đầu.',
      },
      {
        title: 'Từ design đến sản phẩm thật',
        body: 'Mình thích phần ở giữa: biến màn hình Figma hay XD thành prototype chạy được, và viết design document để cả team cùng hiểu một ý.',
      },
      {
        title: 'Code có test đầy đủ',
        body: 'Unit test với Jest và React Testing Library, E2E test với Playwright, và comment giải thích “vì sao” chứ không chỉ “làm gì”.',
      },
      {
        title: 'Lead một team nhỏ',
        body: 'Mình từng lead team 4 người, trực tiếp trao đổi requirement với khách hàng, và onboard các bạn mới vào dự án.',
      },
    ],
    stackLabel: 'Tech stack mình hay dùng',
    ctaTitle: 'Bạn đang có dự án hay vị trí phù hợp?',
    ctaBody: 'Nhắn cho mình vài dòng về sản phẩm và team của bạn nhé. Mình nói chuyện được bằng tiếng Việt, tiếng Anh, hoặc tiếng Nhật cơ bản.',
    email: 'Gửi email cho mình',
  },
  career: {
    eyebrow: 'Luvina Software · 2020 — nay',
    title: 'Chặng đường đã qua',
    lede: 'Mình bắt đầu từ việc làm mockup, rồi dần nhận thêm: code, test, rồi lead cả một team. Mỗi chặng dạy mình thêm một mảnh ghép để làm ra một sản phẩm tốt.',
    teamSize: 'team size {n}',
    tech: 'Tech stack',
    items: [
      {
        period: '10/2023 — nay',
        role: 'Frontend lead',
        project: 'Healthcare management platform',
        points: [
          'Viết detailed design cho UI và API.',
          'Cùng team design dựng prototype bằng HTML, CSS, JavaScript.',
          'Lead team 4 người phát triển SPA bằng React + TypeScript.',
          'Viết unit test bằng Jest, và training cho member mới.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Jest', 'Azure Static Web Apps', 'Firebase', 'Google Analytics'],
        team: 15,
      },
      {
        period: '03/2023 — 09/2023',
        role: 'Frontend team leader',
        project: 'CMS cho dự án bất động sản',
        points: [
          'Làm việc trực tiếp với khách hàng để nắm rõ requirement.',
          'Lead team 4 người phát triển React app.',
          'Cùng team phát triển feature và fix bug.',
        ],
        tech: ['React', 'TypeScript', 'Material UI', 'Tailwind', 'AWS CodeCommit'],
        team: 7,
      },
      {
        period: '01/2022 — 02/2023',
        role: 'Frontend developer',
        project: 'CMS cho nền tảng Metaverse',
        points: [
          'Làm prototype trên Figma trước.',
          'Build web app bằng React và TypeScript.',
          'Viết unit test bằng Jest và E2E test bằng Playwright.',
          'Viết document cho source code bằng JSDoc.',
        ],
        tech: ['React', 'TypeScript', 'GraphQL', 'AWS Cognito', 'AWS S3', 'Playwright'],
        team: 7,
      },
      {
        period: '03/2021 — 12/2021',
        role: 'UI designer & tester',
        project: 'POS system (Android)',
        points: [
          'Thiết kế mockup cho Android bằng Adobe XD.',
          'Build UI trong Android Studio.',
          'Cùng khách hàng và developer viết detailed design.',
          'Test và chỉnh lại design theo feedback của khách hàng.',
        ],
        tech: ['Adobe XD', 'Android Studio', 'Kotlin', 'XML'],
        team: 21,
      },
      {
        period: '08/2020 — 02/2021',
        role: 'Mockup designer',
        project: 'Hệ thống phân phối hàng hóa và linh kiện (distribution system)',
        points: [
          'Thiết kế prototype cho website bằng Adobe XD.',
          'Chuyển prototype thành mockup HTML, CSS, JavaScript có animation.',
          'Hỗ trợ team tích hợp mockup vào Magento.',
        ],
        tech: ['HTML5', 'SASS', 'JavaScript', 'jQuery', 'Bootstrap'],
        team: 10,
      },
    ],
    educationLabel: 'Học vấn',
    school: 'Đại học Bách Khoa Hà Nội',
    degree: 'Điện tử – Viễn thông · 2020',
    languagesLabel: 'Ngôn ngữ',
    languages: 'Tiếng Việt (bản ngữ) · Tiếng Anh (làm việc) · Tiếng Nhật (cơ bản)',
  },
  featured: {
    eyebrow: 'Trích từ album',
    title: 'Vài khung hình mình cứ muốn ngắm lại',
    lede: 'Lá phong ôm lấy Phú Sĩ, biển mây dưới chân đỉnh núi, con đường lau bạc ở Sengokuhara. Bạn cứ vuốt mãi, hết vòng ảnh lại quay về từ đầu, hoặc bấm vào tấm ở giữa để xem ảnh lớn nhé.',
    cta: 'Xem toàn bộ ảnh',
  },
  lately: {
    title: 'Dạo này',
    read: 'Đọc tiếp',
    cta: 'Đọc câu chuyện của mình',
  },
  photography: {
    eyebrow: 'Chụp bằng Fujifilm X-M5',
    title: 'Nhiếp ảnh',
    lede: 'Mình thích đi một mình, không cần kế hoạch, cứ gặp gì đẹp thì bấm máy: một con phố buổi sớm, một góc quán cà phê, chút nắng chiều rơi trên mái nhà. Mình hay chỉnh màu nhẹ, hơi trầm, để ảnh trông như một kỷ niệm cũ.',
    open: 'Mở ảnh',
    swipe: 'Vuốt để xem tiếp',
  },
  album: {
    eyebrow: 'Nhật Bản & Việt Nam, 2025–2026',
    title: 'Album',
    lede: 'Đây là những tấm mình giữ lại sau một năm đi chơi cuối tuần: hồ nước, sườn núi, mấy ngôi nhà cổ, vài bông hoa nhỏ, và cả những đêm ngủ lều. Bạn chọn một chuyến đi, hoặc cứ thong thả cuộn xuống nhé.',
    all: 'Tất cả',
    filter: 'Chuyến đi',
    loading: 'cuộn tiếp để xem thêm',
    cta: 'Xem theo từng chuyến đi',
  },
  outdoors: {
    eyebrow: 'Những ngày cuối tuần',
    title: 'Leo núi & chạy bộ',
    runTitle: 'Chạy bộ',
    runLead: 'Công việc của mình phần lớn là ngồi một chỗ và nghĩ, nên lúc rảnh mình chỉ muốn được vận động.',
    runBody: 'Một vòng chạy nhẹ ngoài trời giúp đầu óc mình thoáng hơn bất cứ thứ gì. Nó cũng là thứ giữ cho đôi chân luôn sẵn sàng cho ngọn núi tiếp theo.',
    climbTitle: 'Ghi chép trên núi',
    climbBody:
      'Mình không leo núi vì độ cao. Mình leo để tạm rời khỏi phố thị một chút, và vì những người gặp trên đường, dù chẳng quen biết vẫn chào nhau, động viên nhau, chỉ bởi vì mình đang đi chung một con đường.',
    climbPhotoAlt: 'Mình cười trên sườn núi Tateyama lúc bình minh, quàng khăn kẻ ô, phía sau là các dãy núi',
    read: 'Đọc ghi chép',
    viOnly: 'Viết bằng tiếng Việt',
    japan: 'Nhật Bản',
    vietnam: 'Việt Nam',
  },
  writing: {
    eyebrow: 'Silence Times',
    title: 'Bài viết',
    lede: 'Mình chưa bao giờ viết để dạy ai điều gì. Mình viết để suy nghĩ chậm lại: những kỷ niệm cũ, mấy chuyện nhỏ về cuộc sống, và một trăm ngày ghi lại điều mình vừa học được.',
    all: 'Xem toàn bộ bài viết',
    read: 'Đọc',
    categories: { all: 'Tất cả', reflections: 'Tâm tình', til: '100daysTIL', mountains: 'Leo núi' },
    archiveTitle: 'Góc lưu trữ Silence Times',
    archiveLede: 'Nơi mình cất những kỷ niệm, những điều nhỏ nhặt quan sát được, và những ghi chép theo mình qua từng mùa của cuộc sống.',
    search: 'Tìm theo tiêu đề hoặc đoạn trích…',
    empty: 'Chưa có bài nào khớp với bộ lọc này.',
    back: 'Về trang chủ',
    backArchive: 'Tất cả bài viết',
    notFound: 'Hmm, mình không tìm thấy bài này.',
    loading: 'Đang tải…',
    next: 'Bài sau',
    prev: 'Bài trước',
  },
  notFound: {
    eyebrow: '404',
    title: 'Xin lỗi, trang này không tồn tại',
    body: 'Có thể link đã cũ hoặc gõ nhầm một chữ. Bạn quay về trang chủ, hoặc ghé một góc khác của mình nhé.',
    home: 'Về trang chủ',
    seo: 'Không tìm thấy trang',
  },
  footer: {
    big: 'Nếu bạn muốn có thêm một người bạn, đừng ngần ngại và nhắn cho mình một câu nhé',
    reply: 'Chạm để trả lời trên Messenger',
    quote: '“Những ngày đen tối nhất rồi cũng sẽ qua đi, nếu bạn sống đến ngày mai”',
    quoteBy: 'William Cowper',
    credit: 'Hoang Anh',
    made: 'Made with curiosity & care',
  },
};

export const copy = { en, vi };
export type Lang = keyof typeof copy;
