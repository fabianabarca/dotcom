<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <p
    data-reveal="fade"
    class="flex items-center gap-3 border border-dashed border-accented px-4 py-3.5 annotation text-muted"
  >
    <span
      class="size-1.5 shrink-0 border border-current"
      aria-hidden="true"
    />
    {{ text }}
  </p>
</template>
