export const profile = {
  name: 'Kyle Seager',
  title: 'Principal Software Engineer',
  location: 'Eagle Mountain, UT',
  email: 'krseager1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kyle-seager',
  github: 'https://github.com/krseager',
  resume: '/Kyle-Seager-Resume.docx',
  summary:
    'Principal Software Engineer with 7 years building cross-platform video playback for major streaming services (DirecTV, Sling TV) across iOS, tvOS, Android, Fire TV, Samsung (Tizen), LG, Vizio, Roku, and web. I specialize in player performance, DRM (Widevine, FairPlay), and server-side ad insertion. I contribute to open-source HLS.js, and my fixes were also adopted into Amazon’s official ExoPlayer fork. I use AI-assisted development (Claude Code, Cursor) daily.',
};

export const platforms = ['iOS', 'tvOS', 'Android', 'Android TV', 'Fire TV', 'Vega OS', 'Tizen', 'LG', 'Vizio', 'Roku', 'PlayStation', 'Chromecast', 'Web'];

export const stats = [
  { value: 8, suffix: 'M+', label: 'Devices running apps I’ve supported in production' },
  { value: 50, suffix: '%', label: 'Cut in video start time across every DirecTV platform' },
  { prefix: '<', value: 0.001, decimals: 3, suffix: '%', label: 'Crash rate I helped bring the DirecTV app to' },
  { prefix: '$', value: 2, suffix: 'M', unit: '/mo', label: 'Revenue added by interactive ads at Sling TV' },
  { value: 80, suffix: '%', label: 'Fewer DRM license requests at DirecTV' },
  { value: 300, suffix: '%', label: 'Ad revenue growth from better targeting and fill rates' },
  { value: 3, suffix: 'M', label: 'More unique devices I helped DirecTV, Sony, and Sling TV reach' },
  { value: 60, suffix: '%', label: 'Faster CI/CD pipeline runtime at Sling TV' },
];

export const selectedWork = [
  { title: 'Multiview', body: 'Watch several live streams at once on TVs and set-top boxes.' },
  { title: 'Content protection', body: 'Secure, reliable Widevine and FairPlay playback on every device.' },
  { title: 'Faster starts', body: 'Video start time cut in half across every DirecTV platform.' },
  { title: 'Rock-solid playback', body: 'Crash rates below 0.001% across millions of devices.' },
  { title: 'Accessible viewing', body: 'Captions that follow your device’s settings, plus pinch-to-zoom.' },
  { title: 'Ads that just work', body: 'SSAI, SGAI, and CSAI across live, VOD, and recorded content.' },
];

