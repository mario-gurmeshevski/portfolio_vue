<template>
  <div class="container mx-auto px-4 py-8 sm:py-12">
    <section class="text-center mb-12 sm:mb-16" aria-labelledby="hero-heading">
      <motion.h1
        id="hero-heading"
        :initial="reducedMotion ? false : { opacity: 0, scale: 0.5 }"
        :animate="{ opacity: 1, scale: 1 }"
        :transition="{
          duration: 0.8,
          ease: [0.34, 1.56, 0.64, 1]
        }"
        :style="reducedMotion ? undefined : { opacity: 0 }"
        class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
      >
        Hi, I'm
        <span class="text-white"> Mario Gurmeshevski </span>
      </motion.h1>
      <motion.p
        :initial="reducedMotion ? false : { opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="{ duration: 0.6, delay: 0.4 }"
        :style="reducedMotion ? undefined : { opacity: 0 }"
        class="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 px-2"
      >
        <span
          v-for="(word, index) in words"
          :key="index"
          class="word-reveal inline-block"
          :class="{
            'text-white': word.highlight,
            'text-gray-500': word.muted
          }"
          :style="{
            animationDelay: `${0.5 + index * 0.15}s`
          }"
          >{{ word.text }}</span
        >
      </motion.p>
      <motion.div
        :initial="reducedMotion ? false : { opacity: 0, scale: 0.8 }"
        :animate="{ opacity: 1, scale: 1 }"
        :transition="{
          duration: 0.7,
          delay: 1.2,
          ease: [0.34, 1.56, 0.64, 1]
        }"
        :style="reducedMotion ? undefined : { opacity: 0 }"
      >
        <TechnologiesBar />
      </motion.div>
      <motion.div
        :initial="reducedMotion ? false : { opacity: 0, scale: 0.85 }"
        :animate="{ opacity: 1, scale: 1 }"
        :transition="{
          duration: 0.6,
          delay: 1.5,
          ease: [0.34, 1.56, 0.64, 1]
        }"
        :style="reducedMotion ? undefined : { opacity: 0 }"
        class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto"
      >
        <motion.a
          v-if="resumeAvailable"
          :href="resumeUrl"
          download="Mario_Gurmeshevski_Resume.pdf"
          :whileHover="{ scale: 1.08 }"
          :whileTap="{ scale: 0.95 }"
          class="button bg-transparent text-white border border-solid border-[rgba(255, 255, 255, 0.3)] rounded-md py-3 px-6 text-sm w-full sm:w-auto text-center min-h-11 flex items-center justify-center touch-manipulation transition-all duration-300 ease hover:border-white/50"
        >
          Download Resume
        </motion.a>
        <motion.button
          type="button"
          @click="scrollToProjects"
          :whileHover="{ scale: 1.08 }"
          :whileTap="{ scale: 0.95 }"
          class="cursor-pointer button bg-transparent text-white border border-solid border-[rgba(255, 255, 255, 0.3)] rounded-md py-3 px-6 text-sm w-full sm:w-auto text-center min-h-11 flex items-center justify-center touch-manipulation transition-all duration-300 ease hover:border-white/50"
        >
          View My Projects
        </motion.button>
      </motion.div>
    </section>
    <EducationSection />
    <ProjectsSection ref="projectsSection" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { motion } from 'motion-v'
import ProjectsSection from '@/components/ProjectsSection.vue'
import EducationSection from '@/components/EducationSection.vue'
import TechnologiesBar from '@/components/TechnologiesBar.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const reducedMotion = usePrefersReducedMotion()

const resumeAvailable = ref(false)
const resumeUrl = ref('/resume.pdf')

const projectsSection = ref<InstanceType<typeof ProjectsSection> | null>(null)

const words = [
  { text: 'Frontend', highlight: false, muted: false },
  { text: 'Developer', highlight: true, muted: false },
  { text: '&', highlight: false, muted: true },
  { text: 'Cyber', highlight: false, muted: false },
  { text: 'Security', highlight: true, muted: false },
  { text: 'Student', highlight: false, muted: false }
]

const scrollToProjects = (): void => {
  projectsSection.value?.scrollIntoView()
}
</script>

<style scoped>
.word-reveal {
  opacity: 0;
  transform: scale(0.8) translateY(10px);
  animation: wordReveal 0.5s ease-out forwards;
  margin-right: 0.4em;
}

@keyframes wordReveal {
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .word-reveal {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>
