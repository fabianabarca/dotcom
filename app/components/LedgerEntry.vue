<script setup lang="ts">
defineProps<{
  title: string
  meta?: string
  to?: string
}>()
</script>

<template>
  <article
    data-reveal
    class="group border-b border-default pb-6 pt-5 first:pt-1"
  >
    <p
      v-if="meta"
      class="annotation text-muted"
    >
      {{ meta }}
    </p>
    <h3 class="mt-2 max-w-2xl text-xl font-semibold tracking-[-0.02em] text-highlighted">
      <a
        v-if="to"
        :href="to"
        target="_blank"
        rel="noopener noreferrer"
        class="link-rule"
      >{{ title }}</a>
      <template v-else>
        {{ title }}
      </template>
    </h3>
    <div class="mt-2 max-w-2xl text-muted">
      <slot />
    </div>
  </article>
</template>
