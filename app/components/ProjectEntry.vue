<script setup lang="ts">
import type { ProjectsEsCollectionItem } from '@nuxt/content'

const props = withDefaults(defineProps<{
  project: ProjectsEsCollectionItem
  index: number
  heading?: 'h2' | 'h3'
}>(), {
  heading: 'h2'
})

const { t } = useI18n()

const folio = computed(() => String(props.index + 1).padStart(2, '0'))
</script>

<template>
  <article
    data-reveal
    class="group relative grid-editorial gap-y-3 border-b border-default py-6 md:items-baseline md:py-8"
  >
    <span class="col-span-4 annotation text-muted transition-colors delay-[40ms] duration-200 group-focus-within:text-highlighted group-hover:text-highlighted md:col-span-1">{{ folio }}</span>

    <component
      :is="heading"
      class="col-span-3 text-2xl font-semibold tracking-[-0.03em] text-highlighted md:col-span-4 md:text-3xl"
    >
      <a
        :href="project.url"
        target="_blank"
        rel="noopener noreferrer"
        class="title-rule after:absolute after:inset-0 focus-visible:text-primary group-hover:text-primary"
      >
        {{ project.title }}
      </a>
    </component>

    <UIcon
      name="i-lucide-arrow-up-right"
      class="col-span-1 size-6 self-start justify-self-end text-muted transition duration-200 ease-editorial group-focus-within:-translate-y-1 group-focus-within:translate-x-1 group-focus-within:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary md:col-start-12 md:row-start-1 md:size-7"
    />

    <p class="col-span-4 max-w-xl text-muted md:col-span-6 lg:col-span-4">
      {{ project.description }}
    </p>

    <div class="col-span-4 annotation text-muted transition-colors delay-[80ms] duration-200 group-focus-within:text-toned group-hover:text-toned md:col-span-6 md:col-start-6 md:row-start-2 lg:col-span-2 lg:col-start-10 lg:row-start-1">
      <p
        v-if="project.status"
        class="mb-1.5 flex items-center gap-2 text-highlighted"
      >
        <span
          class="size-1.5 bg-primary"
          aria-hidden="true"
        />
        {{ t(`projects.status.${project.status}`) }}
      </p>
      <ul>
        <li
          v-for="tag in project.tags"
          :key="tag"
        >
          {{ tag }}
        </li>
      </ul>
    </div>
  </article>
</template>
