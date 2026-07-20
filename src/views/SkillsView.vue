<template>
  <div ref="elementRef" class="container mx-auto px-4 py-8 sm:py-12 lg:py-16 max-w-4xl">
    <motion.section
      :initial="reducedMotion ? false : { opacity: 0, y: 50 }"
      :animate="
        reducedMotion
          ? { opacity: 1, y: 0 }
          : isVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 50 }
      "
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      class="text-center mb-10 sm:mb-14"
      aria-labelledby="skills-heading"
    >
      <h1
        id="skills-heading"
        class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4"
      >
        Skills
      </h1>
      <p class="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-2">
        My technical expertise and current focus areas
      </p>
    </motion.section>

    <section aria-labelledby="technical-skills-heading" class="mb-16 sm:mb-20">
      <h2
        id="technical-skills-heading"
        class="text-xl sm:text-2xl font-light text-white mb-8 sm:mb-12 text-center"
      >
        Technical Skills
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <motion.div
          v-for="(category, index) in skillCategories"
          :key="category.title"
          :initial="reducedMotion ? false : { opacity: 0, scale: 0.8, rotateY: -15 }"
          :animate="
            reducedMotion
              ? { opacity: 1, scale: 1, rotateY: 0 }
              : isVisible
                ? { opacity: 1, scale: 1, rotateY: 0 }
                : { opacity: 0, scale: 0.8, rotateY: -15 }
          "
          :whileHover="{ scale: 1.05, rotateY: 5, backgroundColor: 'rgba(255, 255, 255, 0.12)' }"
          :transition="{ duration: 0.5, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }"
          :style="{ transformStyle: 'preserve-3d', perspective: 1000 }"
          class="skill-card bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 hover:shadow-lg hover:shadow-blue-500/20 touch-manipulation cursor-pointer"
        >
          <h3
            class="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4 flex items-center justify-center sm:justify-start"
          >
            <component
              :is="category.icon"
              class="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-gray-400"
              aria-hidden="true"
            />
            {{ category.title }}
          </h3>
          <div class="space-y-1 sm:space-y-2">
            <div
              v-for="skill in category.skills"
              :key="skill"
              class="text-sm text-gray-300 py-1 text-center sm:text-left"
            >
              {{ skill }}
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section aria-labelledby="currently-learning-heading" class="mb-16 sm:mb-20">
      <h2
        id="currently-learning-heading"
        class="text-xl sm:text-2xl font-light text-white mb-8 sm:mb-12 text-center"
      >
        Currently Learning
      </h2>

      <div class="max-w-2xl mx-auto">
        <div class="space-y-4 sm:space-y-6">
          <motion.div
            v-for="(focus, index) in currentFocus"
            :key="focus.topic"
            :initial="reducedMotion ? false : { opacity: 0, x: -100, scale: 0.9 }"
            :animate="
              reducedMotion
                ? { opacity: 1, x: 0, scale: 1 }
                : isVisible
                  ? { opacity: 1, x: 0, scale: 1 }
                  : { opacity: 0, x: -100, scale: 0.9 }
            "
            :whileHover="{
              x: 10,
              scale: 1.02,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
            }"
            :transition="{
              duration: 0.6,
              delay: 0.3 + index * 0.12,
              ease: [0.25, 0.1, 0.25, 1]
            }"
            class="focus-card bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 relative overflow-hidden touch-manipulation cursor-pointer"
          >
            <!-- Animated gradient background on hover -->
            <motion.div
              :initial="{ opacity: 0 }"
              :whileHover="{ opacity: 1 }"
              :transition="{ duration: 0.3 }"
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 pointer-events-none"
              style="opacity: 0"
              aria-hidden="true"
            />
            <div class="relative z-10">
              <h4 class="text-sm sm:text-base font-medium text-white mb-2 text-center sm:text-left">
                {{ focus.topic }}
              </h4>
              <p class="text-xs sm:text-sm text-gray-400 leading-relaxed text-center sm:text-left">
                {{ focus.description }}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <motion.section
      :initial="reducedMotion ? false : { opacity: 0, y: 50 }"
      :animate="
        reducedMotion
          ? { opacity: 1, y: 0 }
          : isVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 50 }
      "
      :transition="{ duration: 0.6, delay: 0.6, ease: 'easeOut' }"
      class="text-center"
      aria-labelledby="work-together-heading"
    >
      <div class="max-w-xl mx-auto px-2">
        <h3 id="work-together-heading" class="text-xl sm:text-2xl font-light text-white mb-4">
          Let's Work Together
        </h3>
        <p class="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">
          I'm always open for collaborations or any ideas for my next project.
        </p>

        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
          <RouterLink
            to="/contact"
            class="button bg-transparent text-white border border-solid border-[rgba(255, 255, 255, 0.3)] rounded-md py-3 px-6 text-sm w-full sm:w-auto text-center min-h-11 flex items-center justify-center touch-manipulation transition-all duration-300 ease hover:bg-white/10 hover:border-white/50"
          >
            Get In Touch
          </RouterLink>
          <RouterLink
            to="/#projects"
            class="button bg-transparent text-white border border-solid border-[rgba(255, 255, 255, 0.3)] rounded-md py-3 px-6 text-sm w-full sm:w-auto text-center min-h-11 flex items-center justify-center touch-manipulation transition-all duration-300 ease hover:bg-white/10 hover:border-white/50"
          >
            View Projects
          </RouterLink>
        </div>
      </div>
    </motion.section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { motion } from 'motion-v'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { elementRef, isVisible } = useScrollAnimation()
const reducedMotion = usePrefersReducedMotion()

interface SkillCategory {
  title: string
  icon: string
  skills: string[]
}

interface CurrentFocus {
  topic: string
  description: string
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    icon: 'PiBrowsersFill',
    skills: [
      'HTML5 & CSS3',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
      'React',
      'Angular',
      'Vue.js'
    ]
  },
  {
    title: 'Backend Development',
    icon: 'Fa6Server',
    skills: ['Node.js', 'NestJS', 'Python', 'C++', 'C#']
  },
  {
    title: 'Database & Tools',
    icon: 'HiMiniWrenchScrewdriver',
    skills: ['PostgreSQL', 'MongoDB', 'Firebase', 'Git & GitHub', 'Postman']
  }
]

const currentFocus: CurrentFocus[] = [
  {
    topic: 'Cybersecurity Fundamentals',
    description: 'Network security, ethical hacking, and security protocols'
  },
  {
    topic: 'JWT Token Authentication using NestJS',
    description: 'Implementing secure user authentication using JWT'
  },
  {
    topic: 'New Web Development Frameworks',
    description: 'Learning about Vue 3 and Svelte for more simple and efficient web apps'
  }
]
</script>

<style scoped>
.skill-card {
  transform-style: preserve-3d;
  backface-visibility: hidden;
}

/* Continuous pulse animation for learning cards */
.focus-card {
  position: relative;
}

.focus-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
  background-size: 200% 100%;
  animation: shimmer 3s infinite;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.focus-card:hover::before {
  opacity: 1;
}

/* Skill icon glow on hover */
.skill-card:hover :deep([class*='icon']) {
  filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
}

/* Skill items hover effect */
.skill-card div[class*='text-gray-300'] {
  transition: all 0.2s ease;
  border-radius: 4px;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.skill-card:hover div[class*='text-gray-300'] {
  color: rgb(209 213 219);
  background: rgba(255, 255, 255, 0.05);
}
</style>
