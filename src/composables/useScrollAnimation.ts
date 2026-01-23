import { ref, onMounted, onUnmounted, computed } from 'vue'
import type { MotionProps } from 'motion-v'

export function useScrollAnimation() {
  const isVisible = ref(false)
  const elementRef = ref<HTMLElement | null>(null)

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!elementRef.value) return

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer?.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    observer.observe(elementRef.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  const motionProps = computed<MotionProps>(() => ({
    initial: { opacity: 0, y: 50 },
    animate: isVisible.value ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
    transition: { duration: 0.6, ease: 'easeOut' },
  }))

  return {
    elementRef,
    isVisible,
    motionProps,
  }
}
