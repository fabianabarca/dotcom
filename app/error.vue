<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

const { locale, t } = useI18n()

useHead({
  htmlAttrs: {
    lang: locale
  }
})

useSeoMeta({
  title: t('error.title'),
  description: t('error.description')
})

const { navigation, files } = await useSiteSearch()
const navLinks = useNavLinks()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader :links="navLinks" />

    <UMain>
      <UContainer>
        <UError
          :error="error"
          :ui="{
            root: 'items-start text-left',
            statusCode: 'annotation text-primary',
            statusMessage: 'mt-6 text-headline',
            message: 'mt-6 text-deck text-toned',
            links: 'justify-start'
          }"
        />
      </UContainer>
    </UMain>

    <AppFooter />

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        shortcut="meta_k"
        :navigation="navigation"
        :links="navLinks"
        :fuse="{ resultLimit: 42 }"
      />
    </ClientOnly>

    <UToaster />
  </div>
</template>
