<script setup lang="ts">
import type { IndexEsCollectionItem as IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: posts } = await useAsyncData(`index-blogs-${locale.value}`, () =>
  queryCollection(localeCollection('blog', locale.value)).where('draft', '=', false).order('date', 'DESC').limit(3).all()
)
</script>

<template>
  <section class="section-t">
    <UContainer>
      <SectionLabel :label="t('home.labels.notes')" />

      <div class="grid-editorial mt-10 gap-y-10 md:mt-14">
        <div
          data-reveal
          class="col-span-4 md:col-span-5"
        >
          <h2 class="text-title text-highlighted">
            {{ page.blog.title }}
          </h2>
          <p class="mt-6 max-w-md text-deck text-toned">
            {{ page.blog.description }}
          </p>
          <ArrowLink
            :to="localePath('blog')"
            :label="t('home.notesLink')"
            class="mt-8 text-sm"
          />
        </div>

        <div class="col-span-4 md:col-span-6 md:col-start-7">
          <ol
            v-if="posts?.length"
            class="border-t border-inverted"
          >
            <li
              v-for="post in posts"
              :key="post.path"
            >
              <PostEntry :post="post" />
            </li>
          </ol>
          <EmptyNote
            v-else
            :text="t('content.notesEmpty')"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
