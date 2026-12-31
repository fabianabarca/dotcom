<script setup lang="ts">
const navLinks = useNavLinks()
const { t } = useI18n()
</script>

<template>
  <div
    id="top"
    class="flex min-h-screen flex-col"
  >
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-inverted focus:px-4 focus:py-2 focus:text-sm focus:text-inverted"
    >
      {{ t('skip') }}
    </a>
    <AppHeader :links="navLinks" />
    <slot />
    <AppFooter />
  </div>
</template>
