<script setup lang="ts">
const props = defineProps<{
  name: 'research' | 'contact'
}>()
const { locale } = useI18n()
const { data: page } = await useAsyncData(`${props.name}-${locale.value}`, () =>
  queryCollection(localeCollection('pages', locale.value)).path(`/${locale.value}/${props.name}`).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({
  title: page.value.seo?.title || plainHeadline(page.value.title),
  ogTitle: page.value.seo?.title || plainHeadline(page.value.title),
  description: page.value.seo?.description || page.value.description,
  ogDescription: page.value.seo?.description || page.value.description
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
      :name="name"
      :title="page.title"
      :description="page.description"
    >
      <template
        v-if="page.links?.length"
        #default
      >
        <UButton
          v-for="link in page.links"
          :key="link.label"
          v-bind="link"
          size="lg"
        />
      </template>
    </PageHeader>
    <UContainer
      v-if="page.content"
      class="pt-14 md:pt-20"
    >
      <EditorialProse :value="page.content" />
    </UContainer>
  </div>
</template>
