<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const props = defineProps<{
  links: NavigationMenuItem[]
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const home = computed(() => localePath('index'))
// The wordmark already links home, so the desktop navigation leaves it out.
const desktopLinks = computed(() => props.links.filter(link => link.to !== home.value))
const menuLinks = computed(() => props.links.flatMap(link => link.children?.length ? link.children : [link]))
</script>

<template>
  <UHeader
    title="Fabián Abarca"
    :to="home"
    :ui="{
      root: 'bg-default backdrop-blur-none',
      title: 'items-center gap-2.5 text-[0.9375rem] font-semibold tracking-tight',
      right: 'gap-2 sm:gap-4',
      body: 'p-5 sm:p-8'
    }"
  >
    <template #title>
      <AppLogo class="h-3.5 w-auto text-primary" />
      Fabián Abarca
    </template>

    <UNavigationMenu
      :items="desktopLinks"
      variant="link"
      color="neutral"
      highlight
      highlight-color="primary"
      content-orientation="vertical"
      :ui="{
        link: 'nav-mark px-3 text-[0.8125rem] tracking-tight after:inset-x-3 after:-bottom-[17px] after:h-0.5 after:rounded-none',
        linkLeadingIcon: 'hidden',
        linkTrailingIcon: 'size-4',
        viewport: 'shadow-none ring-accented',
        childLinkIcon: 'hidden',
        childLink: 'px-3 py-2.5'
      }"
    />

    <template #right>
      <LanguageSelector class="hidden sm:flex" />
      <ColorModeButton />
    </template>

    <template #body>
      <nav :aria-label="t('hero.contents')">
        <ol
          class="border-t border-inverted"
          style="counter-reset: section -1"
        >
          <li
            v-for="link in menuLinks"
            :key="String(link.to)"
            class="border-b border-default"
          >
            <NuxtLink
              :to="link.to"
              class="group flex items-baseline gap-4 py-4 text-3xl font-semibold tracking-[-0.03em] text-highlighted"
              exact-active-class="text-primary"
            >
              <span class="numbered-item annotation w-6 text-muted" />
              {{ link.label }}
            </NuxtLink>
          </li>
        </ol>
      </nav>
      <LanguageSelector class="mt-8 sm:hidden" />
    </template>
  </UHeader>
</template>
