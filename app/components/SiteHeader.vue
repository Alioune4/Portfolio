<script setup lang="ts">
const content = useContent()
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const open = ref(false)

const sections = computed(() => [
  { num: '01', id: 'projects', label: content.value.nav.projects },
  { num: '02', id: 'experience', label: content.value.nav.experience },
  { num: '03', id: 'skills', label: content.value.nav.skills },
  { num: '04', id: 'beyond', label: content.value.nav.beyond },
  { num: '05', id: 'contact', label: content.value.nav.contact }
])

const cvHref = '/cv/papa-alioune-toure-fr.pdf'
</script>

<template>
  <header class="header">
    <div class="header__inner shell">
      <a href="#top" class="header__mark">PAT</a>

      <nav class="header__nav" :aria-label="content.nav.projects">
        <a v-for="s in sections" :key="s.id" :href="`#${s.id}`">
          <span>{{ s.num }}</span>&nbsp; {{ s.label }}
        </a>
        <span class="header__divider" />
        <span class="lang">
          <NuxtLink :to="switchLocalePath('fr')" :aria-current="locale === 'fr'" hreflang="fr">FR</NuxtLink>
          <span class="lang__sep">/</span>
          <NuxtLink :to="switchLocalePath('en')" :aria-current="locale === 'en'" hreflang="en">EN</NuxtLink>
        </span>
        <a class="header__cv" :href="cvHref" download>{{ content.header.cv }}</a>
      </nav>

      <div class="header__right">
        <span class="lang">
          <NuxtLink :to="switchLocalePath('fr')" :aria-current="locale === 'fr'" hreflang="fr">FR</NuxtLink>
          <span class="lang__sep">/</span>
          <NuxtLink :to="switchLocalePath('en')" :aria-current="locale === 'en'" hreflang="en">EN</NuxtLink>
        </span>

        <button
          v-if="!open"
          class="menu-toggle"
          type="button"
          :aria-label="content.header.menu"
          aria-expanded="false"
          aria-controls="site-menu"
          @click="open = true"
        >
          <span /><span />
        </button>
        <button
          v-else
          class="menu-toggle__close"
          type="button"
          aria-expanded="true"
          aria-controls="site-menu"
          @click="open = false"
        >
          {{ content.header.close }}
        </button>
      </div>
    </div>

    <nav v-if="open" id="site-menu" class="menu" :aria-label="content.nav.contact">
      <span class="bogolan-edge" aria-hidden="true" />
      <a
        v-for="s in sections"
        :key="s.id"
        class="menu__link"
        :href="`#${s.id}`"
        @click="open = false"
      >
        <span class="menu__num">{{ s.num }}</span>
        <span class="menu__name">{{ s.label }}</span>
      </a>
      <div class="menu__foot">
        <a class="btn-solid" :href="cvHref" download>{{ content.hero.ctaCv }}</a>
        <span class="weave weave--fine" aria-hidden="true" />
      </div>
    </nav>
  </header>
</template>
