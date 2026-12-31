<script setup lang="ts">
import pele, { Pele } from 'comark-pele/vue'

defineProps<{
  value: string
  unwrap?: boolean
}>()
</script>

<template>
  <Markdown
    :value
    :unwrap
    :components="{ Pele }"
    :plugins="[pele()]"
  />
</template>
