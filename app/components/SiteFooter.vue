<script setup lang="ts">
const content = useContent()
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <footer>
    <div class="weave-band" aria-hidden="true">
      <span class="weave weave--fine" />
      <span class="weave--terracotta" />
    </div>
    <div class="footer shell">
      <p class="footer__note">{{ content.footer.note }}</p>
      <div class="footer__row">
        <span class="footer__copy">{{ content.footer.copy }}</span>
        <span class="lang">
          <NuxtLink :to="switchLocalePath('fr')" :aria-current="locale === 'fr'" hreflang="fr">FR</NuxtLink>
          <span class="lang__sep">/</span>
          <NuxtLink :to="switchLocalePath('en')" :aria-current="locale === 'en'" hreflang="en">EN</NuxtLink>
        </span>
      </div>
    </div>
  </footer>
</template>
