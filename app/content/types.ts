/**
 * Shape of the page content. One object per locale, written natively in each
 * language rather than translated — see docs/design-brief.md.
 */

/** A run of text, optionally highlighted, dimmed, or set in mono. */
export interface Segment {
  t: string
  k?: 'strong' | 'dim' | 'code'
}

export interface Link {
  label: string
  href: string
}

/** What sits under the card's strip: a screenshot, or the steps of a pipeline. */
export type ProjectVisual =
  /** `top`: crop a tall capture from the bottom only (feeds, chats). */
  | { image: string; alt: string; top?: boolean }
  | { flow: string[] }

export interface Project {
  name: string
  role: string
  year: string
  text: string
  tags: string[]
  link?: Link
  visual?: ProjectVisual
  /** Which woven strip runs along the top of the card. */
  strip: 'accent' | 'terracotta' | 'ash'
}

export interface Job {
  company: string
  title: string
  dates: string
  text: Segment[]
  tags: string[]
}

export interface Skill {
  label: string
  value: Segment[]
}

export interface LearningRow {
  when: string
  what: string
}

export interface ContactRow {
  label: string
  href: string
  external: boolean
}

export interface SiteContent {
  meta: { title: string; description: string }
  nav: { projects: string; experience: string; skills: string; beyond: string; contact: string }
  header: { cv: string; menu: string; close: string; skip: string }
  hero: {
    badge: string
    greeting: string
    greetingSuffix: string
    name: string[]
    lede: Segment[]
    ctaProjects: string
    ctaCv: string
    stack: string[]
    origin: string
    portraitNote: string
    portraitAlt: string
    facts: { key: string; value: string }[]
  }
  projects: {
    eyebrow: string
    count: string
    items: Project[]
    more: Link
    learning: { title: string; rows: LearningRow[] }
  }
  experience: {
    eyebrow: string
    jobs: Job[]
    education: string
    cv: string
  }
  skills: { eyebrow: string; items: Skill[] }
  beyond: {
    eyebrow: string
    caption: string
    title: string
    text: Segment[]
    teamAlt: string
    corridorAlt: string
    items: { kicker: string; note: string; image: string; alt: string }[]
  }
  contact: { eyebrow: string; lede: string; rows: ContactRow[] }
  footer: { note: string; copy: string }
}
