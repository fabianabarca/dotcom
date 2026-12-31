<script setup lang="ts">
import type { IndexEsCollectionItem as IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    :title="page.lab.title"
    :description="page.lab.description"
    :links="page.lab.links"
    :ui="{
      container: 'px-0 !pt-0 gap-4 sm:gap-4',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left mt-2 text-sm sm:text-md lg:text-sm text-muted',
      links: 'justify-start'
    }"
  >
    <UPageGrid class="lg:grid-cols-2">
      <UPageCard
        v-for="area in page.lab.areas"
        :key="area.title"
        :title="area.title"
        :description="area.description"
        :icon="area.icon"
        variant="subtle"
      />
    </UPageGrid>
  </UPageSection>
</template>
