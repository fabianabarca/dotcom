<script setup lang="ts">
const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: about } = await useAsyncData(`about-${locale.value}`, () =>
  queryCollection(localeCollection('about', locale.value)).first()
)
</script>

<template>
  <section
    v-if="about"
    class="section-t"
  >
    <UContainer>
      <SectionLabel :label="t('home.labels.about')" />

      <div class="grid-editorial mt-10 items-end gap-y-12 md:mt-14">
        <div
          data-reveal
          class="col-span-4 md:col-span-7"
        >
          <h2 class="text-headline text-highlighted">
            <HeadlineText :text="about.title" />
          </h2>
          <ArrowLink
            :to="localePath('about')"
            :label="t('home.aboutLink')"
            class="mt-10"
          />
        </div>

        <figure class="col-span-4 md:col-span-4 md:col-start-9">
          <FigureFeedback class="text-highlighted" />
          <figcaption class="mt-4 border-t border-default pt-3 annotation text-muted">
            {{ t('home.figure') }}
          </figcaption>
        </figure>
      </div>
    </UContainer>
  </section>
</template>
