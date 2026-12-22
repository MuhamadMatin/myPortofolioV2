export interface TechItem {
  name: string;
  icon: string;
  colorClass: string;
}

export type SeoImageVariant = "landscape" | "square" | "portrait";

export interface SeoImageItem {
  url: string;
  secureUrl: string;
  type: "image/jpeg";
  width: number;
  height: number;
  alt: string;
}

export interface NavItem {
  id: string;
  href: string;
  mobileLabel: string;
  desktopLabel: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  stack: TechItem[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  status: string;
  category: string;
  summary: string;
  image: string;
  stack: TechItem[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  vocational: string;
  summary: string;
  stack: TechItem[];
}

export interface AchievementItem {
  slug: string;
  badge: string;
  highlight: string;
  position?: string;
  category?: string;
  title: string;
  credential: string;
  organizer: string;
  period: string;
  image: string;
  credentialUrl?: string;
}

const techCatalog = {
  nuxt: {
    name: "Nuxt",
    icon: "simple-icons:nuxtdotjs",
    colorClass: "text-emerald-500",
  },
  vue: {
    name: "Vue.js",
    icon: "simple-icons:vuedotjs",
    colorClass: "text-emerald-500",
  },
  prisma: {
    name: "Prisma",
    icon: "simple-icons:prisma",
    colorClass: "text-teal-600 dark:text-teal-400",
  },
  betterAuth: {
    name: "Better Auth",
    icon: "lucide:shield-check",
    colorClass: "text-sky-600 dark:text-sky-400",
  },
  polar: {
    name: "Polar",
    icon: "lucide:credit-card",
    colorClass: "text-sky-600 dark:text-sky-400",
  },
  sqlite: {
    name: "SQLite",
    icon: "simple-icons:sqlite",
    colorClass: "text-sky-600 dark:text-sky-400",
  },
  turso: {
    name: "Turso",
    icon: "simple-icons:turso",
    colorClass: "text-teal-500",
  },
  tailwind: {
    name: "Tailwind CSS",
    icon: "simple-icons:tailwindcss",
    colorClass: "text-sky-500",
  },
  laravel: {
    name: "Laravel",
    icon: "simple-icons:laravel",
    colorClass: "text-red-500",
  },
  livewire: {
    name: "Livewire",
    icon: "simple-icons:livewire",
    colorClass: "text-pink-500",
  },
  jquery: {
    name: "jQuery",
    icon: "simple-icons:jquery",
    colorClass: "text-blue-500",
  },
  dbeaver: {
    name: "DBeaver",
    icon: "simple-icons:dbeaver",
    colorClass: "text-amber-700 dark:text-amber-400",
  },
  mysql: {
    name: "MySQL",
    icon: "simple-icons:mysql",
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  cpanel: {
    name: "cPanel",
    icon: "simple-icons:cpanel",
    colorClass: "text-orange-500",
  },
  html: {
    name: "HTML",
    icon: "simple-icons:html5",
    colorClass: "text-orange-500",
  },
  css: { name: "CSS", icon: "simple-icons:css3", colorClass: "text-blue-500" },
  javascript: {
    name: "JavaScript",
    icon: "simple-icons:javascript",
    colorClass: "text-amber-500",
  },
  typescript: {
    name: "TypeScript",
    icon: "simple-icons:typescript",
    colorClass: "text-blue-500",
  },
  php: { name: "PHP", icon: "simple-icons:php", colorClass: "text-indigo-500" },
  git: { name: "Git", icon: "simple-icons:git", colorClass: "text-orange-600" },
  bootstrap: {
    name: "Bootstrap",
    icon: "simple-icons:bootstrap",
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  gitlab: {
    name: "GitLab",
    icon: "simple-icons:gitlab",
    colorClass: "text-orange-500",
  },
  github: {
    name: "GitHub",
    icon: "simple-icons:github",
    colorClass: "text-neutral-900 dark:text-neutral-50",
  },
  go: { name: "Go", icon: "simple-icons:go", colorClass: "text-cyan-500" },
  java: {
    name: "Java",
    icon: "devicon-plain:java",
    colorClass: "text-orange-600 dark:text-orange-400",
  },
  flutter: {
    name: "Flutter",
    icon: "simple-icons:flutter",
    colorClass: "text-sky-500",
  },
} satisfies Record<string, TechItem>;

const siteUrl = "https://muhamadmatin.my.id";
const assetsUrl = "https://assets.muhamadmatin.my.id";

export const siteSeoImageMap: Record<SeoImageVariant, SeoImageItem> = {
  landscape: {
    url: `${siteUrl}/images/meta/og-landscape.jpg`,
    secureUrl: `${siteUrl}/images/meta/og-landscape.jpg`,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "Preview card for Muhamad Matin, Laravel & Full-Stack Web Developer, with a wireframe layout graphic and muhamadmatin.my.id.",
  },
  square: {
    url: `${siteUrl}/images/meta/og-square.jpg`,
    secureUrl: `${siteUrl}/images/meta/og-square.jpg`,
    type: "image/jpeg",
    width: 1080,
    height: 1080,
    alt: "Square dark grid card for Matin, Laravel & Full-Stack Web Developer, with muhamadmatin.my.id and LinkedIn and GitHub handles.",
  },
  portrait: {
    url: `${siteUrl}/images/meta/og-portrait.jpg`,
    secureUrl: `${siteUrl}/images/meta/og-portrait.jpg`,
    type: "image/jpeg",
    width: 768,
    height: 1376,
    alt: "Vertical dark grid card for Muhamad Matin, Laravel & Full-Stack Web Developer, with muhamadmatin.my.id.",
  },
};

export const siteSeoImages: SeoImageItem[] = Object.values(siteSeoImageMap);

export const siteProfile = {
  brand: "muhamadmatin",
  domain: "muhamadmatin.my.id",
  siteUrl,
  nickname: "Matin",
  headlinePrimary: "Hi all👋",
  headlineMuted: "Call me Matin",
  aboutParagraphs: [
    "An Informatics student at Telkom University Surabaya and a Laravel & full-stack web developer. Over the past year, I have worked on both front-end and back-end systems with Laravel, Livewire, Vue.js, Nuxt, Tailwind CSS, and MySQL.",
    "Most of what I know comes from debugging real systems, learning from mistakes, and talking through business problems with teams and users. Keeping interfaces clear for the people who use them every day matters to me, whether on a solo build or alongside other engineers.",
  ],
  ctaLabel: "Let's connect with me 🤝",
  email: "hello@muhamadmatin.my.id",
  copyrightYear: "2026",
  ogImage: siteSeoImageMap.landscape.url,
  ogImageSquare: siteSeoImageMap.square.url,
  ogImageMobile: siteSeoImageMap.portrait.url,
  ogImageAlt: siteSeoImageMap.landscape.alt,
  chipVideoPath: `${assetsUrl}/video/chip.webm`,
  chipGifFallbackPath: `${assetsUrl}/video/chip-unscreen.gif`,
};

export const navItems: NavItem[] = [
  {
    id: "home",
    href: "/#home",
    mobileLabel: "Home",
    desktopLabel: "Home",
    icon: "lucide:home",
  },
  {
    id: "experience",
    href: "/#experience",
    mobileLabel: "Exp",
    desktopLabel: "Experience",
    icon: "lucide:briefcase",
  },
  {
    id: "education",
    href: "/#education",
    mobileLabel: "Edu",
    desktopLabel: "Education",
    icon: "lucide:graduation-cap",
  },
  {
    id: "projects",
    href: "/#projects",
    mobileLabel: "Proj",
    desktopLabel: "Projects",
    icon: "lucide:folder-open",
  },
  {
    id: "achievements",
    href: "/#achievements",
    mobileLabel: "Cert",
    desktopLabel: "Achievements",
    icon: "lucide:award",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/MuhamadMatin",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/muhamadmatin",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:hello@muhamadmatin.my.id",
    external: false,
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Jan 2026 – Now",
    role: "Part-time Web Programmer",
    company: "PT Digital Solusi Master",
    summary:
      "After wrapping up my internship here, I stayed on part-time to maintain internal Laravel and jQuery systems. Most weeks go into shipping new features, tracking down production bugs, and keeping MySQL databases healthy for active clients.",
    stack: [
      techCatalog.laravel,
      techCatalog.jquery,
      techCatalog.bootstrap,
      techCatalog.mysql,
      techCatalog.dbeaver,
      techCatalog.gitlab,
    ],
  },
  {
    period: "Nov 2024 – Apr 2025",
    role: "Internship Web Developer",
    company: "PT Digital Solusi Master",
    summary:
      "Alongside the engineering team, I built internal web apps with Laravel, jQuery, and Bootstrap. My tasks ranged from writing new features and designing MySQL schemas to addressing feedback in GitLab code reviews before each release.",
    stack: [
      techCatalog.laravel,
      techCatalog.jquery,
      techCatalog.bootstrap,
      techCatalog.mysql,
      techCatalog.dbeaver,
      techCatalog.gitlab,
    ],
  },
  {
    period: "Jul 2024 – Nov 2024",
    role: "Full Stack Developer",
    company: "Samagaha Creative Digital",
    summary:
      "Built client web applications with Laravel and Tailwind CSS under the team's coding and documentation standards. Before handoff, every feature went through end-to-end testing and UI checks against what the client asked for.",
    stack: [
      techCatalog.laravel,
      techCatalog.tailwind,
      techCatalog.mysql,
      techCatalog.dbeaver,
      techCatalog.github,
    ],
  },
  {
    period: "Jan 2023 – Apr 2023",
    role: "Internship Front-End Developer",
    company: "PT Redbuzz Mediatama",
    summary:
      "My first production team role, working on responsive pages with Vue.js, Nuxt.js, jQuery, and Bootstrap. The work focused on DOM behavior, event handling, and making sure layouts held up on both desktop and mobile screens.",
    stack: [
      techCatalog.html,
      techCatalog.css,
      techCatalog.javascript,
      techCatalog.jquery,
      techCatalog.bootstrap,
      techCatalog.vue,
      techCatalog.nuxt,
      techCatalog.gitlab,
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "nuxtsaas",
    title: "NuxtSaAS",
    status: "Finished",
    category: "AI SAAS BOILERPLATE",
    summary:
      "A Nuxt 4 starter template for launching AI SaaS products without rebuilding the core plumbing. It includes Google Gemini tools, Polar subscriptions with freemium usage limits, Better Auth, Cloudinary image uploads, and a Turso database with Prisma.",
    image: `${assetsUrl}/projects/nuxt-saas.webp`,
    stack: [
      techCatalog.nuxt,
      techCatalog.prisma,
      techCatalog.betterAuth,
      techCatalog.polar,
      techCatalog.sqlite,
      techCatalog.turso,
      techCatalog.tailwind,
    ],
    demoUrl: "https://nuxtsaas.netlify.app",
    repoUrl: "https://github.com/MuhamadMatin/nuxtSaas",
  },
  {
    slug: "diservisin",
    title: "Diservisin",
    status: "Finished",
    category: "OPERATIONS & INVENTORY",
    summary:
      "Mobile phone repair counters used to track service jobs on paper. Diservisin moves inventory and repair records online, currently supporting 3 counters with plans to expand to 17+ branches.",
    image: `${assetsUrl}/projects/diservisin.webp`,
    stack: [
      techCatalog.laravel,
      techCatalog.jquery,
      techCatalog.dbeaver,
      techCatalog.mysql,
      techCatalog.tailwind,
      techCatalog.cpanel,
    ],
  },
  {
    slug: "cal-count",
    title: "Cal-Count",
    status: "Finished",
    category: "INTERACTIVE MATH",
    summary:
      "Turns static calculus presentation slides into live graphs in the browser. Students can change variables on the fly and watch functions respond in real time during coursework.",
    image: `${assetsUrl}/projects/calculus.webp`,
    stack: [techCatalog.html, techCatalog.javascript, techCatalog.tailwind],
    demoUrl: "https://muhamadmatin.github.io/calculus",
    repoUrl: "https://github.com/MuhamadMatin/calculus",
  },
  {
    slug: "recipe-science",
    title: "Recipe Science",
    status: "Finished",
    category: "DIGITAL READING",
    summary:
      "A digital book catalog built with Laravel, Livewire, and MySQL to make browsing and reading simpler online. Livewire keeps search and page updates quick without full page reloads.",
    image: `${assetsUrl}/projects/science.webp`,
    stack: [
      techCatalog.laravel,
      techCatalog.livewire,
      techCatalog.dbeaver,
      techCatalog.mysql,
      techCatalog.tailwind,
    ],
    repoUrl: "https://github.com/MuhamadMatin/laravelBooks",
  },
  {
    slug: "online-exam-laravel-11",
    title: "Online Exam Laravel 11",
    status: "Finished",
    category: "EDUTECH CBT",
    summary:
      "Built with Laravel 11 and MySQL during the Build With Angga (BWA) curriculum. Admins manage question banks while students take timed exams and check their scores right away.",
    image: `${assetsUrl}/projects/exam.webp`,
    stack: [
      techCatalog.laravel,
      techCatalog.dbeaver,
      techCatalog.mysql,
      techCatalog.tailwind,
    ],
    repoUrl: "https://github.com/MuhamadMatin/BWAexamLaravel",
  },
  {
    slug: "online-courses-laravel-11",
    title: "Online Courses Laravel 11",
    status: "Finished",
    category: "EDUTECH LMS",
    summary:
      "Course creation, student enrollment, and step-by-step lesson progress in one Laravel 11 app. Built with MySQL as part of the Build With Angga (BWA) curriculum.",
    image: `${assetsUrl}/projects/course.webp`,
    stack: [
      techCatalog.laravel,
      techCatalog.dbeaver,
      techCatalog.mysql,
      techCatalog.tailwind,
    ],
    repoUrl: "https://github.com/MuhamadMatin/BWAcourseLaravel",
  },
  {
    slug: "remake-image-search",
    title: "Remake Image Search",
    status: "Finished",
    category: "WEB APPLICATION",
    summary:
      "Rebuilt my earlier photo search tool in Nuxt with the Pexels API. Nuxt Image, Google Fonts, and Nuxt Security keep high-resolution photos lazy-loaded without slowing the page.",
    image: `${assetsUrl}/projects/image-remake.webp`,
    stack: [techCatalog.nuxt, techCatalog.tailwind],
    demoUrl: "https://imagenuxt.netlify.app",
    repoUrl: "https://github.com/MuhamadMatin/imageNuxt",
  },
  {
    slug: "nuxt-blog",
    title: "Nuxt Blog",
    status: "Finished",
    category: "CONTENT PLATFORM",
    summary:
      "Markdown blogging built on Nuxt Content to practice structuring posts with .md, .yml, and .json files. Readers can filter by category or search across full article text.",
    image: `${assetsUrl}/projects/blog.webp`,
    stack: [techCatalog.nuxt, techCatalog.tailwind],
    demoUrl: "https://blogwithnuxt.netlify.app",
    repoUrl: "https://github.com/MuhamadMatin/learnNuxtBlog",
  },
  {
    slug: "nuxt-weather",
    title: "Nuxt Weather",
    status: "Finished",
    category: "DASHBOARD",
    summary:
      "A small Nuxt dashboard that pulls current weather forecasts by city from a live weather API. Enter a city name to see temperature, sky conditions, and location details.",
    image: `${assetsUrl}/projects/weather.webp`,
    stack: [techCatalog.nuxt, techCatalog.tailwind],
    demoUrl: "https://weathernwithuxt.netlify.app",
    repoUrl: "https://github.com/MuhamadMatin/weatherNuxt",
  },
  {
    slug: "typing-game",
    title: "Typing Game",
    status: "Finished",
    category: "INTERACTIVE WEB",
    summary:
      "Tests typing speed straight in the browser with plain HTML, CSS, and JavaScript. Random words feed onto the screen while WPM and accuracy update as you type.",
    image: `${assetsUrl}/projects/typing.webp`,
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/TypingText",
    repoUrl: "https://github.com/MuhamadMatin/TypingText",
  },
  {
    slug: "image-search-unsplash",
    title: "Image Search With Unsplash API",
    status: "Finished",
    category: "MEDIA DISCOVERY",
    summary:
      "Connects to the Unsplash API using plain HTML, CSS, and JavaScript. Type a keyword to pull matching photos or browse collections in a simple grid.",
    image: `${assetsUrl}/projects/image.webp`,
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/ImageSearch",
    repoUrl: "https://github.com/MuhamadMatin/ImageSearch",
  },
  {
    slug: "color-generate",
    title: "Color Generate",
    status: "Finished",
    category: "CREATIVE UTILITY",
    summary:
      "Generates random color palettes in the browser using HTML, CSS, and JavaScript. You can preview combinations and copy hex codes with one click.",
    image: `${assetsUrl}/projects/color.webp`,
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/colorGenerate",
    repoUrl: "https://github.com/MuhamadMatin/colorGenerate",
  },
  {
    slug: "code-editor",
    title: "Code Editor",
    status: "Finished",
    category: "DEVELOPER TOOL",
    summary:
      "A live HTML, CSS, and JavaScript playground that runs straight in the browser with no setup. Changes appear immediately in a side-by-side preview panel.",
    image: `${assetsUrl}/projects/code.webp`,
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/CodeEditor",
    repoUrl: "https://github.com/MuhamadMatin/CodeEditor",
  },
  {
    slug: "qr-generate",
    title: "QR Generate",
    status: "Finished",
    category: "WEB UTILITY",
    summary:
      "Converts any text or URL into a scannable QR code through the goqr.me API. Built with plain HTML, CSS, and JavaScript, with instant image download.",
    image: `${assetsUrl}/projects/qr.webp`,
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/GenerateQR",
    repoUrl: "https://github.com/MuhamadMatin/GenerateQR",
  },
];

export const educations: EducationItem[] = [
  {
    period: "Sep 2025 – Now",
    institution: "Telkom University Surabaya",
    degree: "B.S. Student in",
    vocational: "Informatics",
    summary:
      "Currently studying for a bachelor's degree in Informatics and bringing habits from previous internships into campus projects. Outside core classes in algorithms and system design, I spend spare time learning backend development with Go.",
    stack: [techCatalog.go],
  },
  {
    period: "Jun 2021 – Jun 2024",
    institution: "SMK 17 Agustus 1945 Surabaya",
    degree: "Vocational High School,",
    vocational: "Software Engineering",
    summary:
      "Three years of vocational training in Software Engineering centered on web and mobile apps. School projects introduced me to PHP, Java, JavaScript, Laravel, and Flutter, alongside local programming seminars and competitions.",
    stack: [
      techCatalog.html,
      techCatalog.css,
      techCatalog.javascript,
      techCatalog.php,
      techCatalog.laravel,
      techCatalog.java,
      techCatalog.flutter,
      techCatalog.mysql,
      techCatalog.github,
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    slug: "seed-microgrant-award-2025",
    badge: "ACHIEVEMENT",
    highlight: "3rd Place",
    position: "3rd Place",
    category: "Product & Manufacturing Innovation",
    title: "Seed Microgrant Award 2025",
    credential: "2428/LIT01/TUKS/2025",
    organizer: "Telkom University Surabaya",
    period: "Des 2025",
    image: `${assetsUrl}/achievements/IndoDev.webp`,
    credentialUrl:
      "https://drive.google.com/file/d/1153-OxCFVGCq-TQjblNr-aY5YrQejXDR/view?usp=sharing",
  },
  {
    slug: "dicoding-pemrograman-python",
    badge: "CERTIFICATION",
    highlight: "Python",
    title: "Memulai Pemrograman dengan Python",
    credential: "1RXY26K5MXVM",
    organizer: "Dicoding",
    period: "Okt 2024 – Okt 2027",
    image: `${assetsUrl}/achievements/phyton.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/1RXY26K5MXVM",
  },
  {
    slug: "hackerrank-problem-solving-basic",
    badge: "CERTIFICATION",
    highlight: "Problem Solving",
    title: "Problem Solving (Basic)",
    credential: "1ED5CE727AFE",
    organizer: "HackerRank",
    period: "Okt 2024",
    image: `${assetsUrl}/achievements/problem_solving.webp`,
    credentialUrl:
      "https://www.hackerrank.com/certificates/iframe/1ed5ce727afe",
  },
  {
    slug: "dicoding-dasar-data-science",
    badge: "CERTIFICATION",
    highlight: "Data Science",
    title: "Belajar Dasar Data Science",
    credential: "4EXG7E7EEPRL",
    organizer: "Dicoding",
    period: "Sep 2024 – Sep 2027",
    image: `${assetsUrl}/achievements/data_science.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/4EXG7E7EEPRL",
  },
  {
    slug: "dicoding-dasar-sql",
    badge: "CERTIFICATION",
    highlight: "SQL",
    title: "Belajar Dasar Structured Query Language (SQL)",
    credential: "GRX54N7K3P0M",
    organizer: "Dicoding",
    period: "Sep 2024 – Sep 2027",
    image: `${assetsUrl}/achievements/sql.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/GRX54N7K3P0M",
  },
  {
    slug: "bwa-ujian-online-cbt",
    badge: "CERTIFICATION",
    highlight: "Full-Stack CBT",
    title: "Full-Stack Web Development: Bikin Projek Ujian Online CBT",
    credential: "yc9v9inbwZ",
    organizer: "BuildWithAngga",
    period: "Sep 2024",
    image: `${assetsUrl}/achievements/cbt.webp`,
  },
  {
    slug: "bwa-laravel-11-online-course",
    badge: "CERTIFICATION",
    highlight: "Laravel 11 LMS",
    title: "Laravel 11, Breeze, Spatie: Bikin Web Platform Online Course",
    credential: "We0axe6tcu",
    organizer: "BuildWithAngga",
    period: "Sep 2024",
    image: `${assetsUrl}/achievements/course.webp`,
  },
  {
    slug: "codepolitan-auth-express",
    badge: "CERTIFICATION",
    highlight: "Express Auth",
    title: "Konsep AUTH dan implementasi di Express",
    credential: "73ZTSRL",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/expressauth.webp`,
    credentialUrl: "https://codepolitan.com/c/HDH1S8L",
  },
  {
    slug: "codepolitan-mongodb-express-mongoose",
    badge: "CERTIFICATION",
    highlight: "Mongoose",
    title: "Implementasi Relasi Database MongoDB di Express, Mongoose",
    credential: "C6DXHNW",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/mongoexpress.webp`,
    credentialUrl: "https://codepolitan.com/c/HDH1S8L",
  },
  {
    slug: "codepolitan-relasi-data-mongodb",
    badge: "CERTIFICATION",
    highlight: "MongoDB",
    title: "Belajar Relasi Data di MongoDB (Database Relationship)",
    credential: "C6DXHNW",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/relasimongo.webp`,
    credentialUrl: "https://codepolitan.com/c/OLKON7Z",
  },
  {
    slug: "codepolitan-mongodb-javascript",
    badge: "CERTIFICATION",
    highlight: "MongoDB JS",
    title: "Belajar Menggunakan MongoDB di JavaScript",
    credential: "C6DXHNW",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/jsmongo.webp`,
    credentialUrl: "https://codepolitan.com/c/YAUX6CC",
  },
  {
    slug: "codepolitan-belajar-mongodb",
    badge: "CERTIFICATION",
    highlight: "MongoDB",
    title: "Belajar MongoDB",
    credential: "C6DXHNW",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/mongo.webp`,
    credentialUrl: "https://codepolitan.com/c/C6DXHNW",
  },
  {
    slug: "gamelab-git-programmer-pemula",
    badge: "CERTIFICATION",
    highlight: "Git",
    title: "Belajar GIT Untuk Programmer Pemula",
    credential: "GL3453805332",
    organizer: "Gamelab Indonesia",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/git.webp`,
    credentialUrl: "https://gamelab.id/certificate/GL3453805332",
  },
  {
    slug: "codepolitan-restful-express",
    badge: "CERTIFICATION",
    highlight: "RESTful API",
    title: "Belajar RESTful dengan Express.js",
    credential: "PNFDGTU",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/restfull.webp`,
    credentialUrl: "https://codepolitan.com/c/PNFDGTU",
  },
  {
    slug: "codepolitan-dasar-express",
    badge: "CERTIFICATION",
    highlight: "Express.js",
    title: "Belajar Dasar Express.js",
    credential: "84CTEYF",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/express.webp`,
    credentialUrl: "https://codepolitan.com/c/84CTEYF",
  },
  {
    slug: "codepolitan-nodejs-npm",
    badge: "CERTIFICATION",
    highlight: "Node.js",
    title: "Belajar Dasar Node.js dan NPM",
    credential: "H2QTNAW",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/node.webp`,
    credentialUrl: "https://codepolitan.com/c/H2QTNAW",
  },
  {
    slug: "codepolitan-vuejs-3",
    badge: "CERTIFICATION",
    highlight: "Vue.js 3",
    title: "Belajar VueJS 3",
    credential: "1WENAIV",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/vue3.webp`,
    credentialUrl: "https://codepolitan.com/c/1WENAIV",
  },
  {
    slug: "codepolitan-ajax-web-api",
    badge: "CERTIFICATION",
    highlight: "AJAX & API",
    title: "Belajar AJAX dan Web API",
    credential: "PCZ3FB0",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: `${assetsUrl}/achievements/ajax.webp`,
    credentialUrl: "https://codepolitan.com/c/PCZ3FB0",
  },
  {
    slug: "codepolitan-javascript-dom",
    badge: "CERTIFICATION",
    highlight: "JS DOM",
    title: "Belajar JavaScript DOM",
    credential: "ZWTUJWV",
    organizer: "Codepolitan",
    period: "Mei 2024 – Mei 2027",
    image: `${assetsUrl}/achievements/jsdom.webp`,
    credentialUrl: "https://codepolitan.com/c/ZWTUJWV",
  },
  {
    slug: "codepolitan-javascript",
    badge: "CERTIFICATION",
    highlight: "JavaScript",
    title: "Belajar JavaScript",
    credential: "B9TTI3Z",
    organizer: "Codepolitan",
    period: "Mei 2024 – Mei 2027",
    image: `${assetsUrl}/achievements/js.webp`,
    credentialUrl: "https://codepolitan.com/c/B9TTI3Z",
  },
  {
    slug: "codepolitan-bootstrap",
    badge: "CERTIFICATION",
    highlight: "Bootstrap",
    title: "Belajar Bootstrap CSS Framework",
    credential: "K7OU1VU",
    organizer: "Codepolitan",
    period: "April 2024 – April 2027",
    image: `${assetsUrl}/achievements/bootstrap.webp`,
    credentialUrl: "https://codepolitan.com/c/K7OU1VU",
  },
  {
    slug: "codepolitan-dasar-css",
    badge: "CERTIFICATION",
    highlight: "CSS",
    title: "Belajar Dasar CSS",
    credential: "RFTABOX",
    organizer: "Codepolitan",
    period: "April 2024 – April 2027",
    image: `${assetsUrl}/achievements/css.webp`,
    credentialUrl: "https://codepolitan.com/c/RFTABOX",
  },
  {
    slug: "codepolitan-dasar-html",
    badge: "CERTIFICATION",
    highlight: "HTML",
    title: "Belajar Dasar HTML",
    credential: "KIE3AKG",
    organizer: "Codepolitan",
    period: "April 2024 – April 2027",
    image: `${assetsUrl}/achievements/html.webp`,
    credentialUrl: "https://codepolitan.com/c/KIE3AKG",
  },
  {
    slug: "alibaba-cloud-developer-clouder",
    badge: "CERTIFICATION",
    highlight: "Cloud",
    title: "Developer Clouder",
    credential: "ACCD0119700100008897",
    organizer: "Alibaba Cloud",
    period: "March 2024 – March 2027",
    image: `${assetsUrl}/achievements/developer_clouder.webp`,
  },
  {
    slug: "dicoding-visualisasi-data",
    badge: "CERTIFICATION",
    highlight: "Data Viz",
    title: "Belajar Dasar Visualisasi Data",
    credential: "JMZV12J5RXN9",
    organizer: "Dicoding",
    period: "September 2023 – September 2025",
    image: `${assetsUrl}/achievements/visualisasi_data.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/JMZV12J5RXN9",
  },
  {
    slug: "dicoding-programming-logic-101",
    badge: "CERTIFICATION",
    highlight: "Logic 101",
    title: "Pengenalan Ke Logika Pemrograman (Programming Logic 101)",
    credential: "0LZ0983QNZ65",
    organizer: "Dicoding",
    period: "August 2023 – August 2025",
    image: `${assetsUrl}/achievements/logic_101.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/0LZ0983QNZ65",
  },
  {
    slug: "dicoding-dasar-pengembang-software",
    badge: "CERTIFICATION",
    highlight: "Software Dev",
    title: "Memulai Dasar Pemrograman Untuk Menjadi Pengembang Software",
    credential: "MRZMQO0O3PYQ",
    organizer: "Dicoding",
    period: "July 2023 – July 2025",
    image: `${assetsUrl}/achievements/dasar_pengembangan_pemrograman.webp`,
    credentialUrl: "https://www.dicoding.com/certificates/MRZMQO0O3PYQ",
  },
];
