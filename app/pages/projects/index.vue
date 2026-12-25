<script setup lang="ts">
import { projects } from "~/data/portfolio";

const pageTitle =
  "Projects | Muhamad Matin, Laravel & Full-Stack Web Developer";
const pageDescription =
  "14 web projects by Muhamad Matin, ranging from Diservisin and NuxtSaAS to Laravel coursework apps and small browser tools.";
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x border-theme-border"
  >
    <Head>
      <Title>{{ pageTitle }}</Title>
      <Meta name="description" :content="pageDescription" />
      <Meta property="og:title" :content="pageTitle" />
      <Meta property="og:description" :content="pageDescription" />
      <Meta name="twitter:title" :content="pageTitle" />
      <Meta name="twitter:description" :content="pageDescription" />
    </Head>

    <Navbar active-section="projects" />

    <main class="min-w-0 flex-1 flex flex-col justify-between">
      <div class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24">
        <NuxtLink
          to="/"
          class="group inline-flex items-center gap-2 min-h-11 font-mono text-xs tracking-wide text-theme-muted hover:cursor-pointer hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200 mb-6"
        >
          <Icon
            name="lucide:arrow-left"
            class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <p>Back to home</p>
        </NuxtLink>

        <header class="mb-10 md:mb-14 max-w-2xl">
          <h1
            class="text-3xl md:text-4xl font-normal leading-tight tracking-tighter text-theme-text mb-4"
          >
            Projects
            <p class="block text-theme-muted">
              Selected client work, side projects, and practice apps.
            </p>
          </h1>
          <p
            class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary"
          >
            Web apps I have built for work, school, and practice, from Laravel
            business tools to Nuxt starters and small browser utilities.
          </p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="project in projects"
            :key="project.slug"
            class="group/card border border-theme-border bg-theme-surface hover:bg-theme-hover hover:border-theme-border-hover p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <NuxtLink
                :to="`/projects/${project.slug}`"
                class="block aspect-video mb-5 border border-theme-border bg-theme-elevated overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent"
              >
                <NuxtImg
                  :src="project.image"
                  :alt="project.title"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />
              </NuxtLink>

              <div
                class="flex items-center justify-between gap-2 mb-2 font-mono text-xs"
              >
                <p class="tracking-wide text-theme-accent">
                  {{ project.category }}
                </p>
                <p class="text-theme-muted">
                  {{ project.status }}
                </p>
              </div>

              <h2
                class="text-base md:text-lg font-normal leading-snug tracking-tight mb-2"
              >
                <NuxtLink
                  :to="`/projects/${project.slug}`"
                  class="group/link inline-flex items-center gap-1.5 text-theme-text underline underline-offset-4 decoration-theme-border-strong hover:decoration-theme-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
                >
                  <p>{{ project.title }}</p>
                  <Icon
                    name="lucide:chevron-right"
                    class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </h2>

              <p
                class="text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary mb-5"
              >
                {{ project.summary }}
              </p>
            </div>

            <div class="pt-4 border-t border-theme-border space-y-4">
              <ul
                class="flex flex-wrap gap-1.5"
                aria-label="Project tech stack"
              >
                <li
                  v-for="tech in project.stack"
                  :key="tech.name"
                  class="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-theme-border font-mono text-xs text-theme-secondary hover:cursor-pointer hover:border-theme-border-hover hover:text-theme-text transition-colors duration-200"
                >
                  <Icon
                    :name="tech.icon"
                    class="w-3.5 h-3.5 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                    :class="tech.colorClass"
                    aria-hidden="true"
                  />
                  <p>{{ tech.name }}</p>
                </li>
              </ul>

              <div
                v-if="project.demoUrl || project.repoUrl"
                class="flex items-center gap-4 font-mono text-xs text-theme-muted"
              >
                <NuxtLink
                  v-if="project.demoUrl"
                  :to="project.demoUrl"
                  external
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group inline-flex items-center gap-1 min-h-9 hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
                >
                  <p>Demo</p>
                  <Icon
                    name="lucide:arrow-up-right"
                    class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </NuxtLink>
                <NuxtLink
                  v-if="project.repoUrl"
                  :to="project.repoUrl"
                  external
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group inline-flex items-center gap-1 min-h-9 hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
                >
                  <p>Code</p>
                  <Icon
                    name="lucide:arrow-up-right"
                    class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
        <div class="mt-12 md:mt-16 pt-8 flex justify-center">
          <NuxtLink
            to="/achievements"
            class="group inline-flex items-center gap-2 min-h-11 px-2 text-base md:text-lg text-theme-text hover:text-theme-accent underline underline-offset-4 decoration-theme-border-strong hover:decoration-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <p>Next: Achievements &amp; certifications</p>
            <Icon
              name="lucide:arrow-right"
              class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>

      <Footer />
    </main>
  </div>
</template>
