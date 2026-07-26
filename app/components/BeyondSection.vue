<script setup lang="ts">
const content = useContent()
const beyond = computed(() => content.value.beyond)
</script>

<template>
  <section id="beyond" class="section shell">
    <div class="section__head" data-reveal>
      <h2 class="eyebrow">{{ beyond.eyebrow }}</h2>
    </div>

    <div class="section__body">
      <div class="beyond__feature" data-reveal>
        <div class="beyond__media">
          <div class="beyond__frames">
            <div class="frame frame--wide">
              <SitePhoto name="iesf-team" :alt="beyond.teamAlt" :width="1400" :height="1050" />
            </div>
            <div class="frame frame--tall">
              <SitePhoto name="iesf-corridor" :alt="beyond.corridorAlt" :width="900" :height="1200" />
            </div>
          </div>
          <p class="beyond__caption">{{ beyond.caption }}</p>
        </div>

        <div class="beyond__copy">
          <h3 class="beyond__title">{{ beyond.title }}</h3>
          <p class="beyond__text"><RichText :segments="beyond.text" /></p>
        </div>
      </div>

      <hr class="rule" />

      <div class="beyond__pair">
        <div v-for="item in beyond.items" :key="item.kicker" class="beyond__item" data-reveal>
          <div class="beyond__thumb">
            <SitePhoto :name="item.image" :alt="item.alt" :width="800" :height="1067" />
          </div>
          <div class="beyond__item-copy">
            <p class="beyond__kicker">{{ item.kicker }}</p>
            <p class="beyond__note">{{ item.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
