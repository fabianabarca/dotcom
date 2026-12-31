<script setup lang="ts">
defineProps<{
  title: string
  numeric?: boolean
}>()
</script>

<template>
  <section
    data-reveal
    class="grid-editorial gap-y-5 border-t border-inverted pt-4"
  >
    <h2
      data-reveal-part
      class="col-span-4 text-2xl font-semibold tracking-[-0.025em] text-highlighted md:col-span-5 lg:sticky lg:top-[calc(var(--ui-header-height)+1.5rem)] lg:self-start"
      :class="{ 'font-mono font-normal tracking-normal': numeric }"
    >
      {{ title }}
    </h2>
    <div class="col-span-4 md:col-span-7 md:col-start-6">
      <slot />
    </div>
  </section>
</template>
