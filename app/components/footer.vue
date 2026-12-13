<script setup lang="ts">
import { siteProfile, socialLinks } from "~/data/portfolio";

const { isDark, toggleTheme } = useTheme();
const videoFailed = ref<boolean>(false);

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
    class="relative w-full bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 border-t border-neutral-200 dark:border-neutral-800 pt-20 md:pt-28 overflow-hidden transition-colors duration-200"
  >
    <div class="px-5 md:px-10 lg:px-14">
      <button
        type="button"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        class="lg:hidden items-center gap-1.5 min-h-11 sm:min-h-9 px-3 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-600 dark:hover:border-teal-400 hover:bg-teal-500/10 dark:hover:bg-teal-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200 flex justify-end"
        @click="toggleTheme"
      >
        <Icon
          :name="isDark ? 'lucide:sun' : 'lucide:moon'"
          class="w-3.5 h-3.5"
          aria-hidden="true"
        />
      </button>

      <div class="text-center overflow-hidden select-none">
        <p
          class="font-sans font-light text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tighter text-neutral-900 dark:text-neutral-50"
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
        @click="scrollToTop"
        :src="siteProfile.chipGifFallbackPath"
        alt=""
        loading="lazy"
        class="w-full h-full object-contain"
      />
    </div>
  </footer>
</template>
