<script setup lang="ts">
const content = useContent()
const { locale } = useI18n()
const localeHead = useLocaleHead()
const siteUrl = useRuntimeConfig().public.siteUrl

useHead(() => ({
  htmlAttrs: { lang: locale.value, ...localeHead.value.htmlAttrs },
  link: localeHead.value.link,
  meta: localeHead.value.meta,
  script: [
    {
      // Person schema so a recruiter searching the name gets a structured result.
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Papa Alioune Touré',
        jobTitle: 'Software engineer',
        email: 'mailto:papalioune1@gmail.com',
        worksFor: { '@type': 'Organization', name: '360Learning' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'EPITA' },
        knowsLanguage: ['fr', 'en', 'wo'],
        sameAs: [
          'https://github.com/Alioune4',
          'https://www.linkedin.com/in/papa-alioune-toure-epita'
        ]
      })
    }
  ]
}))

useSeoMeta({
  title: () => content.value.meta.title,
  description: () => content.value.meta.description,
  ogTitle: () => content.value.meta.title,
  ogDescription: () => content.value.meta.description,
  ogType: 'website',
  ogImage: `${siteUrl}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Papa Alioune Touré — software engineer, backend & distributed systems',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
