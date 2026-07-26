/**
 * Reveals [data-reveal] elements as they scroll into view.
 *
 * The `js-reveal` class is what hides them in the first place, so with
 * JavaScript off — or with reduced motion requested — everything simply stays
 * visible and nothing animates.
 */
export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!('IntersectionObserver' in window)) return

  const root = document.documentElement
  root.classList.add('js-reveal')

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  )

  const observe = () => {
    for (const el of document.querySelectorAll('[data-reveal]')) observer.observe(el)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observe, { once: true })
  } else {
    observe()
  }
})
