<script setup lang="ts">
withDefaults(defineProps<{
  to: string
  label: string
  target?: string
  icon?: string
}>(), {
  target: undefined,
  icon: 'i-lucide-arrow-right'
})
</script>

<template>
  <ULink
    :to="to"
    :target="target"
    raw
    class="group/arrow inline-flex items-center gap-2 font-medium tracking-tight text-highlighted link-rule"
  >
    {{ label }}
    <UIcon
      :name="icon"
      class="size-4 shrink-0 transition-transform duration-300 ease-editorial group-hover/arrow:translate-x-1 motion-reduce:transition-none"
    />
  </ULink>
</template>
