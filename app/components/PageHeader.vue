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
</script>

<template>
  <header>
    <UContainer class="pt-6 md:pt-8">
      <div class="enter flex items-baseline justify-between gap-6 annotation text-muted">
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

      <h1
        class="enter mt-12 max-w-[17ch] text-headline text-highlighted md:mt-20"
        style="--enter-step: 1"
      >
        <HeadlineText :text="title" />
      </h1>

      <div
        class="enter-rule mt-10 h-px bg-inverted md:mt-14"
        style="--enter-step: 3"
      />

      <div
        v-if="description || $slots.default"
        class="enter grid-editorial pt-6 md:pt-8"
        style="--enter-step: 4"
      >
        <div class="col-span-4 md:col-span-7 md:col-start-6">
          <p
            v-if="description"
            class="max-w-2xl text-deck text-toned"
          >
            {{ description }}
          </p>
          <div
            v-if="$slots.default"
            class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <slot />
          </div>
        </div>
      </div>
    </UContainer>
  </header>
</template>
