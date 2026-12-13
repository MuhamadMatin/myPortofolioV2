<script setup lang="ts">
import { projects } from "~/data/portfolio";

useSeoMeta({
  title: "Projects — muhamadmatin.my.id",
  description:
    "All 14 full-stack web engineering projects, SaaS boilerplates, and interactive web applications built by Muhamad Matin.",
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x lg:border-neutral-200 dark:lg:border-neutral-800"
  >
    <Navbar active-section="projects" />

    <main class="min-w-0 flex-1 flex flex-col justify-between">
      <div class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 min-h-11 font-mono text-xs tracking-wide text-neutral-500 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200 mb-6"
        >
          <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
          <span>Back to home</span>
        </NuxtLink>

        <header class="mb-10 md:mb-14 max-w-2xl">
          <p
            class="font-mono text-xs leading-none tracking-widest text-teal-600 dark:text-teal-400 mb-3"
          >
            ARCHIVE · {{ projects.length }} PROJECTS
          </p>
          <h1
            class="text-3xl md:text-4xl font-normal leading-tight tracking-tighter text-neutral-900 dark:text-neutral-50 mb-4"
          >
            Projects
            <span class="text-neutral-500"
              >— selected builds and experiments.</span
            >
          </h1>
          <p
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            Production web applications, SaaS boilerplates, Laravel systems, and
            interactive JavaScript utilities.
          </p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="project in projects"
            :key="project.slug"
            class="group/card border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:bg-neutral-50 dark:hover:bg-neutral-900 p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <NuxtLink
                :to="`/projects/${project.slug}`"
                class="block aspect-video mb-5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500"
              >
                <NuxtImg
                  :src="project.image"
                  :alt="project.title"
                  loading="lazy"
                  sizes="sm:95vw md:46vw lg:460px"
                  class="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                />
              </NuxtLink>

              <div
                class="flex items-center justify-between gap-2 mb-2 font-mono text-xs"
              >
                <span class="text-teal-600 dark:text-teal-400 tracking-wide">
                  {{ project.metricValue ?? project.category }}
                </span>
                <span class="text-neutral-500">
                  {{ project.status }}
                </span>
              </div>

              <h2
                class="text-base md:text-lg font-normal leading-snug tracking-tight mb-2"
              >
                <NuxtLink
                  :to="`/projects/${project.slug}`"
                  class="group/link inline-flex items-center gap-1.5 text-neutral-900 dark:text-neutral-50 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 hover:decoration-neutral-900 dark:hover:decoration-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
                >
                  <span>{{ project.title }}</span>
                  <span
                    aria-hidden="true"
                    class="inline-block group-hover/link:translate-x-0.5 transition-transform duration-200"
                  >
                    ›
                  </span>
                </NuxtLink>
              </h2>

              <p
                class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400 mb-5"
              >
                {{ project.summary }}
              </p>
            </div>

            <div
              class="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4"
            >
              <ul
                class="flex flex-wrap gap-1.5"
                aria-label="Project tech stack"
              >
                <li
                  v-for="tech in project.stack"
                  :key="tech.name"
                  class="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors duration-200"
                >
                  <Icon
                    :name="tech.icon"
                    class="w-3.5 h-3.5 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                    :class="tech.colorClass"
                    aria-hidden="true"
                  />
                  <span>{{ tech.name }}</span>
                </li>
              </ul>

              <div
                v-if="project.demoUrl || project.repoUrl"
                class="flex items-center gap-4 font-mono text-xs text-neutral-500"
              >
                <NuxtLink
                  v-if="project.demoUrl"
                  :to="project.demoUrl"
                  external
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 min-h-9 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
                >
                  <span>Demo</span>
                  <span aria-hidden="true">↗</span>
                </NuxtLink>
                <NuxtLink
                  v-if="project.repoUrl"
                  :to="project.repoUrl"
                  external
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 min-h-9 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
                >
                  <span>Code</span>
                  <span aria-hidden="true">↗</span>
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </main>
  </div>
</template>
