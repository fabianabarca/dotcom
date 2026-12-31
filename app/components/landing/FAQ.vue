<script setup lang="ts">
import type { IndexEsCollectionItem as IndexCollectionItem } from '@nuxt/content'

const props = defineProps<{
  page: IndexCollectionItem
}>()

const { t } = useI18n()

const categories = computed(() => {
  return props.page.faq?.categories.map(category => ({
    title: category.title,
    questions: category.questions.filter(question => !hasPlaceholder(question.label, question.content))
  })).filter(category => category.questions.length > 0) || []
})
</script>

<template>
  <section
    v-if="categories.length"
    class="section-t"
  >
    <UContainer>
      <SectionLabel :label="t('home.labels.questions')" />

      <div class="grid-editorial mt-10 gap-y-10 md:mt-14">
        <div
          data-reveal
          class="col-span-4 md:col-span-5"
        >
          <h2 class="text-title text-highlighted">
            {{ page.faq.title }}
          </h2>
          <p class="mt-6 max-w-md text-deck text-toned">
            {{ page.faq.description }}
          </p>
        </div>

        <div class="col-span-4 space-y-10 md:col-span-6 md:col-start-7">
          <div
            v-for="category in categories"
            :key="category.title"
          >
            <h3 class="border-b border-inverted pb-3 annotation text-muted">
              {{ category.title }}
            </h3>
            <UAccordion
              :items="category.questions"
              trailing-icon="i-lucide-plus"
              :ui="{ trailingIcon: 'group-data-[state=open]:rotate-45' }"
            >
              <template #body="{ item }">
                <AppMarkdown
                  :value="item.content"
                  unwrap
                />
              </template>
            </UAccordion>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
