<script setup lang="ts">
import { achievements, type AchievementItem } from "~/data/portfolio";

const route = useRoute();
const slug = computed<string>(() => String(route.params.slug ?? ""));

const achievement = computed<AchievementItem | undefined>(() =>
  achievements.find((item) => item.slug === slug.value),
);

if (!achievement.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Achievement not found",
  });
}

useSeoMeta({
  title: () =>
    `${achievement.value?.title ?? "Achievement"} — muhamadmatin.my.id`,
  description: () =>
    `${achievement.value?.title ?? ""} · ${achievement.value?.organizer ?? ""} (${achievement.value?.period ?? ""})`,
  ogImage: () => achievement.value?.image ?? "",
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x lg:border-neutral-200 dark:lg:border-neutral-800"
  >
    <Navbar active-section="achievements" />

    <main class="min-w-0 flex-1 flex flex-col justify-between">
      <article
        v-if="achievement"
        class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24 max-w-4xl"
      >
        <div
          class="flex flex-wrap items-center gap-4 mb-8 font-mono text-xs text-neutral-500"
        >
          <NuxtLink
            to="/achievements"
            class="inline-flex items-center gap-2 min-h-11 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
            <span>All achievements</span>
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
            {{ achievement.position ?? achievement.badge }} ·
            {{ achievement.organizer }} · {{ achievement.period }}
          </p>
          <h1
            class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-neutral-900 dark:text-neutral-50 mb-4"
          >
            {{ achievement.title }}
          </h1>
          <p
            v-if="achievement.category"
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            Category: {{ achievement.category }}
          </p>
        </header>

        <div
          class="aspect-video mb-10 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 overflow-hidden"
        >
          <NuxtImg
            :src="achievement.image"
            :alt="achievement.title"
            class="w-full h-full object-cover"
          />
        </div>

        <dl
          class="border-t border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800 font-mono text-xs"
        >
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="text-neutral-500 uppercase tracking-widest">Issuer</dt>
            <dd class="sm:col-span-2 text-neutral-900 dark:text-neutral-50">
              {{ achievement.organizer }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="text-neutral-500 uppercase tracking-widest">
              Validity / Date
            </dt>
            <dd class="sm:col-span-2 text-neutral-900 dark:text-neutral-50">
              {{ achievement.period }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="text-neutral-500 uppercase tracking-widest">
              Credential ID
            </dt>
            <dd class="sm:col-span-2 text-neutral-900 dark:text-neutral-50">
              {{ achievement.credential }}
            </dd>
          </div>
          <div
            v-if="achievement.position"
            class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2"
          >
            <dt class="text-neutral-500 uppercase tracking-widest">
              Recognition
            </dt>
            <dd class="sm:col-span-2 text-teal-600 dark:text-teal-400">
              {{ achievement.position }}
            </dd>
          </div>
        </dl>

        <div
          v-if="achievement.credentialUrl"
          class="border-t border-neutral-200 dark:border-neutral-800 pt-8"
        >
          <NuxtLink
            :to="achievement.credentialUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950 font-mono text-xs hover:bg-teal-600 dark:hover:bg-teal-400 dark:hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
          >
            <span>Verify Credential</span>
            <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </article>

      <Footer />
    </main>
  </div>
</template>
