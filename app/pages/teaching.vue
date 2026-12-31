<script setup lang="ts">
const { locale } = useI18n()
const { data: page } = await useAsyncData(`teaching-${locale.value}`, () => {
  return queryCollection(localeCollection('pages', locale.value)).path(`/${locale.value}/teaching`).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { global } = useAppConfig()

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
        links: 'justify-start'
      }"
    >
      <template #links>
        <UButton
          v-if="page.links?.length"
          :to="`mailto:${global.email}`"
          v-bind="page.links[0]"
        />
      </template>
    </UPageHero>
    <UPageSection :ui="{ container: '!pt-0' }">
      <div class="space-y-8">
        <div
          v-for="(course, index) in page.courses"
          :key="index"
          class="group relative pl-6 border-l border-default"
        >
          <NuxtLink
            v-if="course.url"
            :to="course.url"
            target="_blank"
            class="absolute inset-0"
          />
          <div class="mb-1 text-sm font-medium text-muted">
            <span>{{ course.institution }}</span>
            <span class="mx-1">·</span>
            <span>{{ course.period }}</span>
          </div>
          <h3 class="text-lg font-semibold text-highlighted">
            {{ course.code }} · {{ course.title }}
          </h3>
          <p class="text-sm text-muted mt-1">
            {{ course.description }}
          </p>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
