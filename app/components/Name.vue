<script setup lang="ts">
import { siteProfile } from "~/data/portfolio";
</script>

<template>
  <div class="max-w-3xl">
    <h1
      class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-neutral-900 dark:text-neutral-50"
    >
      {{ siteProfile.headlinePrimary }}
      <span class="text-neutral-500 block mt-1">{{
        siteProfile.headlineMuted
      }}</span>
    </h1>
  </div>
</template>
