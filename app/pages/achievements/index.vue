<script setup lang="ts">
import { achievements } from "~/data/portfolio";

const selectedOrganizer = ref<string>("All");

const organizers = computed<string[]>(() => {
  const unique = Array.from(
    new Set(achievements.map((item) => item.organizer)),
  );
  return ["All", ...unique];
});

const filteredAchievements = computed(() => {
  if (selectedOrganizer.value === "All") return achievements;
  return achievements.filter(
    (item) => item.organizer === selectedOrganizer.value,
  );
});

useSeoMeta({
  title: "Achievements & Certifications — muhamadmatin.my.id",
  description:
    "All 27 awards, microgrants, and verified engineering certifications earned by Muhamad Matin.",
});
</script>

<template>
  <div
    class="min-h-screen max-w-7xl mx-auto flex flex-col pb-16 md:pb-0 lg:flex-row lg:border-x lg:border-neutral-200 dark:lg:border-neutral-800"
  >
    <Navbar active-section="achievements" />

    <main class="min-w-0 flex-1 flex flex-col justify-between">
      <div class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 min-h-11 font-mono text-xs tracking-wide text-neutral-500 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200 mb-6"
        >
          <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
          <span>Back to home</span>
        </NuxtLink>

        <header class="mb-8 md:mb-12 max-w-2xl">
          <p
            class="font-mono text-xs leading-none tracking-widest text-teal-600 dark:text-teal-400 mb-3"
          >
            ARCHIVE · {{ achievements.length }} CREDENTIALS
          </p>
          <h1
            class="text-3xl md:text-4xl font-normal leading-tight tracking-tighter text-neutral-900 dark:text-neutral-50 mb-4"
          >
            Achievements &amp; Certifications
            <span class="text-neutral-500"
              >— milestones &amp; credentials.</span
            >
          </h1>
          <p
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            Competition awards, microgrants, and verified technical
            certifications across web, cloud, and data engineering.
          </p>
        </header>

        <div
          role="group"
          aria-label="Filter by organizer"
          class="flex flex-wrap gap-2 mb-10"
        >
          <button
            v-for="organizer in organizers"
            :key="organizer"
            type="button"
            class="min-h-10 px-3.5 py-1.5 rounded-full border font-mono text-xs tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
            :class="
              selectedOrganizer === organizer
                ? 'border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950'
                : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-50'
            "
            @click="selectedOrganizer = organizer"
          >
            {{ organizer }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="item in filteredAchievements"
            :key="item.slug"
            class="group/card border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:bg-neutral-50 dark:hover:bg-neutral-900 p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <NuxtLink
                :to="`/achievements/${item.slug}`"
                class="block aspect-video mb-5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500"
              >
                <NuxtImg
                  :src="item.image"
                  :alt="item.title"
                  loading="lazy"
                  sizes="sm:95vw md:46vw lg:460px"
                  class="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                />
              </NuxtLink>

              <div
                class="flex items-center justify-between gap-2 mb-2 font-mono text-xs"
              >
                <span
                  :class="
                    item.position
                      ? 'text-teal-600 dark:text-teal-400'
                      : 'text-neutral-500'
                  "
                >
                  {{ item.position ?? item.badge }}
                </span>
                <span class="text-neutral-500 truncate">
                  {{ item.credential }}
                </span>
              </div>

              <h2
                class="text-base md:text-lg font-normal leading-snug tracking-tight mb-2"
              >
                <NuxtLink
                  :to="`/achievements/${item.slug}`"
                  class="group/link inline-flex items-baseline gap-1.5 text-neutral-900 dark:text-neutral-50 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 hover:decoration-neutral-900 dark:hover:decoration-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
                >
                  <span>{{ item.title }}</span>
                  <span
                    aria-hidden="true"
                    class="inline-block shrink-0 group-hover/link:translate-x-0.5 transition-transform duration-200"
                  >
                    ›
                  </span>
                </NuxtLink>
              </h2>

              <p
                v-if="item.category"
                class="text-sm font-normal leading-relaxed text-neutral-500 dark:text-neutral-400 mb-4"
              >
                {{ item.category }}
              </p>
            </div>

            <div
              class="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3 font-mono text-xs leading-snug tracking-wide text-neutral-500"
            >
              <span class="truncate"
                >{{ item.organizer }} · {{ item.period }}</span
              >
              <NuxtLink
                v-if="item.credentialUrl"
                :to="item.credentialUrl"
                external
                target="_blank"
                rel="noopener noreferrer"
                class="shrink-0 inline-flex items-center gap-0.5 text-neutral-700 dark:text-neutral-300 hover:text-teal-600 dark:hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
              >
                <span>Verify</span>
                <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </main>
  </div>
</template>
