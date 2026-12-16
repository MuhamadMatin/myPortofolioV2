<p align="center"><a href="https://nuxt.com" target="_blank"><img src="./public/images/logo-nuxt.webp" width="400" alt="Nuxt Logo"></a></p>

<h1 align="center">muhamadmatin.my.id — Portfolio V2</h1>

<p align="center">
  Portofolio personal <strong>Muhamad Matin</strong> (Laravel &amp; Full-Stack Web Developer) yang dibangun dengan <strong>Nuxt 4</strong> dan <strong>Tailwind CSS</strong>.<br />
  Live site: <a href="https://muhamadmatin.my.id" target="_blank">https://muhamadmatin.my.id</a>
</p>

---

## ✨ Fitur Utama

- **7 Mode Tema (Light, 3 Dark, & 3 OLED):** `LIGHT`, `CHARCOAL`, `COOL`, `DARK`, `OLED SOFT`, `OLED CRISP`, dan `OLED STEALTH` berbasis variabel CSS RGB di `app/assets/css/app.css` dan token semantik Tailwind.
- **Tata Letak Responsif (Mobile-First):** Bottom navbar di Mobile, sticky blurred sub-headings di Mobile & Tablet, serta left sticky sidebar dengan _scroll-spy_ di Desktop.
- **Galeri & Arsip Proyek / Pencapaian:** 5 item unggulan bergeser horizontal (_horizontal snap-scroll_) di beranda, terhubung ke arsip penuh 14 proyek (`/projects`), 27 penghargaan & sertifikasi (`/achievements`) dengan filter penyelenggara, serta halaman detail `[slug]`.
- **SEO Multi-Screen & Favicon Dinamis:** Terpusat di `useMeta.ts` dengan 3 rasio thumbnail SEO (`desktop`, `square`, `mobile`), Open Graph, Twitter Card, Schema.org JSON-LD, serta favicon SVG & `.ico` yang berubah mengikuti tema aktif.

---

## 🚀 Instalasi

### 1. Clone repository

```bash
git clone https://github.com/MuhamadMatin/myPortofolioV2.git
cd myPortofolioV2
```

### 2. Install dependensi

```bash
# yarn (direkomendasikan)
yarn install

# npm
npm install

# pnpm
pnpm install

# bun
bun install
```

### 3. Jalankan development server

```bash
# yarn
yarn dev

# npm
npm run dev

# pnpm
pnpm run dev

# bun
bun run dev
```

Akses `http://localhost:3000`

---

## 📦 Build & Deploy

### Build untuk production:

```bash
# yarn
yarn build

# npm
npm run build

# pnpm
pnpm run build

# bun
bun run build
```

### Preview build secara lokal:

```bash
# yarn
yarn preview

# npm
npm run preview

# pnpm
pnpm run preview

# bun
bun run preview
```

Lihat [dokumentasi deployment Nuxt](https://nuxt.com/docs/getting-started/deployment) untuk informasi lebih lanjut.

---

## 🛠️ Tech Stack

| Layer      | Teknologi                                                                   |
| ---------- | --------------------------------------------------------------------------- |
| Framework  | [Nuxt 4](https://nuxt.com)                                                  |
| UI Library | [Vue 3](https://vuejs.org)                                                  |
| Routing    | [Vue Router](https://router.vuejs.org)                                      |
| Styling    | [Tailwind CSS](https://tailwindcss.com) (`@nuxtjs/tailwindcss`)             |
| Icon       | [@nuxt/icon](https://github.com/nuxt-modules/icon)                          |
| Image      | [@nuxt/image](https://image.nuxt.com)                                       |
| SEO        | [@nuxtjs/seo](https://nuxtseo.com)                                          |
| Sitemap    | [@nuxtjs/sitemap](https://nuxtseo.com/sitemap/getting-started/installation) |
| Devtools   | [Nuxt DevTools](https://devtools.nuxt.com)                                  |

---

## 📁 Struktur Proyek

```text
├── nuxt.config.ts
├── tailwind.config.ts
├── app/
│   ├── app.vue
│   ├── assets/css/app.css         # Variabel warna 7 tema & utility scrollbar-none
│   ├── composables/
│   │   ├── useTheme.ts            # State 7 mode tema & persistensi localStorage
│   │   └── useMeta.ts             # Favicon dinamis (SVG/ICO), OG multi-screen, & Schema.org
│   ├── data/portfolio.ts          # Data profil, pengalaman, proyek, pendidikan, & pencapaian
│   ├── components/                # Komponen UI (Navbar, Name, About, Experiences, Projects, Educations, Achievements, Touch, footer)
│   └── pages/                     # index.vue, projects/, & achievements/
└── public/
    ├── favicon*.{svg,ico}         # Favicon adaptif & varian light/dark/oled
    ├── images/                    # Thumbnail SEO, gambar proyek, sertifikat, & logo Nuxt
    └── video/chip-unscreen.gif    # Animasi chip footer
```
