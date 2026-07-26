<script setup lang="ts">
const content = useContent()
const contact = computed(() => content.value.contact)
</script>

<template>
  <section id="contact" class="section shell">
    <div class="section__head" data-reveal>
      <h2 class="eyebrow">{{ contact.eyebrow }}</h2>
    </div>

    <div class="section__body">
      <p class="contact__lede" data-reveal>{{ contact.lede }}</p>

      <div class="contact__list">
        <a
          v-for="row in contact.rows"
          :key="row.href"
          class="contact__row"
          :href="row.href"
          :target="row.external ? '_blank' : undefined"
          :rel="row.external ? 'noopener' : undefined"
        >
          <span>{{ row.label }}</span>
          <span aria-hidden="true">{{ row.external ? '↗' : '→' }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
