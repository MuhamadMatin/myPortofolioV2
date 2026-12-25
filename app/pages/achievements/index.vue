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

const pageTitle = "Achievements & Certifications | Muhamad Matin";
const pageDescription =
  "The 2025 Seed Microgrant Award plus 26 certificates from Dicoding, Codepolitan, HackerRank, Alibaba Cloud, and others.";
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

    <Navbar active-section="achievements" />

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

        <header class="mb-8 md:mb-12 max-w-2xl">
          <h1
            class="text-3xl md:text-4xl font-normal leading-tight tracking-tighter text-theme-text mb-4"
          >
            Achievements &amp; Certifications
            <p class="block text-theme-muted">
              Awards and course certificates.
            </p>
          </h1>
          <p
            class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary"
          >
            Competition awards, microgrants, and technical certificates I have
            earned across web development, databases, cloud, and data.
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
            class="min-h-10 px-3.5 py-1.5 rounded-full border font-mono text-xs tracking-wide hover:cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
            :class="
              selectedOrganizer === organizer
                ? 'border-theme-cta-bg bg-theme-cta-bg text-theme-cta-text'
                : 'border-theme-border text-theme-secondary hover:border-theme-border-hover hover:text-theme-text'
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
            class="group/card border border-theme-border bg-theme-surface hover:bg-theme-hover hover:border-theme-border-hover p-5 md:p-6 flex flex-col justify-between transition-colors duration-200"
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
                  class="w-full h-full object-cover"
                />
              </NuxtLink>

              <div
                class="flex items-center justify-between gap-2 mb-2 font-mono text-xs"
              >
                <p
                  :class="
                    item.position ? 'text-theme-accent' : 'text-theme-muted'
                  "
                >
                  {{ item.position ?? item.badge }}
                </p>
                <p class="truncate text-theme-muted">
                  {{ item.credential }}
                </p>
              </div>

              <h2
                class="text-base md:text-lg font-normal leading-snug tracking-tight mb-2"
              >
                <NuxtLink
                  :to="`/achievements/${item.slug}`"
                  class="group/link inline-flex items-center gap-1.5 text-theme-text underline underline-offset-4 decoration-theme-border-strong hover:decoration-theme-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
                >
                  <p>{{ item.title }}</p>
                  <Icon
                    name="lucide:chevron-right"
                    class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </h2>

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
              <p class="truncate">{{ item.organizer }} {{ item.period }}</p>
              <NuxtLink
                v-if="item.credentialUrl"
                :to="item.credentialUrl"
                external
                target="_blank"
                rel="noopener noreferrer"
                class="group shrink-0 inline-flex items-center gap-0.5 text-theme-secondary hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
              >
                <p>Verify</p>
                <Icon
                  name="lucide:arrow-up-right"
                  class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
            </div>
          </article>
        </div>
        <div class="mt-12 md:mt-16 pt-8 flex justify-center">
          <NuxtLink
            to="/"
            class="group inline-flex items-center gap-2 min-h-11 px-2 text-base md:text-lg text-theme-text hover:text-theme-accent underline underline-offset-4 decoration-theme-border-strong hover:decoration-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <Icon
              name="lucide:arrow-left"
              class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <p>That's all, head back home</p>
          </NuxtLink>
        </div>
      </div>

      <Footer />
    </main>
  </div>
</template>
