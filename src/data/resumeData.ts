export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  icon: 'code-slash-outline' | 'layers-outline' | 'server-outline' | 'phone-portrait-outline' | 'construct-outline' | 'sparkles-outline';
  items: string[];
}

export type ProjectGroup = 'Zee Learn' | 'MindTech' | 'AXAT Technology';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'playstore' | 'appstore' | 'web';
}

export interface ProjectItem {
  id: string;
  name: string;
  company: ProjectGroup;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

export interface EducationItem {
  id: string;
  degree: string;
  score: string;
  institution: string;
  period: string;
}

export const RESUME_DATA = {
  profile: {
    initials: 'VP',
    name: 'Vishwanath Pandey',
    headline: 'Mobile Application Developer | Flutter Specialist',
    yearsLabel: '6+ Years Experience',
    email: 'vishwanathpandey895@gmail.com',
    phone: '+91 7715916003',
    phoneRaw: '+917715916003',
    location: 'Thane, Maharashtra',
    addressLines: [
      'B-302, Shri OM Apt.',
      'Mumbra Devi Colony Road,',
      'Diva East - 400612',
    ],
  },
  highlights: [
    { label: 'Experience', value: '6+ Years' },
    { label: 'Platforms', value: 'Android · iOS · Web' },
    { label: 'Production Apps', value: '10+ Shipped' },
  ],
  summary:
    'Mobile Application Developer and Flutter Specialist with 6+ years of experience designing, developing, and deploying cross-platform (Android, iOS, Web) and native Android applications. Experienced in building production apps from scratch with GetX, BLoC, Hive, and SQLite—spanning K-12 education platforms, enterprise solutions, ride-hailing, social media, and e-learning—with strong expertise in REST APIs, Firebase, CI/CD (GitHub Actions), performance optimization, Git/GitHub, and AI-assisted development using Gen AI tools such as Antigravity.',
  experience: [
    {
      id: 'zee-learn',
      company: 'Zee Learn Pvt. Ltd.',
      role: 'Mobile Application Developer',
      period: 'July 2023 – Present',
      current: true,
      tags: ['Flutter', 'Web', 'iOS', 'Android', 'GetX', 'Hive'],
      bullets: [
        'Collaborated in a lean 2-member mobile team alongside a technical lead to architect, develop, and deploy cross-platform applications across Web, iOS, and Android using Flutter.',
        'Built and launched LiteraHub from scratch using GetX and Hive, a comprehensive K-12 platform integrating attendance, academic tracking, notifications, and content delivery.',
        'Delivered production-ready applications including LiteraNova, LiteraNova Jr, ZLL Saathi, Intranet App, and Expense Module (GetX, Hive), managing the full lifecycle from development to Play Store, App Store, and Web deployment.',
      ],
    },
    {
      id: 'mindtech',
      company: 'Mindtech Solutions Pvt. Ltd.',
      role: 'Mobile App Developer',
      period: 'Dec 2021 – July 2023',
      tags: ['Flutter', 'BLoC', 'SQLite', 'Bluetooth', 'Java', 'Kotlin'],
      bullets: [
        'Developed and launched the Goa Taxi and Goa Taxi Driver cross-platform applications using Flutter, BLoC state management, and SQLite local storage.',
        'Integrated Bluetooth communication with external hardware devices for the Bluetooth Milk Analyzer application.',
        'Maintained and enhanced legacy native Android applications built with Java and Kotlin.',
      ],
    },
    {
      id: 'axat',
      company: 'AXAT Technology Pvt. Ltd.',
      role: 'Android Developer',
      period: 'Dec 2019 – Dec 2021',
      tags: ['Java', 'Kotlin', 'WebSockets', 'Zoom SDK', 'Stripe'],
      bullets: [
        'Developed and maintained native Android applications using Java and Kotlin.',
        'Implemented real-time posts, chat, and media sharing using WebSockets for the DMAXX social media application.',
        'Integrated Zoom SDK for live video sessions and Stripe payment processing for the AKO yoga learning platform.',
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      id: 'languages',
      category: 'Languages',
      icon: 'code-slash-outline',
      items: ['Dart', 'Java', 'Kotlin'],
    },
    {
      id: 'frameworks',
      category: 'Frameworks',
      icon: 'layers-outline',
      items: ['Flutter'],
    },
    {
      id: 'state-storage',
      category: 'State & Storage',
      icon: 'server-outline',
      items: ['GetX', 'BLoC', 'Hive', 'SQLite'],
    },
    {
      id: 'platforms',
      category: 'Platforms',
      icon: 'phone-portrait-outline',
      items: ['Android', 'iOS', 'Web'],
    },
    {
      id: 'tools',
      category: 'Tools',
      icon: 'construct-outline',
      items: ['Android Studio', 'VS Code', 'Antigravity (Gen AI)'],
    },
    {
      id: 'core',
      category: 'Core Expertise',
      icon: 'sparkles-outline',
      items: [
        'REST APIs',
        'Firebase',
        'Push Notifications',
        'CI/CD (GitHub Actions)',
        'App Deployment',
        'Performance Optimization',
        'Git',
        'GitHub',
        'AI-Assisted Development',
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: 'literahub',
      name: 'LiteraHub',
      company: 'Zee Learn',
      description:
        'Comprehensive K-12 education platform integrating attendance, academic tracking, notifications, and content delivery—built from scratch and shipped to Android, iOS, and Web.',
      stack: ['Flutter', 'GetX', 'Hive', 'Web'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.zeelearn.literahub',
          kind: 'playstore',
        },
        {
          label: 'App Store',
          url: 'https://apps.apple.com/in/app/literahub/id6511244586',
          kind: 'appstore',
        },
        {
          label: 'Web App',
          url: 'http://literanova.mountlitera.com/',
          kind: 'web',
        },
      ],
    },
    {
      id: 'zll-saathi',
      name: 'ZLL Saathi',
      company: 'Zee Learn',
      description:
        'Cross-platform web and mobile companion application built with GetX and Hive for Zee Learn.',
      stack: ['Flutter', 'GetX', 'Hive', 'Web'],
      links: [
        {
          label: 'Open Live App',
          url: 'https://zllsaathi.zeelearn.com/',
          kind: 'web',
        },
      ],
    },
    {
      id: 'intranet-app',
      name: 'Intranet App (Intranet Portal)',
      company: 'Zee Learn',
      description:
        'Enterprise intranet application and web portal deployed across Android, iOS, and Web for internal organizational workflows at Zee Learn.',
      stack: ['Flutter', 'Android', 'iOS', 'Web'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.zeelearn.intranet&pcampaignid=web_share',
          kind: 'playstore',
        },
        {
          label: 'App Store',
          url: 'https://apps.apple.com/in/app/zeelearn-intranet/id6443464060',
          kind: 'appstore',
        },
        {
          label: 'Open Portal',
          url: 'https://intranetapp.zeelearn.com/',
          kind: 'web',
        },
      ],
    },
    {
      id: 'expense-module',
      name: 'Expense Module',
      company: 'Zee Learn',
      description: 'Expense management module developed for Zee Learn.',
      stack: ['Flutter', 'GetX', 'Hive'],
      links: [],
    },
    {
      id: 'goa-taxi-driver',
      name: 'Goa Taxi Driver',
      company: 'MindTech',
      description:
        'Ride-hailing driver partner application built with Flutter, BLoC state management, and SQLite local storage.',
      stack: ['Flutter', 'BLoC', 'SQLite'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.gel.goataxidriver&hl=en_IN',
          kind: 'playstore',
        },
      ],
    },
    {
      id: 'goa-taxi',
      name: 'Goa Taxi',
      company: 'MindTech',
      description:
        'Passenger ride-hailing application built with Flutter, BLoC state management, and SQLite local storage.',
      stack: ['Flutter', 'BLoC', 'SQLite'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.gel.goataxi&hl=en_IN',
          kind: 'playstore',
        },
      ],
    },
    {
      id: 'milk-analyzer',
      name: 'Bluetooth Milk Analyzer',
      company: 'MindTech',
      description: 'Integrated Bluetooth communication with external hardware device.',
      stack: ['Android', 'Bluetooth', 'Hardware'],
      links: [],
    },
    {
      id: 'dmaxx',
      name: 'DMAXX',
      company: 'AXAT Technology',
      description: 'Social media app with posts, chat, and media sharing using WebSockets.',
      stack: ['Java', 'Kotlin', 'WebSockets'],
      links: [],
    },
    {
      id: 'ako',
      name: 'AKO',
      company: 'AXAT Technology',
      description: 'Yoga learning platform with Zoom SDK and Stripe payment integration.',
      stack: ['Java', 'Kotlin', 'Zoom SDK', 'Stripe'],
      links: [],
    },
  ] satisfies ProjectItem[],
  education: [
    {
      id: 'bsc-cs',
      degree: 'B.Sc. Computer Science',
      score: '8.76 CGPI',
      institution: 'Mulund College of Commerce',
      period: '2016 – 2019',
    },
    {
      id: 'hsc',
      degree: 'HSC',
      score: '72.31%',
      institution: 'Vinayak Ganesh Vaze College of Arts, Commerce and Science',
      period: '2014 – 2016',
    },
    {
      id: 'ssc',
      degree: 'SSC',
      score: '91.20%',
      institution: 'I.D.U.B.S Hindi High School',
      period: '2014',
    },
  ] satisfies EducationItem[],
  languages: ['English', 'Hindi', 'Marathi'],
} as const;
