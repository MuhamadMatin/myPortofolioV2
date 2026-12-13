<script setup lang="ts">
import { educations } from "~/data/portfolio";
</script>

<template>
  <section
    id="education"
    aria-labelledby="education-heading"
    class="scroll-mt-0 px-5 md:px-10 lg:px-14 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-28 border-b border-theme-border"
  >
    <div
      class="sticky top-0 z-30 -mx-5 px-5 py-4 md:-mx-10 md:px-10 md:py-5 mb-6 md:mb-8 bg-theme-surface/80 backdrop-blur-md lg:static lg:mx-0 lg:px-0 lg:py-0 lg:mb-12 lg:bg-transparent lg:backdrop-blur-none transition-colors duration-200"
    >
      <h2
        id="education-heading"
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-theme-text"
      >
        Education
      </h2>
    </div>

    <div class="divide-y divide-theme-border border-y border-theme-border">
      <article
        v-for="item in educations"
        :key="item.institution"
        class="-mx-5 px-5 md:-mx-10 md:px-10 lg:-mx-14 lg:px-14 py-7 md:py-8 hover:bg-theme-hover transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
      >
        <div class="md:col-span-4">
          <p
            class="font-mono text-xs leading-snug tracking-wide text-theme-muted"
          >
            {{ item.period }}
          </p>
        </div>

        <div class="md:col-span-8">
          <h3
            class="text-base md:text-lg font-normal leading-snug tracking-tight text-theme-text"
          >
            {{ item.institution }}
          </h3>
          <p class="text-theme-accent mt-1 mb-3">
            {{ item.degree }} {{ item.vocational }}
          </p>
          <p
            class="max-w-lg text-sm md:text-base font-normal leading-relaxed text-pretty text-theme-secondary mb-5"
          >
            {{ item.summary }}
          </p>

          <ul
            class="flex flex-wrap gap-2"
            aria-label="Core technologies learned"
          >
            <li
              v-for="tech in item.stack"
              :key="tech.name"
              class="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-theme-border font-mono text-xs text-theme-secondary hover:cursor-pointer hover:border-theme-border-hover hover:text-theme-text transition-colors duration-200"
            >
              <Icon
                :name="tech.icon"
                class="w-3.5 h-3.5 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                :class="tech.colorClass"
                aria-hidden="true"
              />
              <p>{{ tech.name }}</p>
            </li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
