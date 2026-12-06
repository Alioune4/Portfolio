import type { SiteContent } from './types'

const NBSP = ' '

export const fr: SiteContent = {
  meta: {
    title: 'Papa Alioune Touré — Software engineer, backend & systèmes distribués',
    description:
      'Backend engineer à Paris. Je conçois, développe et exploite des systèmes en production — API, applications mobiles et infrastructure. Disponible en freelance.'
  },

  nav: {
    projects: 'Projets',
    experience: 'Expérience',
    skills: 'Compétences',
    beyond: 'Hors du code',
    contact: 'Contact'
  },

  header: { cv: 'CV ↓', menu: 'Ouvrir le menu', close: 'Fermer ✕', skip: 'Aller au contenu' },

  hero: {
    badge: 'Disponible en freelance',
    greeting: 'Dalal ak jàmm',
    greetingSuffix: `${NBSP}·${NBSP}bienvenue`,
    name: ['Papa', 'Alioune', 'Touré'],
    lede: [
      { t: `Vous avez une idée, un besoin${NBSP}? Concrétisons-le ensemble.`, k: 'strong' },
      { t: " Backend, app mobile, agents IA, mise en production — je m'occupe de tout, du premier commit au déploiement." }
    ],
    ctaProjects: 'Voir les projets →',
    ctaCv: 'CV (PDF, EN) ↓',
    stack: ['Python', 'TypeScript', 'AWS', 'Agents IA'],
    origin: 'NGOR, DAKAR → PARIS · GMT+1',
    portraitNote: 'AVATAR PROVISOIRE',
    portraitAlt: 'Portrait illustré de Papa Alioune Touré',
    facts: [
      { key: 'Base', value: 'Paris · Dakar' },
      { key: 'Certif.', value: 'AWS SAA' },
      { key: 'Langues', value: 'FR · EN · Wolof' }
    ]
  },

  projects: {
    eyebrow: '01 — Projets',
    count: '5 / sélection',
    items: [
      {
        name: 'Mayma-Arrêt',
        role: 'Jeu indé',
        year: '2026',
        text: `Jeu d'arcade dans le navigateur${NBSP}: vous êtes l'apprenti d'un car rapide à Dakar, vous encaissez et rendez la monnaie avant le terminus. Rendu Three.js, simulation testée et séparée du rendu, pensé pour tenir 60${NBSP}FPS sur un Android d'entrée de gamme.`,
        tags: ['TypeScript', 'Three.js', 'React', 'Vitest'],
        link: { label: 'Jouer →', href: 'https://mayma-arret.vercel.app' },
        visual: {
          image: 'project-mayma-arret',
          alt: `Une partie de Mayma-Arrêt${NBSP}: le car rapide de profil, l'apprenti accroché à l'arrière, les passagers et la caisse`
        },
        strip: 'terracotta'
      },
      {
        name: 'Prospection',
        role: 'Outil interne',
        year: '2026',
        text: `Une équipe d'agents Claude Code pour mon activité freelance${NBSP}: une session chef de projet et quatre sous-agents à rôle étroit, qui trouvent et qualifient des commerces, construisent leur site de démo et préparent les relances. 13${NBSP}démos construites${NBSP}; rien n'est envoyé sans mon accord.`,
        tags: ['Claude Code', 'Multi-agents', 'Netlify'],
        visual: { flow: ['Prospecteur · Google Maps', 'Studio démo · 13 sites', 'Relances · brouillons'] },
        strip: 'accent'
      },
      {
        name: 'AHNA',
        role: 'Bénévole',
        year: '2025 →',
        text: `Le site de l'association des habitants de Ngor-Almadies, mon quartier à Dakar${NBSP}: bureau, commissions, événements, avis aux habitants, en français et en anglais. Conçu, mis en ligne et tenu à jour bénévolement.`,
        tags: ['Vue', 'Vite', 'vue-i18n', 'Netlify'],
        link: { label: 'Voir le site →', href: 'https://ahnadakar.org/' },
        visual: {
          image: 'project-ahna',
          alt: `Page d'accueil du site de l'AHNA${NBSP}: le bureau de l'association lors d'un événement à Ngor`
        },
        strip: 'accent'
      },
      {
        name: 'Rakine',
        role: 'Co-fondateur',
        year: '2025 →',
        text: 'Plateforme de gestion de livraisons — app Android Kotlin sur le Play Store et API FastAPI sur AWS, en production chez 2 entreprises.',
        tags: ['Kotlin', 'FastAPI', 'AWS', 'Sentry'],
        link: {
          label: 'Play Store →',
          href: 'https://play.google.com/store/apps/details?id=io.dabsi.rakine'
        },
        visual: { flow: ['App Android · Kotlin', 'API FastAPI · AWS', 'En production · 2 entreprises'] },
        strip: 'terracotta'
      },
      {
        name: 'Morgan',
        role: 'Labo IA',
        year: '2026',
        text: `Journal tech quotidien sur Discord${NBSP}: flux RSS triés et résumés par LLM chaque matin. Mon terrain d'entraînement pour l'IA appliquée : pipelines, prompts, coûts par requête.`,
        tags: ['Python', 'LLM', 'Discord API'],
        link: { label: 'Voir le code →', href: 'https://github.com/Alioune4/Morgan' },
        visual: {
          image: 'project-morgan',
          top: true,
          alt: `Le résumé du jour posté par Morgan dans Discord${NBSP}: rubrique Intelligence artificielle et ingénierie`
        },
        strip: 'ash'
      }
    ],
    more: { label: 'Le reste sur GitHub →', href: 'https://github.com/Alioune4' },
    learning: {
      title: "En ce moment — j'apprends",
      rows: [
        { when: '2026', what: 'Pipelines LLM en production sur Morgan : tri, résumé, coût par requête.' },
        { when: 'Cap', what: 'Ingénierie IA appliquée aux systèmes backend.' }
      ]
    }
  },

  experience: {
    eyebrow: '02 — Expérience',
    jobs: [
      {
        company: '360Learning',
        title: 'Software engineer',
        dates: 'NOV. 2025 →',
        text: [
          { t: `Backend des services cœur de la plateforme d'apprentissage${NBSP}: développement, maintenance et fiabilité.` }
        ],
        tags: ['Node.js', 'Observabilité']
      },
      {
        company: 'Dataiku',
        title: 'Software engineer · stage',
        dates: 'MARS – AOÛT 2025',
        text: [
          { t: 'Outil de ' },
          { t: 'fuzzy matching', k: 'strong' },
          { t: ` pour détecter et fusionner les quasi-doublons (Levenshtein, Jaro-Winkler)${NBSP}: ` },
          { t: `plus de 98${NBSP}% de vrais positifs, moins de 0,01${NBSP}% de faux positifs.`, k: 'strong' },
          { t: ' Backend Java, interface AngularJS, compatible Snowflake, BigQuery et Spark.' }
        ],
        tags: ['Java', 'AngularJS', 'Spark']
      },
      {
        company: 'Hexaglobe',
        title: 'Développeur · stage',
        dates: 'SEPT. 2023 – JANV. 2024',
        text: [
          { t: `Microservices Flask pour la vidéo augmentée par IA${NBSP}: traduction de sous-titres, transcription audio, floutage sélectif de personnes. Orchestration dynamique des conteneurs avec Celery.` }
        ],
        tags: ['Flask', 'Celery']
      }
    ],
    education: 'EPITA · MASTER INFORMATIQUE · PARIS 2025',
    cv: 'CV complet (PDF, EN) ↓'
  },

  skills: {
    eyebrow: '03 — Compétences',
    items: [
      { label: 'Langages', value: [{ t: 'Python · TypeScript · Java · Kotlin' }] },
      { label: 'Backend', value: [{ t: 'FastAPI · Node.js · NestJS' }] },
      { label: 'Frontend', value: [{ t: 'React · Vue' }] },
      {
        label: 'Cloud & infra',
        value: [
          { t: 'AWS ' },
          { t: '(certifié Solutions Architect – Associate)', k: 'dim' },
          { t: ' · Docker · Kubernetes · GitHub Actions' }
        ]
      },
      { label: 'Observabilité', value: [{ t: 'Prometheus · Grafana · Datadog · Sentry' }] },
      {
        label: 'IA & agents',
        value: [
          { t: 'Équipes de sous-agents Claude Code · pipelines LLM · garde-fous ' },
          { t: '(rien ne part sans validation humaine)', k: 'dim' }
        ]
      },
      {
        label: 'Langues',
        value: [
          { t: 'Français natif · Wolof natif · Anglais courant ' },
          { t: '(TOEIC 945)', k: 'dim' }
        ]
      }
    ]
  },

  beyond: {
    eyebrow: '04 — Hors du code',
    caption: 'KILOUANE · ÉQUIPE NATIONALE DU SÉNÉGAL · CASABLANCA 2024',
    title: 'Esport — Mobile Legends',
    text: [
      { t: "Deux qualifications IESF, une fois en finales mondiales en Roumanie, championnat d'Afrique au Maroc." }
    ],
    teamAlt: "L'équipe nationale du Sénégal au championnat d'Afrique d'esport, Casablanca 2024",
    corridorAlt: "Papa Alioune Touré en maillot de l'équipe nationale dans le couloir d'accès à la scène",
    items: [
      {
        kicker: 'Basket',
        note: 'Équipe de Ngor, ma ville, au lycée.',
        image: 'ngor-court',
        alt: 'Terrain de basket de Ngor, Dakar, à la tombée du jour'
      },
      {
        kicker: 'Le reste',
        note: 'Salle, natation, randonnée depuis peu.',
        image: 'hike-summit',
        alt: 'Pause au sommet lors d’une randonnée, vue sur la vallée'
      }
    ]
  },

  contact: {
    eyebrow: '05 — Contact',
    lede: `Une mission freelance, un poste, une question technique${NBSP}? Écrivez-moi, je réponds sous 24${NBSP}h.`,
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
    note: 'Conçu et développé par moi-même, à Paris. Les motifs de ce site sont générés par un script — bandes tissées inspirées des khasa peuls.',
    copy: '© 2026 Papa Alioune Touré'
  }
}
