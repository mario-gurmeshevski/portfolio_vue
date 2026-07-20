<template>
  <div ref="elementRef" class="container mx-auto px-4 py-12 sm:py-16 max-w-6xl">
    <motion.section
      :initial="reducedMotion ? false : { opacity: 0, y: 50 }"
      :animate="
        reducedMotion
          ? { opacity: 1, y: 0 }
          : isVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 50 }
      "
      :transition="{ duration: 0.6 }"
      class="text-center mb-10 sm:mb-14"
      aria-labelledby="projects-heading"
    >
      <h1
        id="projects-heading"
        class="text-3xl sm:text-5xl md:text-6xl font-light text-white mb-4 bg-linear-to-r from-white via-blue-50 to-white bg-clip-text"
      >
        Projects
      </h1>
      <p class="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-2">
        A showcase of my projects.
      </p>
    </motion.section>

    <section aria-labelledby="projects-grid-heading">
      <h2 id="projects-grid-heading" class="sr-only">Project Gallery</h2>
      <div
        id="projects"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
      >
        <motion.div
          v-for="(project, index) in projects"
          :key="project.id"
          ref="cardRefs"
          :initial="reducedMotion ? false : { opacity: 0, y: 30 }"
          :animate="
            reducedMotion
              ? { opacity: 1, y: 0 }
              : isVisible
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
          "
          :whileHover="{
            scale: 1.03,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            borderColor: 'rgba(59, 130, 246, 0.5)',
            boxShadow: '0 12px 40px rgba(59, 130, 246, 0.25)'
          }"
          :transition="isVisible ? { duration: 0.2 } : { duration: 0.5, delay: 0.2 + index * 0.1 }"
          :style="cardHeight ? { height: cardHeight + 'px' } : undefined"
          class="project-card bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 flex flex-col touch-manipulation cursor-pointer backdrop-blur-sm"
          :aria-label="`Project: ${project.name}`"
        >
          <h3 class="text-lg sm:text-xl font-medium text-white mb-3 sm:mb-4">
            {{ project.name }}
          </h3>

          <div class="grow">
            <p class="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm">
              {{ project.description }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
            <span
              v-for="tech in project.techStack"
              :key="tech"
              class="px-2 sm:px-3 py-1 bg-white/10 border border-white/20 text-white text-xs rounded-full whitespace-nowrap"
            >
              {{ tech }}
            </span>
          </div>

          <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <span
              v-if="project.status === ProjectStatus.DEPRECATED"
              class="text-red-400 bg-red-500/10 border border-red-500/30 px-4 py-3 rounded-lg font-medium text-center cursor-not-allowed text-sm min-h-11 flex items-center justify-center"
            >
              Deprecated
            </span>

            <span
              v-else-if="project.status === ProjectStatus.COMING_SOON"
              class="pointer-events-none opacity-50 bg-blue-500/10 border border-blue-500/30 text-blue-300 px-4 py-3 rounded-lg font-medium text-center text-sm min-h-11 flex items-center justify-center"
            >
              Coming Soon
            </span>

            <span
              v-else-if="project.status === ProjectStatus.MOCK_UP"
              class="pointer-events-none opacity-70 bg-purple-500/10 border border-purple-500/30 text-purple-300 px-4 py-3 rounded-lg font-medium text-center text-sm min-h-11 flex items-center justify-center"
            >
              Mock Up
            </span>

            <a
              v-else-if="project.status === ProjectStatus.INSTALL"
              :href="
                apkDownloadUrl ??
                'https://github.com/mario-gurmeshevski/multi_game_dashboard/releases/latest'
              "
              rel="noopener noreferrer"
              aria-label="Install latest version of OS Logic"
              class="bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 text-green-300 hover:text-green-200 px-4 py-3 rounded-lg font-medium transition-all duration-200 text-center text-sm hover:border-green-400/50 min-h-11 flex items-center justify-center touch-manipulation"
              target="_blank"
            >
              {{ apkDownloadUrl ? 'Install' : 'Install (GitHub)' }}
            </a>

            <a
              v-else
              :href="project.liveUrl"
              rel="noopener noreferrer"
              :aria-label="`View live demo of ${project.name}`"
              class="bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-blue-300 hover:text-blue-200 px-4 py-3 rounded-lg font-medium transition-all duration-200 text-center text-sm hover:border-blue-400/50 min-h-11 flex items-center justify-center touch-manipulation"
              target="_blank"
            >
              Live Demo
            </a>

            <a
              v-if="project.githubUrl !== '#'"
              :href="project.githubUrl"
              rel="noopener noreferrer"
              :aria-label="`View GitHub repository for ${project.name}`"
              class="bg-white/5 border border-white/20 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 px-4 py-3 rounded-lg font-medium transition-all duration-200 text-center text-sm min-h-11 flex items-center justify-center touch-manipulation"
              target="_blank"
            >
              GitHub
            </a>
            <span
              v-else
              class="pointer-events-none opacity-50 bg-white/5 border border-white/20 text-gray-300 px-4 py-3 rounded-lg font-medium text-center text-sm min-h-11 flex items-center justify-center"
            >
              GitHub<span class="sr-only"> (repository not available)</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, type ComponentPublicInstance } from 'vue'
import { motion } from 'motion-v'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { elementRef, isVisible } = useScrollAnimation()
const reducedMotion = usePrefersReducedMotion()

const cardRefs = ref<ComponentPublicInstance[]>([])
const cardHeight = ref<number>(0)

