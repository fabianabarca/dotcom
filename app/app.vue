<script setup lang="ts">
import { en, es, pt } from '@nuxt/ui/locale'

const colorMode = useColorMode()
const { locale } = useI18n()

const uiLocales = { en, es, pt }
const uiLocale = computed(() => uiLocales[locale.value as keyof typeof uiLocales])

const color = computed(() => colorMode.value === 'dark' ? '#181715' : '#f6f3eb')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }
  ],
  htmlAttrs: {
    lang: locale
  }
})

useSeoMeta({
  titleTemplate: '%s - Fabián Abarca',
  twitterCard: 'summary_large_image'
})

const { navigation, files } = await useSiteSearch()
const navLinks = useNavLinks()
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <UMain
        id="main"
        class="relative"
      >
        <NuxtPage />
      </UMain>
    </NuxtLayout>

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        :navigation="navigation"
        shortcut="meta_k"
        :links="navLinks"
        :fuse="{ resultLimit: 42 }"
      />
    </ClientOnly>
  </UApp>
</template>
