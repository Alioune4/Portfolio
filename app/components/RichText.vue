<script setup lang="ts">
import type { Segment } from '~/content/types'

defineProps<{ segments: Segment[] }>()
</script>

<template>
  <template v-for="(seg, i) in segments" :key="i">
    <span v-if="seg.k === 'strong'" class="strong">{{ seg.t }}</span>
    <span v-else-if="seg.k === 'dim'" class="dim">{{ seg.t }}</span>
    <code v-else-if="seg.k === 'code'">{{ seg.t }}</code>
    <template v-else>{{ seg.t }}</template>
  </template>
</template>
