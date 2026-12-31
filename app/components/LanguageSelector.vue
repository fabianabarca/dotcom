<script setup lang="ts">
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <nav
    :aria-label="t('language')"
    class="flex items-center gap-0.5 annotation"
  >
    <template
      v-for="(item, index) in locales"
      :key="item.code"
    >
      <span
        v-if="index"
        aria-hidden="true"
        class="text-dimmed"
      >/</span>
      <NuxtLink
        :to="switchLocalePath(item.code)"
        :hreflang="item.language"
        :lang="item.code"
        :aria-label="item.name"
        :aria-current="item.code === locale ? 'true' : undefined"
        class="inline-flex h-7 min-w-7 items-center justify-center transition-colors"
        :class="item.code === locale ? 'text-highlighted font-medium' : 'text-muted hover:text-primary'"
      >
        {{ item.code }}
      </NuxtLink>
    </template>
  </nav>
</template>
