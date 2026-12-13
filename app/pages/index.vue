<script setup lang="ts">
const { setPageMeta } = useMeta();

setPageMeta({
  title: "Muhamad Matin — Laravel & Full-Stack Web Developer",
  description:
    "Portfolio of Muhamad Matin, a Laravel & Full-Stack Web Developer in Surabaya. See my work experience, Laravel and Nuxt projects, education, and certificates.",
  ogTitle: "Muhamad Matin — Laravel & Full-Stack Web Developer",
  ogDescription:
    "Laravel & Full-Stack Web Developer in Surabaya building practical web apps for businesses and teams with Laravel, Vue.js, Nuxt, and MySQL.",
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x border-theme-border"
  >
    <Navbar />

    <main class="min-w-0 flex-1">
      <section
        id="home"
        aria-label="Introduction"
        class="scroll-mt-0 px-5 md:px-10 lg:px-14 py-16 md:py-24 lg:py-28 border-b border-theme-border"
      >
        <Name />
        <About />
      </section>

      <Experiences />
      <Educations />
      <Projects />
      <Achievements />
      <Touch />
      <Footer />
    </main>
  </div>
</template>
