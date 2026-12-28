export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'
const TARGETS = [
  '.hero .wrap > *', '.split > *', '.carousel li', '.carousel-buttons', '.band .wrap > *', '.lead-story > *', '.story',
  '.section > h2', '.contact > *', '.join > h2', '.join li', '.footer-main > *',
  '.page-head > *', '.prose > p', '.wide-photo', '.gallery li', '.more > h2', '.more li', '.shake',
  '.split-head > *', '.story-block > div', '.timeline li', '.photo-band > *', '.pact article', '.award .wrap > *',
  '.contents > li', '.org-section .wrap > *', '.stake', '.lists > div',
].join(',')

// Hides each block, then lets it rise into place when it scrolls into view.
// Blocks that arrive together follow one another.
export function revealOnScroll(main) {
  if (reducedMotion() || !('IntersectionObserver' in window)) return undefined
  const root = main.parentElement
  const blocks = [...root.querySelectorAll(TARGETS)].filter((el) => !el.querySelector(TARGETS))
  blocks.forEach((el) => { el.style.opacity = '0' })

  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, order) => {
      observer.unobserve(target)
      target.style.opacity = ''
      target.animate(
        [{ opacity: 0, transform: 'translateY(48px)' }, { opacity: 1, transform: 'none' }],
        { duration: 850, delay: Math.min(order, 6) * 90, easing: EASE, fill: 'backwards' },
      )
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  blocks.forEach((el) => observer.observe(el))

  // Keyboard users can reach a block before it is scrolled in.
  const onFocus = (e) => blocks.forEach((el) => { if (el.contains(e.target)) el.style.opacity = '' })
  root.addEventListener('focusin', onFocus)
  return () => {
    observer.disconnect()
    root.removeEventListener('focusin', onFocus)
    blocks.forEach((el) => { el.style.opacity = '' })
  }
}

// Moves [data-parallax] photos slower than the page.
export function parallax() {
  if (reducedMotion()) return undefined
  const items = [...document.querySelectorAll('[data-parallax]')].map((el) => ({ el, speed: Number(el.dataset.parallax) }))
  let raf = 0
  const update = () => {
    raf = 0
    items.forEach(({ el, speed }) => {
      const box = el.parentElement.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      // The hero starts at the top of the page; other bands are measured from the middle of the screen.
      const offset = el.closest('.hero') ? -box.top : (window.innerHeight - box.height) / 2 - box.top
      el.style.translate = `0 ${(offset * speed).toFixed(1)}px`
    })
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
}
