<script setup lang="ts">
import { siteProfile, socialLinks } from "~/data/portfolio";
</script>

<template>
  <section
    id="contact"
    aria-labelledby="contact-heading"
    class="px-5 md:px-10 lg:px-14 py-16 md:py-24 lg:py-28"
  >
    <div class="max-w-2xl">
      <h2
        id="contact-heading"
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-neutral-900 dark:text-neutral-50 mb-4"
      >
        Have a project or role in mind?
        <span class="text-neutral-500"
          >Let's build something clear and dependable together.</span
        >
      </h2>
      <p
        class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400 mb-8"
      >
        Whether you are hiring for a full-stack team, refining a web product, or
        just want to talk about clean engineering and UX, my inbox is open.
      </p>

      <div class="flex flex-wrap items-center gap-4 md:gap-6">
        <NuxtLink
          :to="`mailto:${siteProfile.email}`"
          external
          class="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950 font-mono text-xs tracking-wide hover:bg-teal-600 dark:hover:bg-teal-400 dark:hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 transition-colors duration-200"
        >
          {{ siteProfile.ctaLabel }}
        </NuxtLink>

        <div class="flex flex-wrap items-center gap-4 md:gap-5">
          <NuxtLink
            v-for="link in socialLinks"
            :key="link.label"
            :to="link.href"
            external
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center gap-1 min-h-11 px-1 font-mono text-xs tracking-wide text-neutral-600 dark:text-neutral-400 hover:text-teal-600 dark:hover:text-teal-400 underline underline-offset-4 decoration-neutral-200 dark:decoration-neutral-800 hover:decoration-teal-600 dark:hover:decoration-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <span>{{ link.label }}</span>
            <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
