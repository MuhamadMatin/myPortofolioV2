export interface TechItem {
  name: string;
  icon: string;
  colorClass: string;
}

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

export const toAbsoluteUrl = (path: string): string =>
  path.startsWith("http") ? path : `${siteUrl}${path}`;

export const siteSeoImages: SeoImageItem[] = [
  {
    url: `${siteUrl}/images/meta/thumbnail_desktop.jpeg`,
    secureUrl: `${siteUrl}/images/meta/thumbnail_desktop.jpeg`,
    type: "image/jpeg",
    width: 1376,
    height: 768,
    alt: "Call me Matin — Laravel Developer & Fullstack Developer (muhamadmatin.my.id)",
  },
  {
    url: `${siteUrl}/images/meta/thumbnail_square.jpeg`,
    secureUrl: `${siteUrl}/images/meta/thumbnail_square.jpeg`,
    type: "image/jpeg",
    width: 1024,
    height: 1024,
    alt: "Matin — Laravel Developer & Fullstack Developer (muhamadmatin.my.id)",
  },
  {
    url: `${siteUrl}/images/meta/thumbnail_mobile.jpeg`,
    secureUrl: `${siteUrl}/images/meta/thumbnail_mobile.jpeg`,
    type: "image/jpeg",
    width: 768,
    height: 1376,
    alt: "Call me Matin — Fullstack Web Developer Portfolio (muhamadmatin.my.id)",
  },
];

