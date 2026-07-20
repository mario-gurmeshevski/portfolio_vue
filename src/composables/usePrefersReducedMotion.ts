import { ref, onMounted, onUnmounted } from 'vue'

const QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion() {
  const prefersReducedMotion = ref(
    typeof window !== 'undefined' && window.matchMedia(QUERY).matches
  )
  let mediaQuery: MediaQueryList | null = null

  const update = (event: MediaQueryListEvent): void => {
    prefersReducedMotion.value = event.matches
  }

  onMounted(() => {
    mediaQuery = window.matchMedia(QUERY)
    prefersReducedMotion.value = mediaQuery.matches
    mediaQuery.addEventListener('change', update)
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', update)
  })

  return prefersReducedMotion
}
