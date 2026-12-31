<script setup lang="ts">
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const flags: Record<string, string> = {
  es: 'i-circle-flags-cr',
  en: 'i-circle-flags-us',
  pt: 'i-circle-flags-br'
}

const items = computed(() =>
  locales.value.map(item => ({
    label: item.name ?? item.code,
    icon: flags[item.code],
    to: switchLocalePath(item.code),
    active: item.code === locale.value
  }))
)
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'end' }"
  >
    <UButton
      icon="i-lucide-globe"
      color="neutral"
      variant="ghost"
      size="sm"
      class="rounded-full"
      :aria-label="t('language')"
    />
  </UDropdownMenu>
</template>
