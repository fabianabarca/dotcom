<script setup lang="ts">
import type { BlogEsCollectionItem } from '@nuxt/content'

const props = defineProps<{
  post: BlogEsCollectionItem
}>()

const { locale, t } = useI18n()
const localePath = useLocalePath()

const date = computed(() => new Date(props.post.date).toLocaleDateString(locale.value, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC'
}))
</script>

<template>
  <article
    data-reveal
    class="group relative border-b border-default py-6 md:py-7"
  >
    <p class="flex items-center gap-3 annotation text-muted">
      <time :datetime="new Date(post.date).toISOString().slice(0, 10)">{{ date }}</time>
      <span aria-hidden="true">·</span>
      <span>{{ t('blog.minRead', { n: post.minRead }) }}</span>
    </p>
    <h3 class="mt-3 font-serif text-3xl leading-[1.08] text-highlighted md:text-4xl">
      <NuxtLink
        :to="localePath(post.path)"
        class="title-rule after:absolute after:inset-0 focus-visible:text-primary group-hover:text-primary"
      >
        {{ post.title }}
      </NuxtLink>
    </h3>
    <p class="mt-3 max-w-xl text-muted">
      {{ post.description }}
    </p>
  </article>
</template>
