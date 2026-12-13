<script setup lang="ts">
import { siteProfile } from '~/data/portfolio'
</script>

<template>
  <div class="max-w-3xl">
    <h1
      class="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tighter text-balance text-theme-text"
    >
      {{ siteProfile.headlinePrimary }}
      <span class="block mt-1 text-theme-muted">
        {{ siteProfile.headlineMuted }}
      </span>
    </h1>
  </div>
</template>
