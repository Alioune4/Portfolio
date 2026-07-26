<script setup lang="ts">
const content = useContent()
const hero = computed(() => content.value.hero)
</script>

<template>
  <section id="top" class="hero shell">
    <span class="bogolan-edge" aria-hidden="true" />

    <div class="hero__col">
      <p class="badge">
        <span class="badge__dot" aria-hidden="true" />
        <span class="badge__text">{{ hero.badge }}</span>
      </p>

      <div>
        <p class="hero__greeting">
          {{ hero.greeting }}<span>{{ hero.greetingSuffix }}</span>
        </p>
        <!-- One word per line on mobile; the first break is dropped on desktop
             so it reads "Papa Alioune / Touré" as in the comp. -->
        <h1 class="hero__name">
          <template v-for="(word, i) in hero.name" :key="word">
            <span>{{ word }}</span><template v-if="i < hero.name.length - 1">&nbsp;<br /></template>
          </template>
        </h1>
      </div>

      <span class="weave weave--short" aria-hidden="true" />

      <p class="hero__lede"><RichText :segments="hero.lede" /></p>

      <div class="hero__actions">
        <a class="link-accent hero__cta" href="#projects">{{ hero.ctaProjects }}</a>
        <a class="link-quiet" href="/cv/papa-alioune-toure-en.pdf" download>{{ hero.ctaCv }}</a>
      </div>

      <p class="hero__stack">
        <span v-for="tech in hero.stack" :key="tech" class="tag">{{ tech }}</span>
      </p>

      <p class="hero__origin">{{ hero.origin }}</p>
    </div>

    <div class="hero__aside">
      <div class="portrait">
        <img :src="'/img/avatar.svg'" :alt="hero.portraitAlt" width="420" height="480" />
        <span class="portrait__note">{{ hero.portraitNote }}</span>
      </div>
      <div class="facts">
        <div v-for="f in hero.facts" :key="f.key" class="facts__row">
          <span class="facts__key">{{ f.key }}</span>
          <span class="facts__value">{{ f.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
