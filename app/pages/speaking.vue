<script setup lang="ts">
type Event = {
  title: string
  date: string
  location: string
  url?: string
  category: 'conference' | 'talk' | 'podcast'
}

const { locale, t } = useI18n()
const { data: page } = await useAsyncData(`speaking-${locale.value}`, () => {
  return queryCollection(localeCollection('speaking', locale.value)).first()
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

const { global } = useAppConfig()

const groupedEvents = computed(() => {
  const grouped: Record<Event['category'], Event[]> = {
    conference: [],
    talk: [],
    podcast: []
  }
  for (const event of page.value?.events || []) {
    if (hasPlaceholder(event.title, event.location)) continue
    if (grouped[event.category]) grouped[event.category].push(event)
  }
  return Object.entries(grouped).filter(([, events]) => events.length) as [Event['category'], Event[]][]
})

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString(locale.value, { year: 'numeric', month: 'long', timeZone: 'UTC' })
}

const root = useTemplateRef<HTMLElement>('root')

useReveal(root)
</script>

<template>
  <div
    v-if="page"
    ref="root"
  >
    <PageHeader
      name="speaking"
      :title="page.title"
      :description="page.description"
    >
      <template
        v-if="page.links?.length"
        #default
      >
        <UButton
          v-bind="page.links[0]"
          :to="`mailto:${global.email}`"
          color="neutral"
          size="lg"
          trailing-icon="i-lucide-arrow-up-right"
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
          v-if="!groupedEvents.length"
          class="grid-editorial"
        >
          <EmptyNote
            :text="t('content.talksEmpty')"
            class="col-span-4 md:col-span-7 md:col-start-6"
          />
        </div>
        <LedgerGroup
          v-for="[category, events] in groupedEvents"
          :key="category"
          :title="t(`talks.${category}`)"
        >
          <LedgerEntry
            v-for="(event, index) in events"
            :key="`${category}-${index}`"
            :title="event.title"
            :meta="[event.location, event.date && formatDate(event.date)].filter(Boolean).join(' · ')"
          >
            <ArrowLink
              v-if="event.url && event.url !== '#'"
              :to="event.url"
              :label="category === 'podcast' ? t('talks.listen') : t('talks.watch')"
              target="_blank"
              icon="i-lucide-arrow-up-right"
              class="text-sm"
            />
          </LedgerEntry>
        </LedgerGroup>
      </div>
    </UContainer>
  </div>
</template>
