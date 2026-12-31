<script setup lang="ts">
const { locale } = useI18n()
const { data: page } = await useAsyncData(`index-${locale.value}`, () => {
  return queryCollection(localeCollection('index', locale.value)).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo.title || plainHeadline(page.value?.title),
  ogTitle: page.value?.seo.title || plainHeadline(page.value?.title),
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description
})

const root = useTemplateRef<HTMLElement>('root')

useReveal(root)
</script>

<template>
  <div
    v-if="page"
    ref="root"
    class="numbered"
  >
    <LandingHero :page />
    <LandingWork :page />
    <LandingProjects />
    <LandingBlog :page />
    <LandingAbout />
    <LandingFAQ :page />
  </div>
</template>
