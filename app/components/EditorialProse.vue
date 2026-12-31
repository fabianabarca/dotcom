<script setup lang="ts">
defineProps<{
  value: string
}>()

const root = useTemplateRef<HTMLElement>('root')

// The headings are rendered from Markdown, so they are marked for the page's scroll reveals here.
onMounted(() => {
  if (!motionAllowed()) return
  root.value?.querySelectorAll('.comark-content > h2 > a').forEach(heading => heading.setAttribute('data-reveal', ''))
})
</script>

<template>
  <div
    ref="root"
    class="prose-editorial"
  >
    <AppMarkdown :value="value" />
  </div>
</template>