let resizeObserver: ResizeObserver | null = null

const getCardEl = (instance: ComponentPublicInstance | null | undefined): HTMLElement | null => {
  const el = instance?.$el
  return el instanceof HTMLElement ? el : null
}

const measureCards = (): void => {
  const heights = cardRefs.value.map(getCardEl).map((el) => el?.offsetHeight ?? 0)
  const tallest = Math.max(...heights, 0)
  if (tallest > 0) cardHeight.value = tallest
}

const scrollIntoView = () => {
  elementRef.value?.scrollIntoView({ behavior: 'smooth' })
}

defineExpose({ scrollIntoView })

enum ProjectStatus {
  LIVE = 'live',
  DEPRECATED = 'deprecated',
  COMING_SOON = 'coming_soon',
  MOCK_UP = 'mock_up',
  INSTALL = 'install'
}

const apkDownloadUrl = ref<string | null>(null)
let abortController: AbortController | null = null

onMounted(async () => {
  abortController = new AbortController()
  try {
    const res = await fetch(
      'https://api.github.com/repos/mario-gurmeshevski/multi_game_dashboard/releases/latest',
      { signal: abortController.signal }
    )
    const data = await res.json()
    const apk = data.assets?.find((asset: { name: string }) => asset.name.endsWith('.apk'))
    if (apk) apkDownloadUrl.value = apk.browser_download_url
  } catch {
    apkDownloadUrl.value = null
  }

  nextTick(() => {
    measureCards()
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => measureCards())
      cardRefs.value.map(getCardEl).forEach((el) => {
        if (el) resizeObserver?.observe(el)
      })
    }
  })
  if (document.fonts?.ready) document.fonts.ready.then(measureCards).catch(() => {})
  window.addEventListener('resize', measureCards)
})

onUnmounted(() => {
  abortController?.abort()
  resizeObserver?.disconnect()
  resizeObserver = null
  window.removeEventListener('resize', measureCards)
})

interface Project {
  id: number
  name: string
  description: string
  techStack: string[]
  liveUrl: string
  githubUrl: string
  status: ProjectStatus
}

const projects: Project[] = [
  {
    id: 1,
    name: 'E-commerce Honey Store',
    description:
      'Online store website built with React(Vite), Tailwind CSS, Nest JS and PostgreSQL database. Backend repository is private, but frontend is available for review.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Nest JS', 'PostgreSQL'],
    liveUrl: 'https://e-commerce-mario-gurmeshevski.vercel.app/',
    githubUrl: 'https://github.com/mario-gurmeshevski/e_commerce_project',
    status: ProjectStatus.LIVE
  },
  {
    id: 2,
    name: 'Portfolio Website',
    description: 'Responsive portfolio website built with Vue, Tailwind CSS and Vite.',
    techStack: ['Vue', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://mariogurmesevski.com/',
    githubUrl: 'https://github.com/mario-gurmeshevski/portfolio-vue',
    status: ProjectStatus.LIVE
  },
  {
    id: 3,
    name: 'Personal Website(Old)',
    description: 'Responsive personal website built with HTML, CSS, JavaScript and Tailwind CSS.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://mario-gurmeshevski.github.io/portfolio-basic/',
    githubUrl: 'https://github.com/mario-gurmeshevski/portfolio-basic',
    status: ProjectStatus.LIVE
  },
  {
    id: 4,
    name: 'OS Logic',
    description:
      'An educational Android game app that teaches operating system CPU scheduling algorithms and boolean logic gates through interactive puzzles',
    techStack: ['Java', 'SQLite'],
    liveUrl: '#',
    githubUrl: 'https://github.com/mario-gurmeshevski/multi_game_dashboard',
    status: ProjectStatus.INSTALL
  },
  {
    id: 5,
    name: 'Taste & Learn',
    description:
      'An interactive video quiz application where users watch synchronized video content and answer timed questions. ',
    techStack: ['React', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://tasteandlearn.vercel.app',
    githubUrl: 'https://github.com/mario-gurmeshevski/taste_and_learn',
    status: ProjectStatus.LIVE
  },
  {
    id: 6,
    name: 'Crypto Alert Tool',
    description:
      'Telegram bot for tracking cryptocurrency portfolios and market data with real-time updates and notifications.',
    techStack: ['Python', 'Selenium'],
    liveUrl: 'Deprecated',
    githubUrl: 'https://github.com/mario-gurmeshevski/crypto-telegram-bot',
    status: ProjectStatus.DEPRECATED
  },
  {
    id: 7,
    name: 'Inbox Lens',
    description:
      'Self-hosted email monitoring dashboard that fetches Gmail via IMAP, caches messages in SQLite, and tags them with keyword-based priority levels in real time.',
    techStack: ['Python', 'FastAPI', 'SQLite', 'Docker'],
    liveUrl: '#',
    githubUrl: 'https://github.com/mario-gurmeshevski/inbox_lens',
    status: ProjectStatus.COMING_SOON
  }
]
</script>

<style scoped>
.project-card {
  transition:
    transform 0.2s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.project-card:hover {
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

/* Tech stack badges */
.project-card span[class*='bg-white/10'] {
  transition: all 0.2s ease;
}

.project-card:hover span[class*='bg-white/10'] {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.3);
}

/* Button hover effects */
.project-card a {
  transition: all 0.2s ease;
}

/* Mobile-specific: disable hover transform effect */
@media (max-width: 640px) {
  .project-card:hover {
    transform: none !important;
  }
}
</style>
