<script setup lang="ts">
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { data: projects } = await useAsyncData(`featured-projects-${locale.value}`, () =>
  queryCollection(localeCollection('projects', locale.value)).order('date', 'DESC').limit(3).all()
)
</script>

<template>
  <section
    v-if="projects?.length"
    class="section-t"
  >
    <UContainer>
      <SectionLabel :label="t('home.labels.projects')" />

      <div
        data-reveal
        class="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mt-14"
      >
        <h2 class="text-title text-highlighted">
          {{ t('projects.featured') }}
        </h2>
        <ArrowLink
          :to="localePath('projects')"
          :label="t('projects.viewAll')"
          class="text-sm"
        />
      </div>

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
    </UContainer>
  </section>
</template>
