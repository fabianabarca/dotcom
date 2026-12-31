<script setup lang="ts">
import type { IndexEsCollectionItem as IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { t } = useI18n()
</script>

<template>
  <section class="section-t">
    <UContainer>
      <SectionLabel :label="t('home.labels.work')" />

      <div class="grid-editorial mt-10 gap-y-12 md:mt-14">
        <div
          data-reveal
          class="col-span-4 md:col-span-5"
        >
          <h2 class="text-title text-highlighted">
            {{ page.lab.title }}
          </h2>
          <p class="mt-6 max-w-md text-deck text-toned">
            {{ page.lab.description }}
          </p>
          <ul class="mt-8 flex flex-col items-start gap-3 text-sm">
            <li
              v-for="link in page.lab.links"
              :key="link.to"
            >
              <ArrowLink
                :to="link.to!"
                :label="link.label"
                :target="link.target"
                icon="i-lucide-arrow-up-right"
              />
            </li>
          </ul>
        </div>

        <div class="col-span-4 md:col-span-6 md:col-start-7">
          <div
            data-reveal="rule"
            class="h-px bg-inverted"
            aria-hidden="true"
          />
          <ol>
            <li
              v-for="(area, index) in page.lab.areas"
              :key="area.title"
              data-reveal
              class="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-default py-6 md:grid-cols-[4rem_1fr] md:py-7"
            >
              <span
                data-reveal-part="fade"
                class="pt-1.5 annotation text-primary"
              >{{ String.fromCharCode(65 + index) }}</span>
              <div>
                <h3
                  data-reveal-part
                  class="text-xl font-semibold tracking-[-0.02em] text-highlighted md:text-2xl"
                >
                  {{ area.title }}
                </h3>
                <p
                  data-reveal-part
                  class="mt-2 max-w-lg text-muted"
                >
                  {{ area.description }}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </UContainer>
  </section>
</template>
