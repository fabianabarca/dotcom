<script setup lang="ts">
import type { SectionName } from '~/composables/useNavLinks'

const props = defineProps<{
  name: SectionName
  title: string
  description?: string
}>()

const { t } = useI18n()
const localePath = useLocalePath()
const sections = useSiteSections()

const section = computed(() => sections.value.find(item => item.name === props.name))

const root = useTemplateRef<HTMLElement>('root')

// The headline is there from the first paint; the rule and the introduction follow it.
useIntro(root, 'page', ({ add }) => {
  add('rule', 'rule', 0)
  add('deck', 'rise', 140, { duration: MOTION.intro })
  add('actions', 'rise', 240)
})
</script>

<template>
  <header ref="root">
    <UContainer class="pt-6 md:pt-8">
      <div class="flex items-baseline justify-between gap-6 annotation text-muted">
        <nav
          :aria-label="t('breadcrumb')"
          class="flex items-baseline gap-2"
        >
          <NuxtLink
            :to="localePath('index')"
            class="transition-colors hover:text-primary"
          >
            {{ t('nav.home') }}
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <span
            class="text-highlighted"
            aria-current="page"
          >{{ section?.label }}</span>
        </nav>
        <span aria-hidden="true">{{ section?.folio }} / {{ String(sections.length).padStart(2, '0') }}</span>
      </div>

      <h1 class="mt-12 max-w-[17ch] text-headline text-highlighted md:mt-20">
        <HeadlineText :text="title" />
      </h1>

      <div
        data-intro="rule"
        class="mt-10 h-px bg-inverted md:mt-14"
      />

      <div
        v-if="description || $slots.default"
        class="grid-editorial pt-6 md:pt-8"
      >
        <div class="col-span-4 md:col-span-7 md:col-start-6">
          <p
            v-if="description"
            data-intro="deck"
            class="max-w-2xl text-deck text-toned"
          >
            {{ description }}
          </p>
          <div
            v-if="$slots.default"
            data-intro="actions"
            class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <slot />
          </div>
        </div>
      </div>
    </UContainer>
  </header>
</template>
