<script setup lang="ts">
import type { IndexEsCollectionItem as IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { global } = useAppConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const sections = useSiteSections()

const contents = computed(() => sections.value.slice(0, 5))

const root = useTemplateRef<HTMLElement>('root')

// The nameplate is there from the first paint; the rest of the page composes around it.
useIntro(root, 'hero', ({ timeline, first, add }) => {
  add('rule', 'rule', 0)
  add('strip', 'fade', 60)
  add('statement', 'rise', 140, { duration: MOTION.intro })
  add('lede', 'rise', 240, { duration: MOTION.intro })
  add('actions', 'rise', 340)
  add('figure', 'fade', 200)
  add('contents', 'rise', 520, { stagger: 55 })

  // The monogram is constructed once per visit: with the intro if it is on screen, otherwise when it is reached.
  const monogram = root.value?.querySelector('[data-intro~="figure"] svg')
  if (first && monogram) {
    const construction = constructMonogram(monogram)
    if (mostlyVisible(monogram)) timeline.sync(construction, 380)
    else onFirstEnter(monogram, () => construction.play(), 0.2)
  }
})
const portrait = computed(() => global.portrait?.src ? global.portrait : undefined)
</script>

<template>
  <section ref="root">
    <UContainer class="pt-6 md:pt-8">
      <div
        data-intro="strip"
        class="flex items-baseline justify-between gap-6 annotation text-muted"
      >
        <span>{{ t('site.kind') }}</span>
        <span class="hidden lg:inline">{{ t('site.disciplines') }}</span>
        <span
          v-if="global.location"
          class="hidden sm:inline"
        >{{ global.location.label }} · {{ global.location.coordinates }}</span>
      </div>

      <div class="nameplate-box mt-8 md:mt-10">
        <h1 class="nameplate text-highlighted">
          {{ global.name }}
        </h1>
      </div>
      <div
        data-intro="rule"
        class="mt-6 h-px bg-inverted md:mt-8"
      />

      <div class="grid-editorial gap-y-12 pb-12 pt-8 md:pb-20 md:pt-12">
        <div class="col-span-4 md:col-span-7">
          <p
            data-intro="statement"
            class="text-statement text-highlighted"
          >
            <HeadlineText :text="page.title" />
          </p>
          <p
            data-intro="lede"
            class="mt-8 max-w-xl text-deck text-toned"
          >
            {{ page.description }}
          </p>
          <div
            data-intro="actions"
            class="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <UButton
              v-if="page.hero.links[0]"
              v-bind="page.hero.links[0]"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
            />
            <ArrowLink
              :to="localePath('contact')"
              :label="t('hero.contact')"
            />
          </div>
        </div>

        <figure
          data-intro="figure"
          class="col-span-4 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9"
        >
          <template v-if="portrait">
            <img
              :src="portrait.src"
              :alt="portrait.alt"
              width="800"
              height="1000"
              fetchpriority="high"
              class="aspect-4/5 w-full object-cover grayscale transition-[filter] duration-700 ease-editorial hover:grayscale-0"
            >
            <figcaption class="mt-3 annotation text-muted">
              {{ t('hero.portrait', { name: global.name }) }}
            </figcaption>
          </template>
          <template v-else>
            <div class="border border-default">
              <FigureMonogram />
            </div>
            <figcaption class="mt-3 annotation text-muted">
              {{ t('hero.figure') }}
            </figcaption>
          </template>
        </figure>
      </div>
    </UContainer>

    <nav
      class="border-y border-default"
      :aria-label="t('hero.contents')"
    >
      <UContainer>
        <ol class="grid grid-cols-2 md:grid-cols-5">
          <li
            v-for="section in contents"
            :key="section.name"
            data-intro="contents"
            class="contents-item border-default"
          >
            <NuxtLink
              :to="section.to"
              class="contents-link group relative flex h-full flex-col justify-between gap-8 py-5 pr-4 transition-colors hover:text-primary md:py-6"
            >
              <span class="flex items-center justify-between annotation text-muted transition-colors group-hover:text-primary">
                {{ section.folio }}
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4 transition-transform duration-200 ease-editorial group-hover:translate-x-1 group-focus-visible:translate-x-1"
                />
              </span>
              <span class="text-lg font-semibold tracking-tight text-highlighted transition-colors group-hover:text-primary lg:text-xl">
                {{ section.label }}
              </span>
            </NuxtLink>
          </li>
        </ol>
      </UContainer>
    </nav>
  </section>
</template>

<style scoped>
/* A bar in the accent grows along the top edge of the hovered or focused entry */
.contents-link::before {
  content: '';
  position: absolute;
  inset: -1px 0 auto;
  height: 2px;
  background-color: var(--ui-primary);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--motion-micro) var(--ease-editorial);
}

.contents-link:is(:hover, :focus-visible)::before {
  transform: scaleX(1);
}

.nameplate-box {
  container-type: inline-size;
}

/* One word per line on small screens; a single fitted line from 48rem up */
.nameplate {
  font-size: 23.6cqw;
  font-weight: 800;
  line-height: 0.86;
  letter-spacing: -0.055em;
  word-spacing: 100vw;
}

.contents-item {
  padding-left: 1rem;
  border-left-width: 1px;
}

.contents-item:nth-child(odd) {
  padding-left: 0;
  border-left-width: 0;
}

.contents-item:nth-child(n + 3) {
  border-top-width: 1px;
}

@media (width >= 48rem) {
  .nameplate {
    font-size: 9.2cqw;
    line-height: 1;
    white-space: nowrap;
    word-spacing: normal;
  }

  .contents-item,
  .contents-item:nth-child(odd),
  .contents-item:nth-child(n + 3) {
    padding-left: 1.25rem;
    border-left-width: 1px;
    border-top-width: 0;
  }

  .contents-item:first-child {
    padding-left: 0;
    border-left-width: 0;
  }
}
</style>
