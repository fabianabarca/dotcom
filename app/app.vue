<script setup lang="ts">
import * as uiLocales from '@nuxt/ui/locale'

const colorMode = useColorMode()
const { locale } = useI18n()

const uiLocale = computed(() => uiLocales[locale.value as 'es' | 'en' | 'pt'])

const color = computed(() => colorMode.value === 'dark' ? '#020618' : 'white')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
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
      <UMain class="relative">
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
