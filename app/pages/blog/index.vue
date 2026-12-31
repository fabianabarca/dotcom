<script setup lang="ts">
const { locale, t } = useI18n()
const { data: page } = await useAsyncData(`blog-page-${locale.value}`, () => {
  return queryCollection(localeCollection('pages', locale.value)).path(`/${locale.value}/blog`).first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}
const { data: posts } = await useAsyncData(`blogs-${locale.value}`, () =>
  queryCollection(localeCollection('blog', locale.value)).where('draft', '=', false).order('date', 'DESC').all()
)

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
      name="blog"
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

    <UContainer class="pt-14 md:pt-20">
      <EditorialProse
        v-if="page.content"
        :value="page.content"
      />

      <LedgerGroup
        :title="t('home.labels.notes')"
        class="mt-14 md:mt-20"
      >
        <EmptyNote
          v-if="!posts?.length"
          :text="t('content.notesEmpty')"
        />
        <ol v-else>
          <li
            v-for="post in posts"
            :key="post.path"
          >
            <PostEntry
              :post="post"
              class="first:pt-1"
            />
          </li>
        </ol>
      </LedgerGroup>
    </UContainer>
  </div>
</template>
