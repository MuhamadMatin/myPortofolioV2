<script setup lang="ts">
const { initTheme } = useTheme()

useHead({
  bodyAttrs: {
    class:
      'bg-theme-bg text-theme-text font-sans antialiased selection:bg-theme-accent/15 selection:text-theme-accent transition-colors duration-200'
  }
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
