<script setup lang="ts">
const { locale, t } = useI18n()
const { data: page } = await useAsyncData(`publications-${locale.value}`, () => {
  return queryCollection(localeCollection('pages', locale.value)).path(`/${locale.value}/publications`).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})

const groupedByYear = computed(() => {
  const groups: Record<number, NonNullable<typeof page.value>['publications']> = {}
  for (const publication of page.value?.publications || []) {
    (groups[publication.year] ||= []).push(publication)
  }
  return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a))
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :links="page.links"
      :ui="{
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
        links: 'justify-start'
      }"
    />
    <UPageSection :ui="{ container: '!pt-0' }">
      <div
        v-for="[year, items] in groupedByYear"
        :key="year"
        class="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 mb-16 last:mb-0"
      >
        <div class="lg:col-span-1 mb-4 lg:mb-0">
          <h2 class="lg:sticky lg:top-16 text-xl font-semibold tracking-tight text-highlighted">
            {{ year }}
          </h2>
        </div>

        <div class="lg:col-span-2 space-y-8">
          <div
            v-for="(item, index) in items"
            :key="`${year}-${index}`"
            class="group relative pl-6 border-l border-default"
          >
            <NuxtLink
              v-if="item.url"
              :to="item.url"
              target="_blank"
              class="absolute inset-0"
            />
            <UBadge
              :label="t(`publicationTypes.${item.type}`)"
              color="neutral"
              variant="subtle"
              class="mb-2"
            />
            <h3 class="text-lg font-semibold text-highlighted">
              {{ item.title }}
            </h3>
            <p class="text-sm text-muted mt-1">
              {{ item.authors }}
            </p>
            <p class="text-sm text-muted italic">
              {{ item.venue }}
            </p>
          </div>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