export const experience = [
  {
    company: 'FPT Software',
    client: 'DirecTV, Sony',
    tab: 'FPT Software',
    period: '2024 – Now',
    location: 'Remote',
    roles: [
      {
        title: 'Principal Software Engineer',
        dates: 'Jan 2026 – Present',
        bullets: [
          'Led technical proposals for multiple media and entertainment partners, designing architecture and defining scope, approach, and effort estimates.',
          'Advised partner engineering teams on architecture and technology choices for video streaming products across TV, mobile, and web.',
          'Built rapid prototypes with Claude Code and Cursor to accelerate proposal development.',
          'Mentored 15 engineers across multiple teams, reviewing technical approaches and promoting best practices.',
          'Leading development of DirecTV’s cross-platform Video Player Library alongside partner consulting.',
          'Helped launch Sony’s streaming app, with video playback built on Shaka Player.',
        ],
      },
      {
        title: 'Senior Software Engineer',
        dates: 'Jan 2024 – Jan 2026',
        bullets: [
          'Enhanced DirecTV’s cross-platform Video Player Library for iOS, tvOS, Android, Fire TV, web, Samsung (Tizen), Vizio, and LG using C++, Java, Objective-C, TypeScript, and React Native.',
          'Reduced DRM license requests by 80%, lowering server load and improving service stability.',
          'Resolved device-specific ExoPlayer performance issues; fixes adopted into Amazon’s official ExoPlayer fork.',
          'Contributed bug fixes and features to open-source HLS.js, working directly with the project’s lead maintainers.',
          'Led HLS.js integration into the DirecTV app, replacing legacy smart TV applications on Samsung, Vizio, and LG.',
          'Built server-side ad insertion (SSAI) for all DirecTV-supported devices, delivering linear and nonlinear ads across live and VOD content.',
          'Optimized playback on ExoPlayer, HLS.js, and AVPlayer: added 4K support and reduced stuttering, frame drops, and video start failures.',
          'Hardened content protection with Widevine Security Level handling and guided backend teams on anti-piracy changes.',
          'Built a Shaka Player proof of concept for smart TVs and web to benchmark against HLS.js; findings drove HLS.js optimizations that improved playback KPIs and confirmed HLS.js as the production player.',
        ],
      },
    ],
  },
  {
    company: 'Sling TV',
    tab: 'Sling TV',
    period: '2020 – 2024',
    location: 'American Fork, UT',
    roles: [
      {
        title: 'Software Engineer II',
        dates: 'May 2023 – Jan 2024',
        bullets: [
          'Led development of interactive ads, increasing revenue by $2M per month.',
          'Led player rollout to 1.5M additional unique devices, improving Conviva Streaming Performance Index (SPI) by 30% over the previous version.',
          'Achieved nearly 100% player stability, reducing crashes by 7.5%.',
          'Cut CI/CD pipeline runtime by 60%.',
          'Enhanced the cross-platform video player for iOS, tvOS, Android, Fire TV, and Roku in C++, Java, Objective-C, Python, and React Native.',
          'Mentored 2 senior and 2 junior engineers within an Agile/Scrum team.',
        ],
      },
      {
        title: 'Software Engineer I',
        dates: 'May 2022 – May 2023',
        bullets: [
          'Increased ad revenue by 300% by improving ad targeting and fill rates.',
          'Reduced Roku crashes by over 90%.',
          'Decreased app start time by over 3 seconds.',
          'Reduced Android frame drops by over 95% through player performance improvements.',
        ],
      },
      {
        title: 'Associate Software Engineer',
        dates: 'Feb 2020 – May 2022',
        bullets: [
          'Developed and tested a cross-platform video player in C++, Java, Python, and Objective-C using test-driven development.',
          'Automated deployment and developer workflows, saving 50+ engineering hours weekly.',
          'Wrote unit and integration tests, achieving 99.9% analytics event accuracy.',
        ],
      },
    ],
  },
  {
    company: 'Black Forest Paving',
    tab: 'Black Forest Paving',
    period: '2016 – 2020',
    location: 'American Fork, UT',
    roles: [
      {
        title: 'IT Consultant',
        dates: 'Feb 2016 – Feb 2020',
        bullets: [
          'Managed Windows Server, network storage, backups, and security; built and hosted the company website (Python, JavaScript, HTML/CSS).',
        ],
      },
    ],
  },
  {
    company: 'Self-Employed',
    tab: 'Self-Employed',
    period: '2015 – 2017',
    location: 'South Jordan, UT',
    roles: [
      {
        title: 'Web Consultant',
        dates: 'Feb 2015 – Feb 2017',
        bullets: [
          'Built and maintained websites for Utah small businesses using HTML, CSS, and JavaScript.',
          'Hosted client websites on Bluehost and AWS.',
        ],
      },
    ],
  },
];

export const skills = [
  { group: 'Languages', items: ['Java', 'Kotlin', 'Objective-C', 'Swift', 'C++', 'TypeScript', 'JavaScript', 'Python', 'HTML/CSS'] },
  { group: 'Frameworks & Players', items: ['React Native', 'ExoPlayer', 'HLS.js', 'Shaka Player', 'AVPlayer', 'Roku Video Player'] },
  { group: 'Streaming & DRM', items: ['HLS', 'DASH', 'Live', 'VOD', 'Cloud DVR', 'Widevine', 'FairPlay', 'SSAI', 'SGAI', 'CSAI', 'Yospace', 'Ad beaconing', 'Conviva'] },
  { group: 'Platforms', items: ['iOS', 'tvOS', 'Android', 'Fire OS', 'Vega OS', 'Tizen OS', 'Vizio OS', 'Roku OS', 'PlayStation', 'Web', 'macOS'] },
  { group: 'Cloud & DevOps', items: ['AWS Route 53', 'CloudFront', 'S3', 'Lambda', 'EC2', 'RDS', 'Docker', 'Jenkins', 'CI/CD', 'REST APIs'] },
  { group: 'Testing', items: ['XCTest', 'JUnit', 'PyTest', 'Google Mock', 'Jest', 'OCMock', 'TDD'] },
  { group: 'Tools', items: ['Git', 'Jira', 'Xcode', 'Android Studio', 'VS Code', 'Grafana', 'New Relic'] },
  { group: 'AI Tools', items: ['Claude Code', 'Cursor', 'ChatGPT'] },
  { group: 'Practices', items: ['Agile', 'Scrum', 'Code Review', 'Technical Mentoring'] },
];

export const projects = [
  {
    name: 'Just Book Cheap, LLC',
    role: 'Co-Founder & Developer',
    location: 'Provo, UT',
    dates: 'Jul 2020 – Feb 2024',
    bullets: [
      'Built and maintained the Just Book Cheap iOS and Android app in React Native.',
      'Engineered a pipeline that discovered, analyzed, and published flight deals daily from 400+ airports.',
      'Implemented push notification management and deep linking; deployed services to the cloud with Docker.',
    ],
    tags: ['React Native', 'iOS', 'Android', 'Docker', 'Data pipeline'],
  },
];

export const education = {
  school: 'Utah Valley University',
  location: 'Orem, UT',
  degree: 'Bachelor’s Degree, Software Engineering',
  dates: 'May 2023',
};
