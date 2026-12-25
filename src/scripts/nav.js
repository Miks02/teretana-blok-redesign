const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = document.querySelector(`[data-nav] a[href="#${entry.target.id}"]`)
      link.setAttribute('aria-current', entry.isIntersecting)
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
)

for (const section of document.querySelectorAll('[data-section]')) {
  sectionObserver.observe(section)
}
