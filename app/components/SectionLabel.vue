<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <div class="flex items-center gap-4 annotation text-muted">
    <span class="numbered-item text-primary" />
    <span class="text-highlighted">{{ label }}</span>
    <span
      class="h-px flex-1 bg-(--ui-border)"
      aria-hidden="true"
    />
    <slot />
  </div>
</template>
