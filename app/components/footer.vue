<script setup lang="ts">
import { siteProfile } from "~/data/portfolio";

const { themeLabel, themeIcon, nextThemeLabel, toggleTheme } = useTheme();

const scrollToTop = () => {
  if (!import.meta.client) return;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? "auto" : "smooth",
  });
};
</script>

<template>
  <footer
    id="footer"
    class="relative w-full bg-theme-surface text-theme-text border-t border-theme-border pt-20 overflow-hidden transition-colors duration-200"
  >
    <button
      type="button"
      :title="`Switch theme to ${nextThemeLabel}`"
      :aria-label="`Current theme: ${themeLabel}. Switch to ${nextThemeLabel}`"
      class="lg:hidden absolute top-2 right-3 md:top-3 md:right-4 inline-flex items-center justify-center gap-1.5 min-h-11 px-3 rounded font-mono text-xs tracking-wide text-theme-secondary hover:cursor-pointer hover:text-theme-accent-nav hover:bg-theme-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-accent transition-colors duration-200"
      @click="toggleTheme"
    >
      <Icon :name="themeIcon" class="w-4 h-4" aria-hidden="true" />
      <span>{{ themeLabel }}</span>
    </button>

    <div class="px-5 md:px-10 lg:px-14 -mb-2 md:-mb-4">
      <div class="text-center overflow-hidden select-none">
        <p
          class="font-sans font-light text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tighter text-theme-text"
        >
          {{ siteProfile.nickname }}
        </p>
      </div>
    </div>

    <div
      aria-hidden="true"
      class="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 motion-reduce:hidden flex items-center justify-center hover:cursor-pointer"
    >
      <NuxtImg
        :src="siteProfile.chipGifFallbackPath"
        alt=""
        loading="lazy"
        class="w-full h-full object-contain"
        @click="scrollToTop"
      />
    </div>
  </footer>
</template>
