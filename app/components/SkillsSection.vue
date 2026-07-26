<script setup lang="ts">
const content = useContent()
const skills = computed(() => content.value.skills)
</script>

<template>
  <section id="skills" class="section shell">
    <div class="section__head" data-reveal>
      <h2 class="eyebrow">{{ skills.eyebrow }}</h2>
    </div>

    <div class="section__body">
      <div class="skills">
        <div v-for="s in skills.items" :key="s.label" class="skill" data-reveal>
          <span class="label">{{ s.label }}</span>
          <span class="skill__value"><RichText :segments="s.value" /></span>
        </div>
      </div>
    </div>
  </section>
</template>
