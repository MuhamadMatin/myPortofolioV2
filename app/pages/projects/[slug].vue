<script setup lang="ts">
import { projects, type ProjectItem } from "~/data/portfolio";

const route = useRoute();
const slug = computed<string>(() => String(route.params.slug ?? ""));

const project = computed<ProjectItem | undefined>(() =>
  projects.find((item) => item.slug === slug.value),
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
  });
}

useSeoMeta({
  title: () => `${project.value?.title ?? "Project"} — muhamadmatin.my.id`,
  description: () => project.value?.summary ?? "",
  ogImage: () => project.value?.image ?? "",
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x lg:border-neutral-200 dark:lg:border-neutral-800"
  >
    <Navbar active-section="projects" />

    <main class="min-w-0 flex-1 flex flex-col justify-between">
      <article
        v-if="project"
        class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24 max-w-4xl"
      >
        <div
          class="flex flex-wrap items-center gap-4 mb-8 font-mono text-xs text-neutral-500"
        >
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-2 min-h-11 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
            <span>All projects</span>
          </NuxtLink>
          <span aria-hidden="true">·</span>
          <NuxtLink
            to="/"
            class="inline-flex items-center min-h-11 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            Home
          </NuxtLink>
        </div>

        <header class="mb-10">
          <p
            class="font-mono text-xs leading-none tracking-widest text-teal-600 dark:text-teal-400 mb-3"
          >
            {{ project.category }} · {{ project.status.toUpperCase() }}
          </p>
          <h1
            class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-neutral-900 dark:text-neutral-50 mb-4"
          >
            {{ project.title }}
          </h1>
          <p
            v-if="project.metricValue"
            class="font-mono text-sm text-neutral-500 mb-4"
          >
            {{ project.metricLabel }} · {{ project.metricValue }}
          </p>
          <p
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            {{ project.summary }}
          </p>
        </header>

        <div
          class="aspect-video mb-10 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 overflow-hidden"
        >
          <NuxtImg
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover"
          />
        </div>

        <section
          class="border-t border-neutral-200 dark:border-neutral-800 py-8"
        >
          <h2
            class="font-mono text-xs tracking-widest uppercase text-neutral-500 mb-4"
          >
            Tech Stack
          </h2>
          <ul class="flex flex-wrap gap-2">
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
        </section>

        <div
          v-if="project.demoUrl || project.repoUrl"
          class="border-t border-neutral-200 dark:border-neutral-800 pt-8 flex flex-wrap gap-4"
        >
          <NuxtLink
            v-if="project.demoUrl"
            :to="project.demoUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950 font-mono text-xs hover:bg-teal-600 dark:hover:bg-teal-400 dark:hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <span>Live Demo</span>
            <span aria-hidden="true">↗</span>
          </NuxtLink>
          <NuxtLink
            v-if="project.repoUrl"
            :to="project.repoUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded border border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-900 dark:text-neutral-50 hover:bg-neutral-50 dark:hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <span>Source Code</span>
            <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </article>

      <Footer />
    </main>
  </div>
</template>
