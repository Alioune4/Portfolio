# Design Brief — Portfolio of Papa Alioune Touré

> **How to use this document:** This is the full brief for designing and building my portfolio website. Read it entirely before proposing anything. I am a software engineer — involve me in every main decision (design directions, content wording, library choices). Present options with your recommendation at each checkpoint listed in §10, then wait for my pick before building on top of it.

---

## 1. Who I am

- **Papa Alioune Touré** — Software Engineer at **360Learning** (Nov 2025–present, backend on core learning-platform services). EPITA graduate (Master's in CS, Paris, July 2025), started at EPITA Dakar / SupdeCo. From **Ngor, Dakar, Senegal**.
- Specialty: **backend & distributed systems** — Python (FastAPI), TypeScript (Node/NestJS), Java; AWS (Certified Solutions Architect – Associate), Docker, Kubernetes; observability (Prometheus, Grafana, Datadog); LLM integration. React on the frontend.
- Past experience: **Dataiku** (intern 2025 — fuzzy-matching tool for near-duplicate record detection, Levenshtein/Jaro-Winkler, >98% true positives / <0.01% false positives, Java + AngularJS, compatible with Snowflake/BigQuery/Spark), **Hexaglobe** (intern 2023–24 — Flask microservices for AI video features: subtitle translation, transcription, selective blurring; Celery container orchestration).
- Freelance: **shareholder at Dabsi** (3-person company, WhatsApp Business management platform, app.dabsi.io). I built and maintain **Rakine** — the Android app (Kotlin, on the Play Store: "Rakine — Livraisons simplifiées") **and** its production API (FastAPI, AWS, GitHub Actions, Sentry). In production, used by 2 companies. I've also shipped several client websites (e.g. consultants-associes, a site for a consulting firm).
- Languages: French (native), English (fluent, TOEIC 945), **Wolof (native)**.
- Contact: papalioune1@gmail.com · linkedin.com/in/papa-alioune-toure-epita · github.com/Alioune4

## 2. Goals of the site (rank-ordered)

1. **Recruiters** — a portfolio that impresses for future interviews; in ~2 years I want to target top-tier companies (Google-level). The site must read *senior, precise, engineered*.
2. **Freelance prospects** — a trust-building contact point: they see real shipped products (a Play Store app in production, client sites) and an easy way to reach me.

Success looks like: a recruiter spends 90 seconds on their phone and remembers me; a prospect thinks "this person ships real things" and hits contact.

## 3. Hard constraints (non-negotiable)

- **Bilingual FR/EN** with a proper language switcher and localized routes. French copy is first-class, not a translation afterthought.
- **Mobile-first.** Most viewers will be on phones. Design at 375px first, scale up.
- **Fast.** No 3D, no Three.js/Lottie, no scroll-jacking, no heavy hero videos. Target Lighthouse ≥95 mobile across the board. Decorative budget: all patterns/textures as inline SVG/CSS, **< 5 KB total**.
- **Must NOT look AI-generated:** no unnecessary gradients, **no emojis**, no generic rounded-pill buttons, no glassmorphism-by-default, no vague filler copy ("passionate about innovative solutions" is banned — every sentence must contain a fact).
- **Épuré:** clean, no random text, no unnecessary info, straight to the point.
- CSS-only animations (opacity/transform reveals, small hover transitions), respect `prefers-reduced-motion`.

## 4. Decisions already made (do not re-open)

| Decision | Choice |
|---|---|
| Stack | **Nuxt 3 + Vue**, static generation (`nuxi generate`), @nuxtjs/i18n for FR/EN |
| Color mode | **Dark-first** (light mode can come later as a toggle) |
| Theme | **Subtle African/Senegalese accents** — see §5. Not a bold pattern-heavy statement, not palette-only |
| Blog | **Deferred** — architect so a blog can be added later, but don't build it now |
| Images | **Placeholders for now** (portrait, esports photos). Use correctly-sized placeholder boxes with descriptive alt text |
| Resume download | Yes — one-click PDF, FR and EN versions |

## 5. Design direction: "Strip-woven minimalism"

One committed concept (the strongest portfolios each have exactly one: akkila.dev's terminal framing, Adham Dannaway's split-face hero). Ours: **a minimal engineer's site whose identity comes from Senegalese textile and craft traditions, expressed in code.**

### The concept
I am **Hal Pulaar (Peul/Fulani)** — anchor the visual language there first. Fulani weavers of the Sahel are famous for **strip-woven wool covers: the khasa blankets and arkilla wedding hangings**, built from narrow repeated bands of diamonds, chevrons and stripes; **Fulani twisted-gold jewelry** (the iconic large gold earrings) motivates the gold accent. Around that core, the wider Senegalese/Sahel canon supports: **Manjak / pagne tissé** strip-weaving (Casamance), **bogolan** (Sahel mudcloth) hand-drawn geometric dash marks in ochre/terracotta, **Saint-Louis indigo dyeing** for the deep-blue primary, and **souwère** (Senegalese reverse-glass painting) for one thin gold hairline. Verify motif references with me before finalizing — this is my heritage, I'll know what rings true. These translate into:

- Thin horizontal **strip-weave section dividers** (2–3 alternating bars via `repeating-linear-gradient` — zero assets).
- A low-contrast **bogolan-style dash-grid pattern** (inline SVG data-URI, ~500 bytes) used ONLY at edges: hero margin, footer, one side of the viewport. Faded out with a CSS `mask-image` gradient so it dissolves like the edge of cloth.
- **The engineer's story:** the patterns are *parametric — generated by code* (like Diarrablu, the Senegalese fashion brand whose prints come from mathematical equations). A one-line footnote can say the site's patterns are generated by a script I wrote. That's decoration with a resume-worthy story.
- **Teranga** (Senegalese hospitality) as the tone of the copy: warm, welcoming, generous whitespace. Optional Wolof greeting in the hero (e.g. "Dalal ak diam" — I'll validate the exact phrase, Wolof is my native language).

### Anti-kitsch rules (strict)
- One pattern family site-wide, at 6–12% opacity, never behind body text.
- Max 2 accent colors visible on any screen.
- No wax-print photo backgrounds, no African stock imagery, no mask icons, **no Adinkra symbols** (they're Ghanaian, not Senegalese — using them would be generic pan-African clip-art).

### Palette (dark-first; tune with a contrast checker, WCAG AA minimum)
- Background: deep indigo-charcoal `#12141F`–`#161A2B` (indigo-cast, not neutral gray `#121212`)
- Surface/cards: `#1C2133`
- Text: warm off-white / sand `#EDE7DB`
- Interactive accent: **ochre/gold `#D9A24A`** (Fulani gold / souwère gold on indigo — the signature combination; ≈8:1 contrast)
- Secondary accent (sparing): terracotta `#D97B52`
- Pattern ink: text color at 6–10% opacity
- (Future light mode: sand `#FAF6EF` ground, brown-black `#221D18` text, indigo `#1F2A6B` primary.)

### Typography (all Google Fonts, self-hosted woff2, `latin` subset covers French diacritics)
- **Display (hero/name only):** **Ojuju** (by Nigerian designer Chisaokwu Joboson) at heavy weights — distinctive, African-designed. Fallback option if it feels too loud in the prototype: **Space Grotesk** or **Bricolage Grotesque**. Also consider **Matemasie** (Adam Yeo, Côte d'Ivoire) for a single huge headline. → Checkpoint C2: show me both directions.
- **Body/UI:** **Inter** or **Instrument Sans**.
- **Mono:** **IBM Plex Mono** or **JetBrains Mono** — used for section eyebrows and metadata ("01 — Projets", tech tags, dates). This is the "engineer voice"; it replaces decorative flourishes.
- Max 3 font files, preload the display face, `font-display: swap`.

## 6. Structure (single page + light secondary pages)

Consensus pattern from the best references (brittanychiang.com, akkila.dev), adapted:

1. **Hero** — availability badge ("Disponible pour missions freelance" / "Open to freelance work"), name huge in the display face, one factual line: *"Backend engineer at 360Learning. I design, ship and run production systems — like Rakine, a delivery-management platform serving companies in Senegal."* Optional Wolof greeting. Language switch + theme placement here.
2. **Featured projects (3, curated — not a repo dump):**
   - **Rakine (Dabsi)** — flagship. Delivery/fleet management for drivers & couriers; I built the Kotlin Android app (live on Play Store) and the FastAPI backend on AWS; CI via GitHub Actions, monitoring via Sentry; in production, 2 companies. Role: co-founder/shareholder-engineer. Link to Play Store listing.
   - **Consultants Associés** — client showcase site (TypeScript/Vue) delivered for a consulting firm. Role: freelance — design to deployment.
   - **Morgan** *(ongoing)* — a daily tech journal on Discord: RSS feeds triaged and summarized by AI every morning (Python). Shows the LLM-integration skill line.
   - Each card: name, one factual sentence, role + year in mono, tech tags, link. A quiet "more on GitHub →" link after the three (do NOT showcase the unfinished repos individually).
3. **Experience** — 360Learning, Dataiku (lead with the fuzzy-matching metrics), Hexaglobe. Company, role, dates, 1–2 factual bullets each, skill tags. "View full resume" → PDF (FR/EN per locale).
4. **Skills** — compact, grouped as on my resume (Languages / Backend / Frontend / Cloud-Infra / Obs & AI). No skill bars, no percentages.
5. **Beyond code (hobbies)** — this is a differentiator, treat it as content, not filler:
   - **Competitive esports:** Mobile Legends: Bang Bang — competed at the **IESF World Championship qualifiers twice**, qualified once for the **world finals in Romania**, and played the **African championship in Morocco** (photos coming — placeholder for now). Nice hook: my repos `mlbb-whatsapp-bot` and `bet-api` grew out of this scene.
   - **Basketball:** played for the **Ngor team** (my hometown, Dakar) in high school — "I'm a team player" is literal.
   - Also: gym, swimming, recently hiking.
   - Design: a restrained row/grid — mono labels + short facts + photo placeholders. No emoji icons.
6. **Contact** — direct and simple: mailto, LinkedIn, GitHub, and one line for freelance inquiries. No contact form for v1 (no backend to maintain).
7. **Footer** — strip-weave divider, "Designed & built by me" note, the parametric-pattern footnote, tiny FR/EN switch.

## 7. Copy rules

- Every sentence carries a fact, a number, or a name. Model: akkila.dev ("sub-100ms WebSocket price updates"), not the Framer-template filler ("transforming ideas into beautifully crafted products").
- FR and EN written natively — no literal translations. I will review every string (checkpoint C4).
- Tone: confident, warm (teranga), zero buzzwords.

## 8. Technical requirements

- **Nuxt 3 + Vue 3**, TypeScript, static output (`nuxi generate`) — deployable to any static host (Cloudflare Pages/Netlify/Vercel; I'll choose at checkpoint C5).
- **@nuxtjs/i18n**: `/` (FR default) and `/en/...`, `hreflang` alternates, localized meta.
- Styling: Tailwind CSS v4 **or** vanilla CSS with custom properties — propose one with rationale (checkpoint C1). Theme tokens as CSS variables either way (akkila.dev's variable structure is a good model), so light mode is a variable swap later.
- SEO: proper titles/descriptions per locale, OpenGraph image (design one in the site's visual language), JSON-LD `Person` schema, sitemap.
- Accessibility: semantic landmarks, skip-link, visible focus states, AA contrast everywhere, `prefers-reduced-motion`.
- Perf budget: < 100 KB JS on first load (Nuxt payload included), self-hosted fonts, no external requests except analytics-free (no tracking for v1).
- Repo: clean structure, README, conventional commits. The code itself is a portfolio piece — recruiters will read it.

## 9. Reference sites (what to take, what to avoid)

| Site | Take | Avoid |
|---|---|---|
| akkila.dev | Committed single concept, CSS-variable theming, mono "engineer voice", metric-led copy, availability badge | The terminal concept itself (taken — ours is textile) |
| brittanychiang.com | Section order, skill tags on jobs, quiet personal footer | Its exact layout (most-cloned portfolio on earth) |
| sawad.framer.website | Oversized display headings vs quiet body, dark+warm palette rhythm | Its filler copy, template feel |
| adhamdannaway.com | One unforgettable hero idea | Literal split-face copycat |
| paystack.com / wave.com / djamo.com | African tech minimalism, CSS-only animation ethos, built-for-3G leanness | — |
| tongoro.com / diarrablu.com | Pattern-as-garnish restraint; the "algorithmic textile" story | — |

## 10. Checkpoints — where you MUST involve me

- **C1 — Foundations:** styling approach (Tailwind vs vanilla), final token set (colors, spacing, type scale). Show, don't tell.
- **C2 — Hero direction:** 2–3 hero comps (Ojuju vs neutral-grotesk direction; with/without Wolof greeting; pattern placement). I pick.
- **C3 — Section designs:** projects card design + hobbies section treatment before building all sections.
- **C4 — Copy review:** every FR and EN string passes by me.
- **C5 — Ship:** hosting choice, domain (I don't have one yet — propose options), OG image, final Lighthouse run on a real phone profile.

At each checkpoint: short options, your recommendation first, then wait.

## 11. Open items (mine, not blockers)

- Portrait photo + Morocco/esports photos → placeholders until I provide them.
- Exact Wolof greeting wording → I'll confirm.
- Domain name → discuss at C5.
- EN version of the resume PDF → I'll provide alongside the FR one.
