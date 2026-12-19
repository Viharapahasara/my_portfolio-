import notesSphereCover from '../assets/images/notes_sphere_cover_1797353760812.webp';



import uiuxMobileCover from '../assets/images/uiux_mobile_cover_1797353762191.webp';


/**
 * ============================================================================
 *  PORTFOLIO DATA — EASY EDITING & ADDITION GUIDE
 * ============================================================================
 *  Edit ALL your personal info, links, images, CV, experience, education,
 *  skills, and portfolio projects right here in ONE file.
 *
 *  HOW TO ADD NEW FILES (PDFs / Images):
 *  1. Drop any new PDF into:   public/assets/projects/my-project.pdf
 *     OR paste a public Google Drive PDF share link in `pdfUrl`.
 *  2. Drop any new photo into: public/assets/projects/my-cover.webp
 *     OR paste a public Google Drive image share link in `coverImage` (works for ALL projects!).
 *  3. Drop your updated CV in: public/assets/aistudio/my-cv.pdf
 *     OR paste a public Google Drive PDF share link in `cvUrl` in PROFILE below.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  TYPES (No need to edit unless adding new categories)                      */
/* -------------------------------------------------------------------------- */

export type PortfolioSection = 'home' | 'about' | 'mobile-web' | 'uiux' | 'ml';

export type ProjectKind = 'app' | 'website' | 'automation' | 'uiux' | 'ml';

