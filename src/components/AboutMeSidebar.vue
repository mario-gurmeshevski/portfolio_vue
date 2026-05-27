<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import AboutMe from '@/components/AboutMeSection.vue'

const isAboutMeOpen = ref(false)

const toggleAboutMe = () => {
  isAboutMeOpen.value = !isAboutMeOpen.value
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    toggleAboutMe()
  }
}

watch(isAboutMeOpen, (newValue) => {
  if (newValue) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="fixed left-0 top-1/2 transform -translate-y-1/2 z-50">
    <button
      v-if="!isAboutMeOpen"
      @click="toggleAboutMe"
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
      :initial="{ x: '-100%' }"
      :animate="{ x: 0 }"
      :exit="{ x: '-100%' }"
      :transition="{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }"
      class="fixed bg left-0 top-0 h-full w-full sm:w-80 backdrop-blur-sm z-40 shadow-2xl bg-linear-to-b from-[rgba(12,74,110,0.2)] to-[rgba(3,7,18,0.2)] bg-size-[100%_100%]"
    >
      <div class="h-full overflow-y-auto p-4 sm:p-6 safe-area-inset">
        <div class="flex justify-between items-center mb-4 sm:mb-6">
          <h2 class="text-xl sm:text-2xl font-bold text-white">About Me</h2>
          <button
            @click="toggleAboutMe"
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
      :initial="{ opacity: 0 }"
      :animate="{ opacity: 1 }"
      :exit="{ opacity: 0 }"
      :transition="{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }"
      @click="toggleAboutMe"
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
