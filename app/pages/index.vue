<script setup lang="ts">
import { siteProfile } from "~/data/portfolio";

useSeoMeta({
  title: "muhamadmatin — Full-Stack Web Developer",
  description:
    "Personal portfolio of Muhamad Matin — Full-Stack Web Developer in Surabaya, ID. Building fast, resilient, and human-centric web applications.",
  ogTitle: "muhamadmatin — Full-Stack Web Developer",
  ogDescription:
    "Building meaningful, user-centric web applications—one piece of code at a time.",
  ogImage: siteProfile.ogImage,
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x lg:border-neutral-200 dark:lg:border-neutral-800"
  >
    <Navbar />

    <main class="min-w-0 flex-1">
      <section
        id="home"
        aria-label="Introduction"
        class="scroll-mt-0 px-5 md:px-10 lg:px-14 py-16 md:py-24 lg:py-28 border-b border-neutral-200 dark:border-neutral-800"
      >
        <Name />
        <About />
      </section>

      <Experiences />
      <Projects />
      <Educations />
      <Achievements />
      <Touch />
      <Footer />
    </main>
  </div>
</template>
