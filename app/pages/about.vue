<script setup lang="ts">
const { locale, t } = useI18n()
const { data: page } = await useAsyncData(`about-${locale.value}`, () => {
  return queryCollection(localeCollection('about', locale.value)).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: index } = await useAsyncData(`index-${locale.value}`, () => {
  return queryCollection(localeCollection('index', locale.value)).first()
})

const { global } = useAppConfig()
const portrait = computed(() => global.portrait?.src ? global.portrait : undefined)
const images = computed(() => page.value?.images.filter(image =>
  !hasPlaceholder(image.alt) && !image.src.includes('picsum.photos')
) || [])
const experience = computed(() => index.value?.experience.items.filter(item =>
  !hasPlaceholder(item.date, item.position, item.company.name)
) || [])

useSeoMeta({
  title: page.value?.seo?.title || plainHeadline(page.value?.title),
  ogTitle: page.value?.seo?.title || plainHeadline(page.value?.title),
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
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
      name="about"
      :title="page.title"
      :description="page.description"
    />

    <UContainer class="pt-14 md:pt-20">
      <figure
        v-if="portrait"
        class="grid-editorial mb-14 md:mb-20"
      >
        <img
          :src="portrait.src"
          :alt="portrait.alt"
          width="800"
          height="1000"
          loading="lazy"
          class="col-span-4 aspect-4/5 w-full object-cover grayscale md:col-span-4"
        >
        <figcaption class="col-span-4 mt-3 annotation text-muted md:col-span-7 md:col-start-6 md:mt-0 md:self-end">
          {{ t('hero.portrait', { name: global.name }) }}
        </figcaption>
      </figure>

      <EditorialProse :value="page.content" />

      <LedgerGroup
        v-if="experience.length"
        :title="index!.experience.title"
        class="mt-14 md:mt-20"
      >
        <LedgerEntry
          v-for="item in experience"
          :key="item.position + item.company.name"
          :title="`${item.position} ${item.company.name}`"
          :meta="item.date"
          :to="item.company.url !== '#' ? item.company.url : undefined"
        />
      </LedgerGroup>

      <div
        v-if="images.length"
        class="mt-14 grid grid-cols-2 gap-(--grid-gutter) md:mt-20 md:grid-cols-4"
      >
        <figure
          v-for="image in images"
          :key="image.src"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            loading="lazy"
            class="aspect-4/5 w-full object-cover"
          >
          <figcaption class="mt-3 annotation text-muted">
            {{ image.alt }}
          </figcaption>
        </figure>
      </div>
    </UContainer>
  </div>
</template>
