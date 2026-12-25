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

const pageTitle = computed<string>(
  () => `${achievement.value?.title ?? "Achievement"} | Muhamad Matin`,
);
const pageDescription = computed<string>(() => {
  const item = achievement.value;
  if (!item) return "";
  if (item.position) {
    return `${item.position} in ${item.title}, awarded by ${item.organizer} (${item.period}).`;
  }
  return `${item.title} certificate from ${item.organizer} (${item.period}).`;
});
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
      <article
        v-if="achievement"
        class="px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24 max-w-4xl"
      >
        <div class="mb-8 font-mono text-xs text-theme-muted">
          <NuxtLink
            to="/achievements"
            class="group inline-flex items-center gap-2 min-h-11 hover:cursor-pointer hover:text-theme-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <Icon
              name="lucide:arrow-left"
              class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <p>All achievements</p>
          </NuxtLink>
        </div>

        <header class="mb-8">
          <h1
            class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-theme-text"
          >
            {{ achievement.title }}
          </h1>
        </header>

        <div
          class="aspect-video mb-8 border border-theme-border bg-theme-elevated overflow-hidden"
        >
          <NuxtImg
            :src="achievement.image"
            :alt="achievement.title"
            class="w-full h-full object-cover"
          />
        </div>

        <p
          v-if="achievement.category"
          class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary mb-8"
        >
          Category: {{ achievement.category }}
        </p>

        <dl
          class="border-t border-theme-border divide-y divide-theme-border font-mono text-xs"
        >
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="uppercase tracking-widest text-theme-muted">Issuer</dt>
            <dd class="sm:col-span-2 text-theme-text">
              {{ achievement.organizer }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="uppercase tracking-widest text-theme-muted">
              Validity / Date
            </dt>
            <dd class="sm:col-span-2 text-theme-text">
              {{ achievement.period }}
            </dd>
          </div>
          <div class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <dt class="uppercase tracking-widest text-theme-muted">
              Credential ID
            </dt>
            <dd class="sm:col-span-2 text-theme-text">
              {{ achievement.credential }}
            </dd>
          </div>
          <div
            v-if="achievement.position"
            class="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2"
          >
            <dt class="uppercase tracking-widest text-theme-muted">
              Recognition
            </dt>
            <dd class="sm:col-span-2 text-theme-accent">
              {{ achievement.position }}
            </dd>
          </div>
        </dl>

        <div
          v-if="achievement.credentialUrl"
          class="border-t border-theme-border pt-8"
        >
          <NuxtLink
            :to="achievement.credentialUrl"
            external
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded bg-theme-cta-bg text-theme-cta-text hover:bg-theme-accent hover:text-theme-cta-hover-text font-mono text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent transition-colors duration-200"
          >
            <p>Verify Credential</p>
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
