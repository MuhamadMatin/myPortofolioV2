<script setup lang="ts">
const pageTitle = "Muhamad Matin | Laravel & Full-Stack Web Developer";
const pageDescription =
  "Muhamad Matin is a Laravel & Full-Stack Web Developer working with Vue.js, Nuxt, and MySQL. See past roles, 14 web projects, education, and certificates.";
const ogDescription =
  "Past roles, 14 web projects, education, and certificates. Mostly Laravel, Vue.js, Nuxt, and MySQL.";
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x border-theme-border"
  >
    <Head>
      <Title>{{ pageTitle }}</Title>
      <Meta name="description" :content="pageDescription" />
      <Meta property="og:title" :content="pageTitle" />
      <Meta property="og:description" :content="ogDescription" />
      <Meta name="twitter:title" :content="pageTitle" />
      <Meta name="twitter:description" :content="ogDescription" />
    </Head>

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
