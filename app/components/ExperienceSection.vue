<script setup lang="ts">
const content = useContent()
const xp = computed(() => content.value.experience)
</script>

<template>
  <section id="experience" class="section shell">
    <div class="section__head" data-reveal>
      <h2 class="eyebrow">{{ xp.eyebrow }}</h2>
    </div>

    <div class="section__body">
      <div class="jobs">
        <article v-for="job in xp.jobs" :key="job.company" class="job" data-reveal>
          <div class="job__meta">
            <h3 class="job__company">{{ job.company }}</h3>
            <p class="job__title">{{ job.title }}</p>
            <span class="job__dates">{{ job.dates }}</span>
          </div>
          <div class="job__main">
            <p class="job__text"><RichText :segments="job.text" /></p>
            <p class="tags">
              <span v-for="t in job.tags" :key="t" class="tag">{{ t }}</span>
            </p>
          </div>
        </article>
      </div>

      <div class="education-row">
        <p class="education">{{ xp.education }}</p>
        <a class="link-accent" href="/cv/papa-alioune-toure-en.pdf" download>{{ xp.cv }}</a>
      </div>
    </div>
  </section>
</template>
