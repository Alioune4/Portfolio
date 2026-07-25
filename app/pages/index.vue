<script setup lang="ts">
const content = useContent()
</script>

<template>
  <div>
    <a class="skip-link" href="#main">{{ content.header.skip }}</a>

    <SiteHeader />

    <main id="main">
      <HeroSection />

      <div class="weave-band" aria-hidden="true">
        <span class="weave" />
        <span class="weave--terracotta" />
      </div>

      <ProjectsSection />
      <hr class="rule" />
      <ExperienceSection />
      <hr class="rule" />
      <SkillsSection />
      <hr class="rule" />
      <BeyondSection />
      <hr class="rule" />
      <ContactSection />
    </main>

    <SiteFooter />
  </div>
</template>