export const siteProfile = {
  brand: "muhamadmatin",
  domain: "muhamadmatin.my.id",
  siteUrl,
  nickname: "Matin",
  headlinePrimary: "Hi all👋",
  headlineMuted: "Call me Matin",
  aboutParagraphs: [
    "Undergraduate informatics student at Telkom University Surabaya with a strong passion for learning and building meaningful websites. Over the past year, I've worked as both a Front-End and Back-End developer, which has helped me become confident in using technologies like Laravel, Livewire, VueJS, Nuxt, Tailwind CSS, and MySQL.",
    "My journey as a Full-Stack web developer has taught me that the best results often come from trial and error, curiosity, and a genuine drive to solve problems. I always prioritize user experience in everything I build. Whether I'm collaborating with a team or working independently, I aim to create work that's not just functional, but also meaningful and impactful for clients and users.",
  ],
  ctaLabel: "Let's connect with me 🤝",
  email: "hello@muhamadmatin.my.id",
  copyrightYear: "2026",
  ogImage: `${siteUrl}/images/meta/thumbnail_desktop.jpeg`,
  ogImageSquare: `${siteUrl}/images/meta/thumbnail_square.jpeg`,
  ogImageMobile: `${siteUrl}/images/meta/thumbnail_mobile.jpeg`,
  ogImageAlt:
    "Call me Matin — Laravel Developer & Fullstack Developer (muhamadmatin.my.id)",
  chipVideoPath: "/video/chip.webm",
  chipGifFallbackPath: "/video/chip-unscreen.gif",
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
    id: "projects",
    href: "/#projects",
    mobileLabel: "Proj",
    desktopLabel: "Projects",
    icon: "lucide:folder-open",
  },
  {
    id: "education",
    href: "/#education",
    mobileLabel: "Edu",
    desktopLabel: "Education",
    icon: "lucide:graduation-cap",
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
      "Continuing contributions as a part-time web programmer at PT Digital Solusi Master, building and maintaining internal web systems with Laravel and jQuery. Responsible for feature development, bug fixes, and database management, ensuring stable and performant delivery of ongoing client projects.",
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
      "Developed and maintained web-based systems using Laravel, jQuery, and Bootstrap as part of a collaborative engineering team. Contributed to feature implementation, database design with MySQL, and code reviews via GitLab, gaining hands-on experience in professional software delivery workflows within an enterprise IT environment.",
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
      "Built and delivered full-stack web solutions using Laravel and TailwindCSS, adhering to established coding standards and documentation practices. Conducted end-to-end testing to verify functionality and performance, while applying UI/UX principles to produce clean, user-centered interfaces that met client requirements.",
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
      "Built responsive front-end interfaces using Vue.js, Nuxt.js, jQuery, and Bootstrap as part of a production development team. Handled DOM manipulation, event-driven interactions, and cross-device layout implementation. Applied UI/UX best practices to ensure consistent, intuitive, and visually coherent user experiences across delivered projects.",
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
      "An AI and billing-ready Nuxt 4 SaaS boilerplate featuring Google Gemini tools, Polar subscriptions with freemium usage limits, Cloudinary processing, Better Auth, and an edge-ready Turso database via Prisma.",
    image: "/images/projects/nuxt-saas.webp",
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
      "A web-based inventory and service-record system replacing paper logs for mobile repair counters—actively serving 3 counters with a roadmap to scale across 17+ branches.",
    image: "/images/projects/diservisin.webp",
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
      "An interactive web tool that turns static calculus slides into live, real-time function graphs so students can explore variables and calculus concepts interactively.",
    image: "/images/projects/calculus.webp",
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
      "A Laravel and Livewire digital book platform designed to rekindle reading habits through a curated catalog, seamless reactive interactions, and a clean TailwindCSS reading interface.",
    image: "/images/projects/science.webp",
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
    category: "EDTECH · CBT",
    summary:
      "A full-featured online examination platform built with Laravel 11 as part of the Build With Angga (BWA) curriculum. It supports question management, timed assessments, and result tracking backed by a MySQL database and styled with TailwindCSS.",
    image: "/images/projects/exam.webp",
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
    category: "EDTECH · LMS",
    summary:
      "A comprehensive online learning platform built with Laravel 11 as part of the Build With Angga (BWA) curriculum. It covers course management, lesson progression, and student enrollment structured with a MySQL database and a responsive TailwindCSS interface.",
    image: "/images/projects/course.webp",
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
      "A rebuilt image search experience powered by the Pexels API, leveraging Nuxt modules including Nuxt Image, Nuxt Google Font, and Nuxt Security. It delivers a faster, more polished browsing experience with lazy-loaded high-quality photos and a modern UI.",
    image: "/images/projects/image-remake.webp",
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
      "A personal blog built with Nuxt Content, enabling markdown-driven posts with full-text search, category filtering, and a clean reading layout. It showcases content authoring with .md, .yml, and .json formats within the Nuxt.js ecosystem.",
    image: "/images/projects/blog.webp",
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
      "A lightweight weather dashboard built with Nuxt, providing real-time weather data by city. It fetches live forecasts from a weather API and displays temperature, conditions, and location details in a clean, responsive interface.",
    image: "/images/projects/weather.webp",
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
      "An interactive typing speed game built with vanilla HTML, CSS, and JavaScript. It challenges users to type randomly generated words as fast and accurately as possible, tracking WPM and accuracy in real time to sharpen keyboard skills.",
    image: "/images/projects/typing.webp",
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
      "A photo discovery app that integrates the Unsplash API to fetch and display a wide variety of high-quality images. Users can search by keyword and browse curated collections, all served through a minimal, focused interface built with HTML, CSS, and JavaScript.",
    image: "/images/projects/image.webp",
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
      "A color palette generator that creates harmonious color schemes on demand. Users can generate, preview, and copy hex color values instantly built as a lightweight creative utility with HTML, CSS, and JavaScript.",
    image: "/images/projects/color.webp",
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
      "A browser-based code editor that provides a live HTML/CSS/JavaScript playground no installation required. It offers an instant preview panel, making it a handy tool for quick prototyping and front-end experimentation.",
    image: "/images/projects/code.webp",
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
      "A QR code generator that converts any text or URL into a scannable QR image using the goqr.me API. Users can enter their input and instantly download the generated code built with plain HTML, CSS, and JavaScript.",
    image: "/images/projects/qr.webp",
    stack: [techCatalog.html, techCatalog.css, techCatalog.javascript],
    demoUrl: "https://muhamadmatin.github.io/GenerateQR",
    repoUrl: "https://github.com/MuhamadMatin/GenerateQR",
  },
];

