import type { SiteContent } from './types'

export const en: SiteContent = {
  meta: {
    title: 'Papa Alioune Touré — Software engineer, backend & distributed systems',
    description:
      'Backend engineer in Paris. I design, build and run systems in production — APIs, mobile apps and infrastructure. Open to freelance work.'
  },

  nav: {
    projects: 'Work',
    experience: 'Experience',
    skills: 'Skills',
    beyond: 'Beyond code',
    contact: 'Contact'
  },

  header: { cv: 'CV ↓', menu: 'Open menu', close: 'Close ✕', skip: 'Skip to content' },

  hero: {
    badge: 'Open to freelance work',
    greeting: 'Dalal ak jàmm',
    greetingSuffix: ' · welcome',
    name: ['Papa', 'Alioune', 'Touré'],
    lede: [
      { t: "Got an idea, or a problem to solve? Let's build it.", k: 'strong' },
      { t: ' Backend, mobile app, AI agents, deployment — I handle all of it, from first commit to launch.' }
    ],
    ctaProjects: 'See the work →',
    ctaCv: 'Resume (PDF, EN) ↓',
    stack: ['Python', 'TypeScript', 'AWS', 'AI agents'],
    origin: 'NGOR, DAKAR → PARIS · GMT+1',
    portraitNote: 'PLACEHOLDER AVATAR',
    portraitAlt: 'Illustrated portrait of Papa Alioune Touré',
    facts: [
      { key: 'Based', value: 'Paris · Dakar' },
      { key: 'Cert.', value: 'AWS SAA' },
      { key: 'Languages', value: 'FR · EN · Wolof' }
    ]
  },

  projects: {
    eyebrow: '01 — Work',
    count: '5 / selected',
    items: [
      {
        name: 'Mayma-Arrêt',
        role: 'Indie game',
        year: '2026',
        text: "A browser arcade game: you're the apprentice on a Dakar car rapide, collecting fares and making change before the last stop. Three.js rendering on top of a tested simulation kept apart from it, built to hold 60 FPS on entry-level Android phones.",
        tags: ['TypeScript', 'Three.js', 'React', 'Vitest'],
        link: { label: 'Play →', href: 'https://mayma-arret.vercel.app' },
        visual: {
          image: 'project-mayma-arret',
          alt: 'A game of Mayma-Arrêt: the car rapide side-on, the apprentice hanging off the back, passengers and the cash jar'
        },
        strip: 'terracotta'
      },
      {
        name: 'Prospection',
        role: 'Internal tool',
        year: '2026',
        text: 'A Claude Code agent team for my freelance work: one lead session and four narrowly scoped sub-agents that find and qualify local shops, build their demo site and draft the follow-ups. 13 demos built; nothing goes out without my sign-off.',
        tags: ['Claude Code', 'Multi-agent', 'Netlify'],
        visual: { flow: ['Prospector · Google Maps', 'Demo studio · 13 sites', 'Follow-ups · drafts only'] },
        strip: 'accent'
      },
      {
        name: 'AHNA',
        role: 'Volunteer',
        year: '2025 →',
        text: 'The website of the Ngor-Almadies residents’ association, my neighbourhood in Dakar: board, committees, events and notices to residents, in French and English. Designed, launched and kept up to date as a volunteer.',
        tags: ['Vue', 'Vite', 'vue-i18n', 'Netlify'],
        link: { label: 'Visit site →', href: 'https://ahnadakar.org/' },
        visual: {
          image: 'project-ahna',
          alt: 'Home page of the AHNA website: the association’s board at an event in Ngor'
        },
        strip: 'accent'
      },
      {
        name: 'Rakine',
        role: 'Co-founder',
        year: '2025 →',
        text: 'Delivery-management platform — I built the Kotlin Android app on the Play Store and the FastAPI backend on AWS. Live with two companies.',
        tags: ['Kotlin', 'FastAPI', 'AWS', 'Sentry'],
        link: {
          label: 'Play Store →',
          href: 'https://play.google.com/store/apps/details?id=io.dabsi.rakine'
        },
        visual: { flow: ['Android app · Kotlin', 'FastAPI API · AWS', 'In production · 2 companies'] },
        strip: 'terracotta'
      },
      {
        name: 'Morgan',
        role: 'AI lab',
        year: '2026',
        text: 'A daily tech journal on Discord: RSS feeds triaged and summarised by an LLM every morning. My training ground for applied AI: pipelines, prompts, cost per request.',
        tags: ['Python', 'LLM', 'Discord API'],
        link: { label: 'View the code →', href: 'https://github.com/Alioune4/Morgan' },
        visual: {
          image: 'project-morgan',
          top: true,
          alt: 'The daily digest Morgan posts in Discord: the AI & engineering section'
        },
        strip: 'ash'
      }
    ],
    more: { label: 'More on GitHub →', href: 'https://github.com/Alioune4' },
    learning: {
      title: 'Currently learning',
      rows: [
        { when: '2026', what: 'Production LLM pipelines on Morgan: triage, summarisation, cost per request.' },
        { when: 'Next', what: 'Applied AI engineering on backend systems.' }
      ]
    }
  },

  experience: {
    eyebrow: '02 — Experience',
    jobs: [
      {
        company: '360Learning',
        title: 'Software engineer',
        dates: 'NOV 2025 →',
        text: [
          { t: 'Backend of the core learning-platform services: development, maintenance and reliability.' }
        ],
        tags: ['Node.js', 'Observability']
      },
      {
        company: 'Dataiku',
        title: 'Software engineer · intern',
        dates: 'MAR – AUG 2025',
        text: [
          { t: 'Built a ' },
          { t: 'fuzzy-matching', k: 'strong' },
          { t: ' tool that finds and merges near-duplicate records (Levenshtein, Jaro-Winkler): ' },
          { t: 'over 98% true positives, under 0.01% false positives.', k: 'strong' },
          { t: ' Java backend, AngularJS UI, compatible with Snowflake, BigQuery and Spark.' }
        ],
        tags: ['Java', 'AngularJS', 'Spark']
      },
      {
        company: 'Hexaglobe',
        title: 'Developer · intern',
        dates: 'SEP 2023 – JAN 2024',
        text: [
          { t: 'Flask microservices for AI video features: subtitle translation, audio transcription, selective blurring of people. Dynamic container orchestration with Celery.' }
        ],
        tags: ['Flask', 'Celery']
      }
    ],
    education: 'EPITA · MSC COMPUTER SCIENCE · PARIS 2025',
    cv: 'Full resume (PDF, EN) ↓'
  },

  skills: {
    eyebrow: '03 — Skills',
    items: [
      { label: 'Languages', value: [{ t: 'Python · TypeScript · Java · Kotlin' }] },
      { label: 'Backend', value: [{ t: 'FastAPI · Node.js · NestJS' }] },
      { label: 'Frontend', value: [{ t: 'React · Vue' }] },
      {
        label: 'Cloud & infra',
        value: [
          { t: 'AWS ' },
          { t: '(Certified Solutions Architect – Associate)', k: 'dim' },
          { t: ' · Docker · Kubernetes · GitHub Actions' }
        ]
      },
      { label: 'Observability', value: [{ t: 'Prometheus · Grafana · Datadog · Sentry' }] },
      {
        label: 'AI & agents',
        value: [
          { t: 'Claude Code sub-agent teams · LLM pipelines · guardrails ' },
          { t: '(nothing goes out without human sign-off)', k: 'dim' }
        ]
      },
      {
        label: 'Languages spoken',
        value: [
          { t: 'French native · Wolof native · English fluent ' },
          { t: '(TOEIC 945)', k: 'dim' }
        ]
      }
    ]
  },

  beyond: {
    eyebrow: '04 — Beyond code',
    caption: 'KILOUANE · SENEGAL NATIONAL TEAM · CASABLANCA 2024',
    title: 'Esports — Mobile Legends',
    text: [
      { t: 'Two IESF qualifier runs, one trip to the world finals in Romania, and the African championship in Morocco.' }
    ],
    teamAlt: 'Senegal’s national esports team at the African Esports Championship, Casablanca 2024',
    corridorAlt: 'Papa Alioune Touré in national jersey before walking on stage',
    items: [
      {
        kicker: 'Basketball',
        note: 'Played for Ngor, my hometown, in high school.',
        image: 'ngor-court',
        alt: 'The basketball court in Ngor, Dakar, at dusk'
      },
      {
        kicker: 'Off hours',
        note: 'Gym, swimming, hiking lately.',
        image: 'hike-summit',
        alt: 'Summit break on a hike, valley below'
      }
    ]
  },

  contact: {
    eyebrow: '05 — Contact',
    lede: 'Freelance project, a role, or a technical question? Email me — I reply within 24 hours.',
    rows: [
      { label: 'papalioune1@gmail.com', href: 'mailto:papalioune1@gmail.com', external: false },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/papa-alioune-toure-epita',
        external: true
      },
      { label: 'GitHub · Alioune4', href: 'https://github.com/Alioune4', external: true }
    ]
  },

  footer: {
    note: 'Designed and built by me, in Paris. The patterns on this site are generated by a script — woven strips after Fulani khasa blankets.',
    copy: '© 2026 Papa Alioune Touré'
  }
}