export interface ProjectItem {
  /** Unique short ID, e.g. 'my-new-app' (no spaces) */
  id: string;
  /** Project title shown on card & PDF reader header */
  title: string;
  /** Which tab/page this project belongs to: 'mobile-web' | 'uiux' | 'ml' */
  category: PortfolioSection;
  /** Project type badge category */
  kind: ProjectKind;
  /** Uppercase badge label on top-left of card, e.g. 'MOBILE APP', 'LIVE WEBSITE' */
  kindLabel: string;
  /** Tech stack tags shown above the title, e.g. ['Flutter', 'Firebase'] */
  stack: string[];
  /** Year or period label shown top-right, e.g. '2026' or '2025 – Present' */
  year: string;
  /** Short 1-2 sentence description shown on the card */
  summary: string;
  /** Path to PDF inside public/ OR a Google Drive PDF share link */
  pdfUrl: string;
  /** Main card image: local path OR Google Drive link to `main.webp` (optional if `driveFolderUrl` has `main.webp`) */
  coverImage?: string;
  /** UI & UX ONLY: Public Google Drive Folder URL containing `main.webp`, gallery images, videos, and PDF */
  driveFolderUrl?: string;
  /** UI & UX ONLY: Extra gallery image links (Google Drive file links or local paths) shown in detail Grid View */
  galleryImages?: string[];
  /** UI & UX ONLY: Video links (Google Drive video links or local `.mp4` paths) auto-loaded in detail Grid View */
  galleryVideos?: string[];
  /** Optional built-in fallback art if you don't add a coverImage */
  coverVariant?: 'uiux-tokens' | 'ml-matrix';
  /** Optional: Live website link (adds "Visit Website" button if provided) */
  liveUrl?: string;
  /** Optional: App download / release link (adds "Download App" button if provided) */
  downloadUrl?: string;
  /** Optional: Source code repository link (adds "GitHub" button if provided) */
  repoUrl?: string;
  /** Optional highlight accent hex */
  accent?: string;
  /** Optional legacy metadata */
  highlights?: string[];
  visualType?:
    | 'notes-sphere'
    | 'expenz'
    | 'macgra'
    | 'python-sync'
    | 'uiux-mobile'
    | 'uiux-web'
    | 'ml-preprocess'
    | 'ml-encoding';
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  status: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

/* -------------------------------------------------------------------------- */
/*  1. PERSONAL PROFILE, CONTACT LINKS & CV                                   */
/* -------------------------------------------------------------------------- */

export const PROFILE = {
  // Your display name (used in navbar, modals, About bio, and copyright)
  name: 'Vihara Pahasara',
  firstName: 'Vihara',
  lastName: 'Pahasara',
  initials: 'VP',

  // Your current job title / headline role
  role: 'Student & Freelance Developer',
  subRole: 'Mobile, Web & ML',
  year: '2026',
  location: 'Colombo, Sri Lanka',

  // Direct contact details (clickable across Navbar, Hero, Footer & Contact Modal)
  phone: '+94 78 160 2996',
  email: 'hmviharapahasara@gmail.com',
  githubHandle: 'github.com/Viharapahasara',
  githubUrl: 'https://github.com/Viharapahasara',

  // Social links shown in Contact popup, Footer & SEO JSON-LD sameAs (leave '' to hide any icon)
  whatsappUrl: 'https://wa.me/94781602996',
  instagramUrl: 'https://instagram.com/viharapahasara',
  tiktokUrl: 'https://tiktok.com/@viharapahasara',
  linkedinUrl: '',
  facebookUrl: '',
  xUrl: '',
  youtubeUrl: '',

  // Profile avatar photo & CV PDF path (files inside public/assets/...)
  avatarUrl: '/assets/aistudio/Gemini_Generated_Image_y3v6uy3v6uy3v6uy_56936a14.webp',
  cvUrl: '/assets/aistudio/viharaPahasara_7f3827f3.pdf',
  cvDownloadName: 'Vihara_Pahasara_CV.pdf',

  // About Me Bio & Quote cards
  summary:
    'Student and freelance developer in Colombo, Sri Lanka building cross-platform mobile apps with Flutter and Dart, modern responsive websites, clean UI/UX interfaces, and Python machine learning projects. Strong foundation in computer science fundamentals, self-driven learning, and problem-solving.',
  quote:
    'Good software feels effortless on the surface because every layer underneath is deliberate.',
  focusTags: ['Mobile & Web Dev', 'UI & UX Systems', 'ML & Python'],

  // Footer Hero Quote (2 lines)
  footerQuoteLine1: 'Today, AI is the fastest way to',
  footerQuoteLine2: 'bring your thoughts into the real world.',
};

/* -------------------------------------------------------------------------- */
/*  2. CUTOUT & FOOTER AVATAR IMAGES (Preloaded automatically at startup)     */
/* -------------------------------------------------------------------------- */

export const FOOTER_PEEKING_AVATAR_URL =
  '/assets/aistudio/Gemini_Generated_Image_g6pk34g6pk34g6pk_a5ebfc24.webp';

export const SUBPAGE_CUTOUT_URLS = {
  about: '/assets/aistudio/Gemini_Generated_Image_o5rgiyo5rgiyo5rg_c2b10865.webp',
  'mobile-web': '/assets/aistudio/Gemini_Generated_Image_o5rgiyo5rgiyo5rg__2__8968019e.webp',
  uiux: '/assets/aistudio/Gemini_Generated_Image_o5rgiyo5rgiyo5rg__1__7bb19758.webp',
  ml: '/assets/aistudio/Gemini_Generated_Image_o5rgiyo5rgiyo5rg__3__da93a1b6.webp',
} as const;

/* -------------------------------------------------------------------------- */
/*  3. HOME SCREEN HERO TEXT & 4 MAIN CARDS                                   */
/* -------------------------------------------------------------------------- */

export const HERO_META = {
  topLabel: 'Portfolio · 2026',
  headline: 'PORTFOLIO',
  disciplinesLine: '',
  actionPill: 'Pick your card!',
  hoverHint: 'HOVER TO REVEAL',
};

export const HERO_CARDS: {
  id: Exclude<PortfolioSection, 'home'>;
  number: string;
  titleLines: [string, string];
  title: string;
  subtitle: string;
  hoverPill: string;
  descriptor: string;
  cardImage: string;
  tilt: number;
  variant: 'amber' | 'frosted';
  splitColor?: boolean;
}[] = [
  {
    id: 'about',
    number: '01',
    titleLines: ['About', 'Me'],
    title: 'About Me',
    subtitle: 'Profile, Education & CV',
    hoverPill: 'VIEW RESUME & BIO',
    descriptor: 'Nalanda College · DP Education',
    cardImage: '/assets/aistudio/Gemini_Generated_Image_y3v6uy3v6uy3v6uy_56936a14.webp',
    tilt: -4,
    variant: 'amber',
  },
  {
    id: 'mobile-web',
    number: '02',
    titleLines: ['Mobile &', 'Web Dev'],
    title: 'Mobile & Web Dev',
    subtitle: 'Flutter, Dart, HTML/JS & Python',
    hoverPill: 'MOBILE & WEB APPS',
    descriptor: 'Notes Sphere · Expenz · MacGra',
    cardImage: '/assets/aistudio/Gemini_Generated_Image_yr0kiayr0kiayr0k__1__8a5cec0f.webp',
    tilt: 2,
    variant: 'frosted',
    splitColor: true,
  },
  {
    id: 'uiux',
    number: '03',
    titleLines: ['UI &', 'UX'],
    title: 'UI & UX',
    subtitle: 'Interfaces, Prototypes & Systems',
    hoverPill: 'INTERFACE & UX DESIGN',
    descriptor: 'Wireframes · Component Craft',
    cardImage: '/assets/aistudio/Gemini_Generated_Image_yr0kiayr0kiayr0k_25ed9992.webp',
    tilt: -3,
    variant: 'amber',
  },
  {
    id: 'ml',
    number: '04',
    titleLines: ['ML &', 'Data'],
    title: 'ML & Data',
    subtitle: 'Python, Pandas & Scikit-Learn',
    hoverPill: 'AI MODELS & ANALYTICS',
    descriptor: 'Preprocessing · Encoding · Scaling',
    cardImage: '/assets/aistudio/Gemini_Generated_Image_yr0kiayr0kiayr0k__2__349ba598.webp',
    tilt: 3,
    variant: 'frosted',
    splitColor: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  4. SUB-PAGE HERO BANNERS (Taglines & Stats per Section)                   */
/* -------------------------------------------------------------------------- */

export const SUBPAGE_HERO_COPY: Record<
  Exclude<PortfolioSection, 'home'>,
  {
    labelBold: string;
    labelThin: string;
    giantTitle: string;
    cutoutImage: string;
    cutoutAlt: string;
    taglinePrefix: string;
    taglineHighlight: string;
    stats: string;
    stripTitle: string;
  }
> = {
  about: {
    labelBold: 'About',
    labelThin: 'Me',
    giantTitle: 'ABOUT ME',
    cutoutImage: SUBPAGE_CUTOUT_URLS.about,
    cutoutAlt: 'Vihara Pahasara — Student & Freelance Developer cutout',
    taglinePrefix: 'Always exploring new ideas and turning them into ',
    taglineHighlight: 'real projects.',
    stats: '4+ PROJECTS | 2025+ FREELANCE',
    stripTitle: 'Tech Stack',
  },
  'mobile-web': {
    labelBold: 'Mobile &',
    labelThin: 'Web Dev',
    giantTitle: 'MOBILE & WEB',
    cutoutImage: SUBPAGE_CUTOUT_URLS['mobile-web'],
    cutoutAlt: 'Vihara Pahasara — Mobile & Web Developer cutout',
    taglinePrefix: 'Mobile, web, and whatever’s ',
    taglineHighlight: 'next.',
    stats: 'FLUTTER APPS | RESPONSIVE WEB',
    stripTitle: 'Tech Stack',
  },
  uiux: {
    labelBold: 'UI &',
    labelThin: 'UX',
    giantTitle: 'UI & UX',
    cutoutImage: SUBPAGE_CUTOUT_URLS.uiux,
    cutoutAlt: 'Vihara Pahasara — UI & UX Designer cutout',
    taglinePrefix: 'Minimal UI. Smooth ',
    taglineHighlight: 'experiences.',
    stats: 'UI DESIGN | USER EXPERIENCE',
    stripTitle: 'Tools',
  },
  ml: {
    labelBold: 'ML &',
    labelThin: 'Data',
    giantTitle: 'ML & DATA',
    cutoutImage: SUBPAGE_CUTOUT_URLS.ml,
    cutoutAlt: 'Vihara Pahasara with analytics tablet cutout',
    taglinePrefix: 'Exploring how data and machine learning solve real ',
    taglineHighlight: 'problems.',
    stats: 'PYTHON | DATA ANALYSIS | SCIKIT-LEARN',
    stripTitle: 'Tools',
  },
};

/* -------------------------------------------------------------------------- */
/*  5. ABOUT ME — WORK EXPERIENCE                                             */
/*  Tip: Copy any { role, period, bullets } block below to add a new role!    */
/* -------------------------------------------------------------------------- */

export const EXPERIENCES: ExperienceItem[] = [
    {
    role: 'Freelance Mobile & Web Developer',
    period: '2026 – Present',
    bullets: [
      'Built and deployed responsive client websites—including BLUEPRINT Studio (inblueprintstudio.com)—using React, Vite, and AI-assisted development workflows.',
      'Developed cross-platform mobile applications with Flutter & Dart, including DailyFlow (a note-taking and to-do app featuring Hive local storage, go_router, and a custom UI).',
      'Designed clean, minimalist interfaces across mobile and web, focusing on usability and smooth light/dark mode experiences.',
    ],
  },
  {
    role: 'Machine Learning & Data Science (Learning & Practice)',
    period: '2026 – Present',
    bullets: [
      'Pursuing the Certified Machine Learning Engineer 3.0 program (Noob Dev) to build a strong foundation in ML and AI.',
      'Practicing data preprocessing, categorical encoding, train-test splitting, and feature scaling in Python and Google Colab using Pandas, NumPy, and Scikit-Learn.',
      'Working through real-world classification workflows, such as the Bank Customer Churn Prediction project.',
    ],
  },

  /* --- COPY TEMPLATE TO ADD NEW EXPERIENCE ---
  {
    role: 'Your New Job / Internship Role',
    period: '2026 – Present',
    bullets: [
      'First key achievement or responsibility.',
      'Second key achievement or technology used.',
    ],
  },
  */
];

/** Extra workflow card inside the Work Experience folder */
export const ABOUT_WORKFLOW_CARD = {
  badge: '03 · WORKFLOW',
  title: 'Project Delivery & Tooling',
  bullets: [
    'Version-controlled repositories on GitHub paired with automated Python asset workflows and Netlify web deployments.',
    'End-to-end execution from interface wireframes and Flutter widgets to local Hive NoSQL persistence.',
  ],
};

/* -------------------------------------------------------------------------- */
/*  6. ABOUT ME — EDUCATION & CERTIFICATIONS                                  */
/*  Tip: Copy any { institution, program, period, status } block to add more! */
/* -------------------------------------------------------------------------- */

export const EDUCATION: EducationItem[] = [
  {
    institution: 'DP Education IT Campus',
    program: 'Completed Python Programming Course & Ongoing Flutter Mobile App Development Studies',
    period: '2025 – Present',
    status: 'Python Certified | Flutter Ongoing',
  },
  {
    institution: 'Noob Dev',
    program: 'Certified Machine Learning Engineer 3.0',
    period: '2026 – Present',
    status: 'In Progress',
  },
  {
    institution: 'Aquinas College of Higher Studies',
    program: 'Diploma in English',
    period: '2026 – Present',
    status: 'In Progress',
  },
  {
    institution: 'Nalanda College',
    program: 'G.C.E. Advanced Level (2026) — Physical Science Stream',
    period: '2024 – 2026',
    status: 'Physical Science',
  },
  /* --- COPY TEMPLATE TO ADD NEW EDUCATION / CERTIFICATE ---
  {
    institution: 'Institute or University Name',
    program: 'Degree / Diploma / Certificate Name',
    period: '2026 – 2027',
    status: 'Completed',
  },
  */
];

/* -------------------------------------------------------------------------- */
/*  7. ABOUT ME — TECHNICAL SKILLS                                            */
/*  Tip: Add items to any group array, or copy a { group, items } block!      */
/* -------------------------------------------------------------------------- */

export const SKILL_GROUPS: SkillGroup[] = [
   {
    group: 'Mobile Development',
    items: ['Flutter & Dart', 'Provider', 'Hive & Isar', 'go_router'],
  },

  {
    group: 'Programming & Machine Learning',
    items: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn'],
  },
  {
    group: 'Database & Developer Tools',
    items: ['Firebase', 'Git', 'GitHub', 'Google Colab', 'VS Code'],
  },
   {
    group: 'Web & Core Engineering',
    items: ['React & Vite', 'Tailwind CSS', 'HTML & CSS', 'Google AI Studio'],
  },

  /* --- COPY TEMPLATE TO ADD A NEW SKILL GROUP ---
  {
    group: 'Cloud & Backend',
    items: ['Firebase', 'REST APIs', 'Docker'],
  },
  */
];

/* -------------------------------------------------------------------------- */
/*  8. PORTFOLIO PROJECTS (Mobile & Web / UI & UX / ML & Data)                */
/*                                                                            */
/*  HOW TO ADD A NEW PROJECT:                                                 */
/*  1. Copy the template at the bottom of PROJECTS and paste it in the array. */
/*  2. Set `category` to match the page you want it to appear on:             */
/*       - 'mobile-web'  -> Mobile & Web Dev page                             */
/*       - 'uiux'        -> UI & UX page                                      */
/*       - 'ml'          -> ML & Data page                                    */
/*  3. Buttons appear automatically based on the links you include:           */
/*       - liveUrl      -> "Visit Website" button                             */
/*       - downloadUrl  -> "Download App" button                              */
/*       - repoUrl      -> "GitHub" button                                    */
/*       - pdfUrl       -> "Read PDF" button (always shown)                   */
/*  4. Put your PDF in `public/assets/projects/your-file.pdf`                 */
/*     and your cover image in `public/assets/projects/your-cover.webp`       */
/* -------------------------------------------------------------------------- */

export const PROJECTS: ProjectItem[] = [
  // ==================== MOBILE & WEB DEV PROJECTS ====================
  {
  id: 'daily-flow',
  title: 'DailyFlow',
  category: 'mobile-web',
  kind: 'app',
  kindLabel: 'MOBILE APP',
  stack: ['Flutter', 'Dart', 'Hive', 'Provider', 'GitHub'],
  year: '2026',
  accent: '#2D6A4F',
  repoUrl: 'https://github.com/Viharapahasara/DailyFlow',
  downloadUrl: 'https://github.com/Viharapahasara/DailyFlow/releases',
  pdfUrl: '/assets/projects/daily-flow.pdf',
  coverImage: notesSphereCover,
  visualType:  'notes-sphere',
  summary:
    'A sleek, offline-first note-taking and daily task management mobile app built with Flutter and Hive, featuring categorized notes, real-time search, progress tracking, and a Forest & Sage Green dual Light/Dark UI.',
},
 /* {
    id: 'blueprint-studio',
    title: 'BLUEPRINT Studio',
    category: 'mobile-web',
    kind: 'website',
    kindLabel: 'COLLABORATION',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'SEO', 'GEO'],
    year: '2026',
    accent: '#2563EB',
    liveUrl: 'https://inblueprintstudio.com',
    pdfUrl: 'https://drive.google.com/file/d/1uWIkc2hVfRlIRsa2U6oG-p4D7h8wGfX0/view?usp=drive_link',
    coverImage: 'https://drive.google.com/file/d/1fAfDgWJPPOXsko8XyT5CUcwj29Z8vJOZ/view?usp=drive_link',
    summary:
      'Responsive, SEO- and GEO-optimized website built in a private collaboration for Colombo creative studio BLUEPRINT Studio, featuring a midnight-navy dark theme, interactive media archive, and direct lead-generation flow.',
  },*/

  

  // ==================== UI & UX PROJECTS (Dedicated Card -> Detail Grid + PDF Page) ====================
    {
    id: 'uiux-mobile-systems',
    title: 'Mobile UI & Flow Architecture',
    category: 'uiux',
    kind: 'uiux',
    kindLabel: 'MOBILE UI / UX',
    stack: ['UI Design', 'Flutter UI', 'User Flows', 'Minimalist Layouts'],
    year: '2025 – Present',
    accent: '#18181B',
    repoUrl: 'https://github.com/Viharapahasara/DailyFlow',
    pdfUrl: '/assets/projects/uiux-mobile-systems.pdf',
    coverImage: uiuxMobileCover, // Or paste Google Drive link to `main.webp`
    // driveFolderUrl: 'https://drive.google.com/drive/folders/YOUR_PUBLIC_FOLDER_ID',
    galleryImages: [uiuxMobileCover, notesSphereCover, ],
    // galleryVideos: ['https://drive.google.com/file/d/YOUR_VIDEO_FILE_ID/view?usp=sharing'],
    visualType: 'uiux-mobile',
    summary:
      'Clean mobile interface layouts and intuitive user flows crafted for DailyFlow and Expenz, focusing on uncluttered navigation and smooth light/dark experiences.',
  },

  

  /* --- COPY TEMPLATE TO ADD A NEW UI & UX PROJECT WITH GOOGLE DRIVE ---
  {
    id: 'my-uiux-case-study',
    title: 'My UI/UX Case Study Title',
    category: 'uiux',
    kind: 'uiux',
    kindLabel: 'UI / UX DESIGN',
    stack: ['Figma', 'Design System', 'Prototype'],
    year: '2026',
    summary: 'Short description shown on the main UI/UX card.',

    // OPTION A (Easiest!): Paste ONE public Google Drive Folder link ("Anyone with the link").
    // Name your cover photo `main.webp` inside that folder — images, videos, and PDF auto-load!
    driveFolderUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID?usp=sharing',

    // OPTION B (Or paste individual Google Drive file links below):
    coverImage: 'https://drive.google.com/file/d/MAIN_WEBP_FILE_ID/view?usp=sharing',
    galleryImages: [
      'https://drive.google.com/file/d/SCREEN_2_FILE_ID/view?usp=sharing',
      'https://drive.google.com/file/d/SCREEN_3_FILE_ID/view?usp=sharing',
    ],
    galleryVideos: [
      'https://drive.google.com/file/d/DEMO_VIDEO_FILE_ID/view?usp=sharing',
    ],
    pdfUrl: 'https://drive.google.com/file/d/CASE_STUDY_PDF_FILE_ID/view?usp=sharing',
  },
  */

  // ==================== ML & DATA PROJECTS ====================
 /* {
    id: 'ml-preprocessing',
    title: 'Data Preprocessing Pipeline',
    category: 'ml',
    kind: 'ml',
    kindLabel: 'ML PIPELINE',
    stack: ['Python', 'Pandas', 'NumPy', 'Google Colab'],
    year: '2026',
    accent: '#FF5722',
    repoUrl: 'https://github.com/Viharapahasara',
    pdfUrl: '/assets/projects/ml-preprocessing.pdf',
    coverImage: mlPipelineCover,
    visualType: 'ml-preprocess',
    summary:
      'Structured exploratory data analysis and cleaning notebooks built in Google Colab using Pandas and NumPy.',
  },
  {
    id: 'ml-encoding-scaling',
    title: 'Encoding, Splitting & Scaling',
    category: 'ml',
    kind: 'ml',
    kindLabel: 'FEATURE ENGINEERING',
    stack: ['Scikit-Learn', 'Python', 'Pandas', 'Noob Dev'],
    year: '2026',
    accent: '#FB923C',
    repoUrl: 'https://github.com/Viharapahasara',
    pdfUrl: '/assets/projects/ml-encoding-scaling.pdf',
    coverVariant: 'ml-matrix',
    visualType: 'ml-encoding',
    summary:
      'End-to-end feature engineering workflow implementing categorical encoding, stratified train-test splitting, and feature scaling.',
  },*/

  /* --- COPY TEMPLATE TO ADD A NEW PROJECT ---
  {
    id: 'my-new-project',
    title: 'My New Project Title',
    category: 'mobile-web', // Choose: 'mobile-web' | 'uiux' | 'ml'
    kind: 'app',            // Choose: 'app' | 'website' | 'automation' | 'uiux' | 'ml'
    kindLabel: 'MOBILE APP',
    stack: ['Flutter', 'Firebase', 'Dart'],
    year: '2026',
    summary: 'Short description of what you built and the main problem it solves.',
    pdfUrl: '/assets/projects/my-new-project.pdf',       // Local PDF or Google Drive PDF link
    coverImage: 'https://drive.google.com/file/d/YOUR_IMAGE_FILE_ID/view?usp=sharing', // Local image or Google Drive image link
    // Include only the buttons you want to show:
    liveUrl: 'https://example.com',
    downloadUrl: 'https://github.com/Viharapahasara/my-new-project/releases',
    repoUrl: 'https://github.com/Viharapahasara/my-new-project',
  },
  */
];

/* -------------------------------------------------------------------------- */
/*  9. SEO, GEO, AEO & SOCIAL IDENTITY CONFIG                                 */
/* -------------------------------------------------------------------------- */

export interface SocialProfileLink {
  id: 'github' | 'whatsapp' | 'instagram' | 'tiktok' | 'linkedin' | 'facebook' | 'x' | 'youtube';
  label: string;
  url: string;
}

export function getSocialProfiles(): SocialProfileLink[] {
  const candidates: SocialProfileLink[] = [
    {id: 'github', label: 'GitHub', url: PROFILE.githubUrl},
    {id: 'instagram', label: 'Instagram', url: PROFILE.instagramUrl},
    {id: 'tiktok', label: 'TikTok', url: PROFILE.tiktokUrl},
    {id: 'whatsapp', label: 'WhatsApp', url: PROFILE.whatsappUrl},
    {id: 'linkedin', label: 'LinkedIn', url: PROFILE.linkedinUrl},
    {id: 'facebook', label: 'Facebook', url: PROFILE.facebookUrl},
    {id: 'x', label: 'X', url: PROFILE.xUrl},
    {id: 'youtube', label: 'YouTube', url: PROFILE.youtubeUrl},
  ];
  return candidates.filter((item) => Boolean(item.url && item.url.trim()));
}

export const SEO_CONFIG = {
  siteName: 'Vihara Pahasara',
  siteUrl: 'https://viharapahasara.xyz',
  defaultTitle: 'Vihara Pahasara — Student & Freelance Developer',
  defaultDescription:
    'Vihara Pahasara is a student & freelance developer in Colombo, Sri Lanka building Flutter apps, websites, UI/UX, and ML projects. View work & GitHub.',
  ogImagePath: PROFILE.avatarUrl,
  locale: 'en_LK',
  city: 'Colombo',
  region: 'LK-1',
  country: 'Sri Lanka',
  countryCode: 'LK',
  geoPosition: '6.9271;79.8612',
  icbm: '6.9271, 79.8612',
  keywords: [
    'Vihara Pahasara',
    'Student Developer Sri Lanka',
    'Freelance Developer Colombo',
    'Freelance Flutter Developer',
    'Mobile App Developer Sri Lanka',
    'Web Developer Colombo',
    'React & Vite Freelancer',
    'UI/UX Designer Sri Lanka',
    'Python & Machine Learning Student',
    'Notes Sphere',
    'DailyFlow',
  ],
  sectionMeta: {
    home: {
      title: 'Vihara Pahasara — Student & Freelance Developer',
      description:
        'Vihara Pahasara is a student & freelance developer in Colombo, Sri Lanka building Flutter apps, websites, UI/UX, and ML projects. View work & GitHub.',
    },
    about: {
      title: 'About Vihara Pahasara — Student & Freelancer',
      description:
        'Learn about Vihara Pahasara, a student & freelance developer at Nalanda College & DP Education IT Campus building mobile, web, and ML projects.',
    },
    'mobile-web': {
      title: 'Mobile & Web Projects — Vihara Pahasara',
      description:
        'Explore Flutter mobile apps and responsive React websites by Vihara Pahasara, student & freelance developer in Colombo, Sri Lanka.',
    },
    uiux: {
      title: 'UI & UX Design Work — Vihara Pahasara',
      description:
        'Minimalist mobile UI layouts, user flows, and dark/light design systems crafted by Vihara Pahasara for apps like DailyFlow and Expenz.',
    },
    ml: {
      title: 'ML & Data Projects — Vihara Pahasara',
      description:
        'Python, NumPy, Pandas, and Scikit-Learn machine learning workflows and data science studies by student developer Vihara Pahasara.',
    },
  } satisfies Record<PortfolioSection, {title: string; description: string}>,
  faqs: [
    {
      question: 'Who is Vihara Pahasara?',
      answer:
        'Vihara Pahasara is a student and freelance software developer based in Colombo, Sri Lanka. He builds cross-platform mobile apps with Flutter and Dart, responsive websites with React and Vite, clean UI/UX interfaces, and Python machine learning workflows.',
    },
    {
      question: 'What freelance services does Vihara Pahasara offer?',
      answer:
        'Vihara Pahasara offers freelance Flutter & Dart mobile app development, responsive website development (React, Vite, Tailwind CSS, HTML/CSS), UI/UX interface craft, and Python automation/data preprocessing scripts.',
    },
    {
      question: 'Where is Vihara Pahasara studying?',
      answer:
        'He is an A/L Physical Science student at Nalanda College (2024–2026), completed Python and studies Flutter at DP Education IT Campus, is enrolled in Certified Machine Learning Engineer 3.0 at Noob Dev, and studies Diploma in English at Aquinas College of Higher Studies.',
    },
    {
      question: 'How can I contact or follow Vihara Pahasara?',
      answer:
        'You can reach Vihara Pahasara via email at hmviharapahasara@gmail.com, phone/WhatsApp at +94 78 160 2996, GitHub at github.com/Viharapahasara, Instagram at @viharapahasara, or TikTok at @viharapahasara.',
    },
    {
      question: 'What notable projects has Vihara Pahasara built?',
      answer:
        'Key projects include DailyFlow (an offline-first Flutter & Hive note-taking and daily task management app), BLUEPRINT Studio (an SEO- and GEO-optimized website built for a Colombo creative studio at inblueprintstudio.com), Mobile UI & Flow Architecture, and Scikit-Learn ML classification practice workflows.',
    },
  ],
};

