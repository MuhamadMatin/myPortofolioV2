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

const pageTitle = computed<string>(
  () => `${project.value?.title ?? "Project"} | Muhamad Matin`,
);
const pageDescription = computed<string>(() => project.value?.summary ?? "");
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
      <article
        v-if="project"
        class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24 max-w-4xl"
      >
        <div class="mb-8 font-mono text-xs text-theme-muted">
          <NuxtLink
            to="/projects"
            class="group inline-flex items-center gap-2 min-h-11 hover:cursor-pointer hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <Icon
              name="lucide:arrow-left"
              class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <p>All projects</p>
          </NuxtLink>
        </div>

        <header class="mb-8">
          <h1
            class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-theme-text"
          >
            {{ project.title }}
          </h1>
        </header>

        <div
          class="mb-8 border border-theme-border bg-theme-elevated overflow-hidden"
        >
          <NuxtImg
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover"
          />
        </div>

        <p
          class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary mb-8"
        >
          {{ project.summary }}
        </p>

        <dl
          class="border-t border-theme-border divide-y divide-theme-border font-mono text-xs"
        >
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="uppercase tracking-widest text-theme-muted">Category</dt>
            <dd class="sm:col-span-2 text-theme-text">
              {{ project.category }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="uppercase tracking-widest text-theme-muted">Status</dt>
            <dd class="sm:col-span-2 text-theme-text">
              {{ project.status }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 items-start">
            <dt class="uppercase tracking-widest pt-1 text-theme-muted">
              Tech Stack
            </dt>
            <dd class="sm:col-span-2">
              <ul class="flex flex-wrap gap-2">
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
            </dd>
          </div>
        </dl>

        <div
          v-if="project.demoUrl || project.repoUrl"
          class="border-t border-theme-border pt-8 flex flex-wrap gap-4"
        >
          <NuxtLink
            v-if="project.demoUrl"
            :to="project.demoUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded bg-theme-cta-bg text-theme-cta-text hover:bg-theme-accent hover:text-theme-cta-hover-text font-mono text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <p>Live Demo</p>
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
            class="group inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded border border-theme-border text-theme-secondary hover:text-theme-text hover:bg-theme-hover hover:border-theme-border-hover font-mono text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <p>Source Code</p>
            <Icon
              name="lucide:arrow-up-right"
              class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </article>

      <Footer />
    </main>
  </div>
</template>
