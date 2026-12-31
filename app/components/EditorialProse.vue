<script setup lang="ts">
defineProps<{
  value: string
}>()
</script>

<template>
  <div class="prose-editorial">
    <AppMarkdown :value="value" />
  </div>
</template>
