<script setup lang="ts">
/** WebP with a JPEG fallback — both generated at build-appropriate sizes. */
defineProps<{
  name: string
  alt: string
  width: number
  height: number
}>()
</script>

<template>
  <picture>
    <source :srcset="`/img/${name}.webp`" type="image/webp" />
    <img
      :src="`/img/${name}.jpeg`"
      :alt="alt"
      :width="width"
      :height="height"
      loading="lazy"
      decoding="async"
    />
  </picture>
</template>
