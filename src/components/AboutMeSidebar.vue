<script setup lang="ts">
import { ref, inject, watch, nextTick, onUnmounted } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import AboutMe from '@/components/AboutMeSection.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const reducedMotion = usePrefersReducedMotion()

const setScrollLock = inject<(locked: boolean) => void>('setScrollLock', () => {})
const isAboutMeOpen = ref(false)
const triggerRef = ref<HTMLButtonElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const closeRef = ref<HTMLButtonElement | null>(null)

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

const getFocusable = (): HTMLElement[] => {
  if (!panelRef.value) return []
  return Array.from(panelRef.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getClientRects().length > 0
  )
}

const trapFocus = (event: KeyboardEvent) => {
  if (event.key !== 'Tab') return
  const focusable = getFocusable()
  if (focusable.length === 0) {
    event.preventDefault()
    return
  }
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const active = document.activeElement

  if (!panelRef.value?.contains(active)) {
    event.preventDefault()
    ;(event.shiftKey ? last : first).focus()
    return
  }

  if (event.shiftKey && active === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    isAboutMeOpen.value = false
    return
  }
  trapFocus(event)
}

const toggleAboutMe = () => {
  isAboutMeOpen.value = !isAboutMeOpen.value
}

watch(isAboutMeOpen, (open) => {
  if (open) {
    document.addEventListener('keydown', handleKeydown)
    setScrollLock(true)
    nextTick(() => closeRef.value?.focus())
  } else {
    document.removeEventListener('keydown', handleKeydown)
    setScrollLock(false)
    nextTick(() => triggerRef.value?.focus())
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  setScrollLock(false)
})
</script>

<template>
  <div class="fixed left-0 top-1/2 transform -translate-y-1/2 z-50">
    <button
      v-if="!isAboutMeOpen"
      ref="triggerRef"
      @click="toggleAboutMe"
      :aria-expanded="isAboutMeOpen"
      :aria-controls="isAboutMeOpen ? 'about-me-panel' : undefined"
      aria-label="Open about me sidebar"
      class="button bg-transparent border hover:cursor-pointer border-solid border-[rgba(255, 255, 255, 0.3)] text-white px-1 sm:px-2 py-3 sm:py-4 rounded-r-lg shadow-lg min-h-25 sm:min-h-30 w-8 sm:w-10 flex items-center justify-center touch-manipulation transition-all duration-300 ease hover:bg-white/10 hover:border-white/50"
    >
      <span class="text-xs sm:text-sm font-medium whitespace-nowrap [writing-mode:sideways-lr]">
        Learn more about me
      </span>
    </button>
  </div>

  <AnimatePresence>
    <motion.div
      v-if="isAboutMeOpen"
      :initial="reducedMotion ? false : { x: '-100%' }"
      :animate="{ x: 0 }"
      :exit="reducedMotion ? undefined : { x: '-100%' }"
      :transition="{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }"
      id="about-me-panel"
      ref="panelRef"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-me-heading"
      class="fixed bg left-0 top-0 h-full w-full sm:w-80 backdrop-blur-sm z-40 shadow-2xl bg-linear-to-b from-[rgba(12,74,110,0.2)] to-[rgba(3,7,18,0.2)] bg-size-[100%_100%]"
    >
      <div class="h-full overflow-y-auto p-4 sm:p-6 safe-area-inset">
        <div class="flex justify-between items-center mb-4 sm:mb-6">
          <h2 id="about-me-heading" class="text-xl sm:text-2xl font-bold text-white">About Me</h2>
          <button
            ref="closeRef"
            @click="toggleAboutMe"
            aria-label="Close about me sidebar"
            class="text-gray-400 hover:text-white text-2xl hover:cursor-pointer p-2 touch-manipulation"
          >
            <HiXMark />
          </button>
        </div>
        <AboutMe />
      </div>
    </motion.div>
  </AnimatePresence>

  <AnimatePresence>
    <motion.div
      v-if="isAboutMeOpen"
      :initial="reducedMotion ? false : { opacity: 0 }"
      :animate="{ opacity: 1 }"
      :exit="reducedMotion ? undefined : { opacity: 0 }"
      :transition="{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }"
      @click="toggleAboutMe"
      aria-hidden="true"
      class="fixed inset-0 bg-black/50 z-30"
    ></motion.div>
  </AnimatePresence>
</template>

<style scoped>
.safe-area-inset {
  padding-top: max(1rem, env(safe-area-inset-top));
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
  padding-left: max(1rem, env(safe-area-inset-left));
  padding-right: max(1rem, env(safe-area-inset-right));
}
</style>
