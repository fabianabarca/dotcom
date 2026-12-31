<script setup lang="ts">
const { locale, t } = useI18n()

const { data: page } = await useAsyncData(`projects-page-${locale.value}`, () => {
  return queryCollection(localeCollection('pages', locale.value)).path(`/${locale.value}/projects`).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: projects } = await useAsyncData(`projects-${locale.value}`, () => {
  return queryCollection(localeCollection('projects', locale.value)).order('date', 'DESC').all()
})

const { global } = useAppConfig()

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
      name="projects"
      :title="page.title"
      :description="page.description"
    >
      <UButton
        v-if="page.links?.[1]"
        v-bind="page.links[1]"
        :to="`mailto:${global.email}`"
        color="neutral"
        size="lg"
        trailing-icon="i-lucide-arrow-up-right"
      />
    </PageHeader>

    <UContainer class="pt-14 md:pt-20">
      <EditorialProse
        v-if="page.content"
        :value="page.content"
      />

      <section
        v-if="projects?.length"
        class="mt-(--space-section)"
      >
        <h2
          data-reveal
          class="text-title text-highlighted"
        >
          {{ t('projects.other') }}
        </h2>
        <div class="mt-8 md:mt-10">
          <div
            data-reveal="rule"
            class="h-px bg-inverted"
            aria-hidden="true"
          />
          <ProjectEntry
            v-for="(project, index) in projects"
            :key="project.id"
            :project="project"
            :index="index"
            heading="h3"
          />
        </div>
      </section>
    </UContainer>
  </div>
</template>
