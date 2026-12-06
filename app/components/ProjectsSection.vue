<script setup lang="ts">
const content = useContent()
const projects = computed(() => content.value.projects)

const stripClass = {
  accent: 'card__strip weave',
  terracotta: 'card__strip weave weave--dashed',
  ash: 'card__strip weave weave--ash'
} as const
</script>

<template>
  <section id="projects" class="section shell">
    <div class="section__head" data-reveal>
      <h2 class="eyebrow">{{ projects.eyebrow }}</h2>
      <span class="meta">{{ projects.count }}</span>
    </div>

    <div class="section__body">
      <div class="cards">
        <article v-for="p in projects.items" :key="p.name" class="card" data-reveal>
          <span :class="stripClass[p.strip]" aria-hidden="true" />
          <div
            v-if="p.visual"
            :class="['card__visual', { 'card__visual--top': 'image' in p.visual && p.visual.top }]"
          >
            <SitePhoto
              v-if="'image' in p.visual"
              :name="p.visual.image"
              :alt="p.visual.alt"
              :width="1120"
              :height="560"
            />
            <ol v-else class="card__flow">
              <li v-for="step in p.visual.flow" :key="step">{{ step }}</li>
            </ol>
          </div>
          <div class="card__body">
            <div class="card__head">
              <h3 class="card__name">{{ p.name }}</h3>
              <span class="card__role">{{ p.role }}<br />{{ p.year }}</span>
            </div>
            <p class="card__text">{{ p.text }}</p>
            <p class="tags">
              <span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span>
            </p>
            <a
              v-if="p.link"
              class="link-accent"
              :href="p.link.href"
              target="_blank"
              rel="noopener"
            >{{ p.link.label }}</a>
          </div>
        </article>
      </div>

      <a class="link-quiet" :href="projects.more.href" target="_blank" rel="noopener">
        {{ projects.more.label }}
      </a>

      <div class="learning" data-reveal>
        <h3 class="learning__title">{{ projects.learning.title }}</h3>
        <div class="learning__rows">
          <div v-for="row in projects.learning.rows" :key="row.what" class="learning__row">
            <span class="learning__when">{{ row.when }}</span>
            <span class="learning__what">{{ row.what }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
