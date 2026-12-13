<script setup lang="ts">
const { initTheme } = useTheme();

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div
    class="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 font-sans antialiased selection:bg-teal-500/15 selection:text-teal-600 dark:selection:text-teal-400 transition-colors duration-200"
  >
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
