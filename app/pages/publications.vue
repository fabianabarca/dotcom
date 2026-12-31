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
  title: page.value?.seo?.title || plainHeadline(page.value?.title),
  ogTitle: page.value?.seo?.title || plainHeadline(page.value?.title),
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})

const links = computed(() => page.value?.links?.filter(link => link.to && link.to !== '#') || [])

const groupedByYear = computed(() => {
  const groups: Record<number, NonNullable<NonNullable<typeof page.value>['publications']>> = {}
  for (const publication of page.value?.publications || []) {
    if (hasPlaceholder(publication.title, publication.authors, publication.venue)) continue
    (groups[publication.year] ||= []).push(publication)
  }
  return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a))
})

const root = useTemplateRef<HTMLElement>('root')

useReveal(root)
</script>

<template>
  <div
    v-if="page"
    ref="root"
  >
    <PageHeader
      name="publications"
      :title="page.title"
      :description="page.description"
    >
      <template
        v-if="links.length"
        #default
      >
        <UButton
          v-for="link in links"
          :key="link.label"
          v-bind="link"
          size="lg"
        />
      </template>
    </PageHeader>

    <UContainer class="pt-14 md:pt-20">
      <EditorialProse
        v-if="page.content"
        :value="page.content"
      />

      <div class="mt-14 space-y-14 md:mt-20">
        <div
          v-if="!groupedByYear.length"
          class="grid-editorial"
        >
          <EmptyNote
            :text="t('content.publicationsEmpty')"
            class="col-span-4 md:col-span-7 md:col-start-6"
          />
        </div>
        <LedgerGroup
          v-for="[year, items] in groupedByYear"
          :key="year"
          :title="year"
          numeric
        >
          <LedgerEntry
            v-for="(item, index) in items"
            :key="`${year}-${index}`"
            :title="item.title"
            :meta="t(`publicationTypes.${item.type}`)"
            :to="item.url && item.url !== '#' ? item.url : undefined"
          >
            <p>{{ item.authors }}</p>
            <p class="font-serif text-lg italic">
              {{ item.venue }}
            </p>
          </LedgerEntry>
        </LedgerGroup>
      </div>
    </UContainer>
  </div>
</template>
