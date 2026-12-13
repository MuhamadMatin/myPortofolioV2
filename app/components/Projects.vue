<script setup lang="ts">
import { projects } from "~/data/portfolio";

const featuredProjects = computed(() => projects.slice(0, 5));
const trackRef = ref<HTMLElement | null>(null);

const scrollTrack = (offset: number) => {
  if (!trackRef.value) return;
  trackRef.value.scrollBy({ left: offset, behavior: "smooth" });
};
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="scroll-mt-0 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-28 border-b border-neutral-200 dark:border-neutral-800"
  >
    <div
      class="sticky top-0 z-30 px-5 py-4 md:px-10 md:py-5 mb-6 md:mb-8 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md lg:static lg:px-14 lg:py-0 lg:mb-12 lg:bg-transparent lg:dark:bg-transparent lg:backdrop-blur-none flex items-center justify-between gap-4 transition-colors duration-200"
    >
      <h2
        id="projects-heading"
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-neutral-900 dark:text-neutral-50"
      >
        Projects
      </h2>

      <div class="flex items-center gap-3 shrink-0">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-1 min-h-11 px-1 font-mono text-xs tracking-wide text-neutral-500 hover:text-teal-600 dark:hover:text-teal-400 underline underline-offset-4 decoration-neutral-200 dark:decoration-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
        >
          <span>All</span>
          <span aria-hidden="true">›</span>
        </NuxtLink>

        <span
          class="font-mono text-xs text-neutral-500 lg:hidden"
          aria-hidden="true"
        >
          Swipe →
        </span>

        <div class="hidden lg:flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll projects left"
            class="inline-flex items-center justify-center w-11 h-11 rounded border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 hover:bg-neutral-50 dark:hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
            @click="scrollTrack(-400)"
          >
            <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll projects right"
            class="inline-flex items-center justify-center w-11 h-11 rounded border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 hover:bg-neutral-50 dark:hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
            @click="scrollTrack(400)"
          >
            <Icon
              name="lucide:arrow-right"
              class="w-4 h-4"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>

    <div
      ref="trackRef"
      tabindex="0"
      role="region"
      aria-label="Featured projects horizontal gallery"
      class="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-5 md:scroll-pl-10 lg:scroll-pl-14 px-5 md:px-10 lg:px-14 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500"
      @keydown.left.prevent="scrollTrack(-360)"
      @keydown.right.prevent="scrollTrack(360)"
    >
      <article
        v-for="project in featuredProjects"
        :key="project.slug"
        class="group/card w-5/6 md:w-5/12 lg:w-96 shrink-0 snap-start border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:bg-neutral-50 dark:hover:bg-neutral-900 p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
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
              sizes="sm:90vw md:46vw lg:380px"
              class="w-full h-full object-cover transition-transform duration-300"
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

          <h3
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
          </h3>

          <p
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-500 dark:text-neutral-400 mb-5 line-clamp-3"
          >
            {{ project.summary }}
          </p>
        </div>

        <div
          class="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4"
        >
          <ul class="flex flex-wrap gap-1.5" aria-label="Project tech stack">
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

      <NuxtLink
        to="/projects"
        class="group w-2/3 md:w-2/5 lg:w-64 shrink-0 snap-start border border-dashed border-neutral-300 dark:border-neutral-700 hover:border-teal-600 dark:hover:border-teal-400 bg-white dark:bg-neutral-950 hover:bg-neutral-50 dark:hover:bg-neutral-900 p-6 flex flex-col items-center justify-center text-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
      >
        <span
          class="font-mono text-xs tracking-widest uppercase text-neutral-500"
        >
          ARCHIVE
        </span>
        <span
          class="text-base md:text-lg font-normal text-neutral-900 dark:text-neutral-50 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-200"
        >
          View all projects ›
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
