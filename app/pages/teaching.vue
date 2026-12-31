<script setup lang="ts">
const { locale, t } = useI18n()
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
const courses = computed(() => page.value?.courses?.filter(course =>
  !hasPlaceholder(course.code, course.title, course.institution, course.period, course.description)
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
      name="teaching"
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
          size="lg"
        />
      </template>
    </PageHeader>

    <UContainer class="pt-14 md:pt-20">
      <EditorialProse
        v-if="page.content"
        :value="page.content"
      />

      <LedgerGroup
        :title="t('teaching.courses')"
        class="mt-14 md:mt-20"
      >
        <EmptyNote
          v-if="!courses.length"
          :text="t('content.coursesEmpty')"
        />
        <LedgerEntry
          v-for="(course, index) in courses"
          :key="index"
          :title="`${course.code} · ${course.title}`"
          :meta="`${course.institution} · ${course.period}`"
          :to="course.url && course.url !== '#' ? course.url : undefined"
        >
          <p>{{ course.description }}</p>
        </LedgerEntry>
      </LedgerGroup>
    </UContainer>
  </div>
</template>
