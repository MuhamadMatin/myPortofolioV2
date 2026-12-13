<script setup lang="ts">
import { achievements } from "~/data/portfolio";

const featuredAchievements = computed(() => achievements.slice(0, 5));
const trackRef = ref<HTMLElement | null>(null);

const scrollTrack = (offset: number) => {
  if (!trackRef.value) return;
  trackRef.value.scrollBy({ left: offset, behavior: "smooth" });
};
</script>

<template>
  <section
    id="achievements"
    aria-labelledby="achievements-heading"
    class="scroll-mt-0 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-28 border-b border-theme-border"
  >
    <div
      class="sticky top-0 z-30 px-5 py-4 md:px-10 md:py-5 mb-6 md:mb-8 bg-theme-surface/80 backdrop-blur-md lg:static lg:px-14 lg:py-0 lg:mb-12 lg:bg-transparent lg:backdrop-blur-none flex items-center justify-between gap-4 transition-colors duration-200"
    >
      <h2
        id="achievements-heading"
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-theme-text"
      >
        Achievements &amp; Certifications
      </h2>

      <div class="flex items-center gap-3 shrink-0">
        <NuxtLink
          to="/achievements"
          class="group inline-flex items-center gap-1 min-h-11 px-1 font-mono text-xs tracking-wide text-theme-muted hover:text-theme-accent underline underline-offset-4 decoration-theme-border hover:decoration-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
        >
          <span>All</span>
          <Icon
            name="lucide:chevron-right"
            class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>

        <span
          class="font-mono text-xs text-theme-muted lg:hidden"
          aria-hidden="true"
        >
          Swipe →
        </span>

        <div class="hidden lg:flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll achievements left"
            class="inline-flex items-center justify-center w-11 h-11 rounded border border-theme-border text-theme-secondary hover:cursor-pointer hover:text-theme-text hover:bg-theme-hover hover:border-theme-border-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
            @click="scrollTrack(-400)"
          >
            <Icon name="lucide:arrow-left" class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll achievements right"
            class="inline-flex items-center justify-center w-11 h-11 rounded border border-theme-border text-theme-secondary hover:cursor-pointer hover:text-theme-text hover:bg-theme-hover hover:border-theme-border-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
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
      aria-label="Featured achievements and certifications horizontal gallery"
      class="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-5 md:scroll-pl-10 lg:scroll-pl-14 px-5 md:px-10 lg:px-14 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent"
      @keydown.left.prevent="scrollTrack(-360)"
      @keydown.right.prevent="scrollTrack(360)"
    >
      <article
        v-for="item in featuredAchievements"
        :key="item.slug"
        class="group/card w-5/6 md:w-5/12 lg:w-96 shrink-0 snap-start border border-theme-border bg-theme-surface hover:bg-theme-hover hover:border-theme-border-hover p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
      >
        <div>
          <NuxtLink
            :to="`/achievements/${item.slug}`"
            class="block aspect-video mb-5 border border-theme-border bg-theme-elevated overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent"
          >
            <NuxtImg
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              sizes="sm:90vw md:46vw lg:380px"
              class="w-full h-full object-cover transition-transform duration-300"
            />
          </NuxtLink>

          <div
            class="flex items-center justify-between gap-2 mb-2 font-mono text-xs"
          >
            <span
              :class="item.position ? 'text-theme-accent' : 'text-theme-muted'"
            >
              {{ item.position ?? item.badge }}
            </span>
            <span class="truncate text-theme-muted">
              {{ item.credential }}
            </span>
          </div>

          <h3
            class="text-base md:text-lg font-normal leading-snug tracking-tight mb-3"
          >
            <NuxtLink
              :to="`/achievements/${item.slug}`"
              class="group/link inline-flex items-center gap-1.5 text-theme-text underline underline-offset-4 decoration-theme-border-strong hover:decoration-theme-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
            >
              <span>{{ item.title }}</span>
              <Icon
                name="lucide:chevron-right"
                class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </NuxtLink>
          </h3>

          <p
            v-if="item.category"
            class="text-sm font-normal leading-relaxed text-pretty text-theme-secondary mb-4"
          >
            {{ item.category }}
          </p>
        </div>

        <div
          class="pt-4 border-t border-theme-border flex items-center justify-between gap-3 font-mono text-xs leading-snug tracking-wide text-theme-muted"
        >
          <span class="truncate">{{ item.organizer }} {{ item.period }}</span>
          <NuxtLink
            v-if="item.credentialUrl"
            :to="item.credentialUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="group shrink-0 inline-flex items-center gap-0.5 text-theme-secondary hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <span>Verify</span>
            <Icon
              name="lucide:arrow-up-right"
              class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </article>

      <NuxtLink
        to="/achievements"
        class="group w-2/3 md:w-2/5 lg:w-64 shrink-0 snap-start border border-dashed border-theme-border-strong hover:border-theme-accent bg-theme-surface hover:bg-theme-hover p-6 flex flex-col items-center justify-center text-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
      >
        <span
          class="font-mono text-xs tracking-widest uppercase text-theme-muted"
        >
          ARCHIVE
        </span>
        <span
          class="inline-flex items-center gap-1 text-base md:text-lg font-normal text-theme-text group-hover:text-theme-accent transition-colors duration-200"
        >
          <span>View all achievements</span>
          <Icon
            name="lucide:chevron-right"
            class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
