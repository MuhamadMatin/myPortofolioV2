<script setup lang="ts">
import { experiences } from "~/data/portfolio";
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-heading"
    class="scroll-mt-0 px-5 md:px-10 lg:px-14 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-28 border-b border-neutral-200 dark:border-neutral-800"
  >
    <div
      class="sticky top-0 z-30 -mx-5 px-5 py-4 md:-mx-10 md:px-10 md:py-5 mb-6 md:mb-8 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md lg:static lg:mx-0 lg:px-0 lg:py-0 lg:mb-12 lg:bg-transparent lg:dark:bg-transparent lg:backdrop-blur-none transition-colors duration-200"
    >
      <h2
        id="experience-heading"
        class="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-neutral-900 dark:text-neutral-50"
      >
        Experience
      </h2>
    </div>

    <div
      class="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800"
    >
      <article
        v-for="item in experiences"
        :key="item.index"
        class="-mx-5 px-5 md:-mx-10 md:px-10 lg:-mx-14 lg:px-14 py-7 md:py-8 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
      >
        <div class="md:col-span-4">
          <div class="flex items-center justify-between md:block mb-1">
            <span
              class="font-mono text-xs leading-none tracking-widest text-neutral-500"
            >
              {{ item.index }}
            </span>
            <span
              class="font-mono text-xs leading-snug tracking-wide text-neutral-500 md:hidden"
            >
              {{ item.period }}
            </span>
          </div>
          <h3
            class="text-base md:text-lg font-normal leading-snug tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            {{ item.company }}
          </h3>
          <p
            class="hidden md:block font-mono text-xs leading-snug tracking-wide text-neutral-500 mt-1"
          >
            {{ item.period }}
          </p>
        </div>

        <div class="md:col-span-8">
          <p
            class="font-mono text-xs leading-snug tracking-wide text-teal-600 dark:text-teal-400 mb-2"
          >
            {{ item.role }}
          </p>
          <p
            class="text-sm md:text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-400 mb-5"
          >
            {{ item.summary }}
          </p>

          <ul class="flex flex-wrap gap-2" aria-label="Technologies used">
            <li
              v-for="tech in item.stack"
              :key="tech.name"
              class="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors duration-200"
            >
              <Icon
                :name="tech.icon"
                class="w-3.5 h-3.5 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                :class="tech.colorClass"
                aria-hidden="true"
              />
              <span>{{ tech.name }}</span>
            </li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
