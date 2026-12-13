<script setup lang="ts">
import { siteProfile, socialLinks } from '~/data/portfolio'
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
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-balance text-theme-text mb-4"
      >
        Looking for a web developer?
        <span class="text-theme-muted">
          Let's talk about your team or project.
        </span>
      </h2>
      <p class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary mb-8">
        Open to full-time, part-time, and internship roles, as well as web
        projects where I can help. Drop an email anytime and I will get back to
        you soon.
      </p>

      <div class="flex flex-wrap items-center gap-4 md:gap-6">
        <NuxtLink
          :to="`mailto:${siteProfile.email}`"
          external
          class="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded bg-theme-cta-bg text-theme-cta-text hover:bg-theme-accent hover:text-theme-cta-hover-text font-mono text-xs tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent transition-colors duration-200"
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
            class="group inline-flex items-center gap-1 min-h-11 px-1 font-mono text-xs tracking-wide text-theme-secondary hover:text-theme-accent underline underline-offset-4 decoration-theme-border hover:decoration-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <span>{{ link.label }}</span>
            <Icon
              name="lucide:arrow-up-right"
              class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