export const educations: EducationItem[] = [
  {
    period: "Sep 2025 – Now",
    institution: "Telkom University Surabaya",
    degree: "Undergraduate student at TUS",
    vocational: "Informatics",
    summary:
      "Currently pursuing a Bachelor's degree in Informatics at Telkom University Surabaya, deepening my understanding of computer science fundamentals, software engineering principles, and modern development practices. Actively applying prior industry experience to academic projects while exploring new areas including algorithms, system design, and backend development with Go.",
    stack: [techCatalog.go],
  },
  {
    period: "Jun 2021 – Jun 2024",
    institution: "SMK 17 Agustus 1945 Surabaya",
    degree: "Graduate student at SMKTAG",
    vocational: "Software Engineering",
    summary:
      "Completed a three-year Software Engineering vocational program with a curriculum focused on building practical skills in application and web development. Gained hands-on experience with PHP, Java, JavaScript, Laravel, and Flutter, applying best practices to build efficient and maintainable projects. Participated in programming seminars and competitions that sharpened problem-solving skills through real-world case studies.",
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
    image: "/images/achivments/IndoDev.webp",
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
    image: "/images/achivments/phyton.webp",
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
    image: "/images/achivments/problem_solving.webp",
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
    image: "/images/achivments/data_science.webp",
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
    image: "/images/achivments/sql.webp",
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
    image: "/images/achivments/cbt.webp",
  },
  {
    slug: "bwa-laravel-11-online-course",
    badge: "CERTIFICATION",
    highlight: "Laravel 11 LMS",
    title: "Laravel 11, Breeze, Spatie: Bikin Web Platform Online Course",
    credential: "We0axe6tcu",
    organizer: "BuildWithAngga",
    period: "Sep 2024",
    image: "/images/achivments/course.webp",
  },
  {
    slug: "codepolitan-auth-express",
    badge: "CERTIFICATION",
    highlight: "Express Auth",
    title: "Konsep AUTH dan implementasi di Express",
    credential: "73ZTSRL",
    organizer: "Codepolitan",
    period: "Jun 2024 – Jun 2027",
    image: "/images/achivments/expressauth.webp",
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
    image: "/images/achivments/mongoexpress.webp",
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
    image: "/images/achivments/relasimongo.webp",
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
    image: "/images/achivments/jsmongo.webp",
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
    image: "/images/achivments/mongo.webp",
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
    image: "/images/achivments/git.webp",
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
    image: "/images/achivments/restfull.webp",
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
    image: "/images/achivments/express.webp",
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
    image: "/images/achivments/node.webp",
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
    image: "/images/achivments/vue3.webp",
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
    image: "/images/achivments/ajax.webp",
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
    image: "/images/achivments/jsdom.webp",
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
    image: "/images/achivments/js.webp",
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
    image: "/images/achivments/bootstrap.webp",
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
    image: "/images/achivments/css.webp",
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
    image: "/images/achivments/html.webp",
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
    image: "/images/achivments/developer_clouder.webp",
  },
  {
    slug: "dicoding-visualisasi-data",
    badge: "CERTIFICATION",
    highlight: "Data Viz",
    title: "Belajar Dasar Visualisasi Data",
    credential: "JMZV12J5RXN9",
    organizer: "Dicoding",
    period: "September 2023 – September 2025",
    image: "/images/achivments/visualisasi_data.webp",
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
    image: "/images/achivments/logic_101.webp",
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
    image: "/images/achivments/dasar_pengembangan_pemrograman.webp",
    credentialUrl: "https://www.dicoding.com/certificates/MRZMQO0O3PYQ",
  },
];
