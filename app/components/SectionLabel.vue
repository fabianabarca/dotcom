<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <div
    data-reveal
    class="flex items-center gap-4 annotation text-muted"
  >
    <span
      data-reveal-part="fade"
      class="numbered-item text-primary"
    />
    <span
      data-reveal-part="fade"
      class="text-highlighted"
    >{{ label }}</span>
    <span
      data-reveal-part="rule"
      class="h-px flex-1 bg-(--ui-border)"
      aria-hidden="true"
    />
    <slot />
  </div>
</template>
