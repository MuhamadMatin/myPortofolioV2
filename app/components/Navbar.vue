<script setup lang="ts">
import { navItems, siteProfile } from "~/data/portfolio";

interface Props {
  activeSection?: string;
}

const props = withDefaults(defineProps<Props>(), {
  activeSection: "",
});

const route = useRoute();
const { isDark, toggleTheme } = useTheme();
const observedSection = ref<string>("hero");

const currentSection = computed<string>(() => {
  if (props.activeSection) return props.activeSection;
  if (route.path.startsWith("/projects")) return "projects";
  if (route.path.startsWith("/achievements")) return "achievements";
  return observedSection.value;
});

let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (route.path !== "/") return;

  const sectionElements = navItems
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null);

  if (sectionElements.length === 0) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observedSection.value = entry.target.id;
        }
      }
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 },
  );

  for (const el of sectionElements) {
    observer.observe(el);
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
});
</script>

<template>
  <aside
    aria-label="Primary Navigation"
    class="fixed bottom-0 inset-x-0 z-50 h-16 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-t border-neutral-200 dark:border-neutral-800 md:hidden lg:flex lg:sticky lg:top-0 lg:bottom-auto lg:inset-x-auto lg:h-screen lg:w-56 lg:shrink-0 lg:pb-0 lg:border-t-0 lg:border-r lg:flex-col lg:items-stretch lg:justify-between lg:px-6 lg:py-12 transition-colors duration-200"
  >
    <nav
      class="grid grid-cols-5 h-full w-full items-center px-1 lg:px-0 lg:flex lg:h-auto lg:flex-col lg:items-stretch lg:gap-1 lg:my-auto"
    >
      <NuxtLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.href"
        :aria-current="currentSection === item.id ? 'page' : undefined"
        class="relative flex flex-col items-center justify-center gap-0.5 min-h-11 min-w-11 mx-0.5 rounded lg:mx-0 lg:min-w-0 lg:flex-row lg:justify-start lg:pl-4 lg:pr-3 lg:py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
        :class="
          currentSection === item.id
            ? 'text-teal-700 dark:text-teal-300'
            : 'text-neutral-500 hover:text-teal-700 dark:hover:text-teal-300'
        "
      >
        <span
          aria-hidden="true"
          class="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-teal-600 dark:bg-teal-400 transition-opacity duration-200"
          :class="currentSection === item.id ? 'opacity-100' : 'opacity-0'"
        />

        <Icon :name="item.icon" class="w-5 h-5 lg:hidden" aria-hidden="true" />
        <span class="font-mono text-xs leading-none lg:hidden">
          {{ item.mobileLabel }}
        </span>

        <span class="hidden lg:inline font-mono text-xs tracking-wide">
          {{ item.desktopLabel }}
        </span>
      </NuxtLink>
    </nav>

    <div
      class="hidden lg:flex items-center justify-between pt-6 mb-2 border-t border-neutral-200 dark:border-neutral-800"
    >
      <p class="font-mono text-xs tracking-widest text-neutral-500">THEME</p>
      <button
        type="button"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        class="inline-flex items-center justify-center w-9 h-9 rounded text-neutral-500 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-teal-500/10 dark:hover:bg-teal-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-500 transition-colors duration-200"
        @click="toggleTheme"
      >
        <Icon
          :name="isDark ? 'lucide:sun' : 'lucide:moon'"
          class="w-4 h-4"
          aria-hidden="true"
        />
      </button>
    </div>
  </aside>
</template>
