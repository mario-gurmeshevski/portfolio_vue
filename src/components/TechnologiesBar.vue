<template>
  <div class="max-w-[600px] mx-auto overflow-hidden">
    <section
      ref="techBarRef"
      class="tech-bar w-max flex overflow-hidden whitespace-nowrap"
      @mouseenter="pauseAnimation"
      @mouseleave="resumeAnimation"
    >
      <motion.div
        class="inline-block mb-9 mr-6 mt-1 group relative flex-shrink-0"
        v-for="technology in technologies"
        :key="technology.id"
        :initial="{ opacity: 0, scale: 0, rotate: -180 }"
        :animate="{ opacity: 1, scale: 1, rotate: 0 }"
        :transition="{
          duration: 0.6,
          delay: technology.id * 0.03,
          ease: [0.34, 1.56, 0.64, 1],
        }"
        :style="{ opacity: 0 }"
      >
        <component
          :is="technology.icon"
          class="w-8 h-8 tech-icon transition-all duration-300 ease-in-out opacity-30 group-hover:opacity-100 group-hover:scale-125"
          :style="{ '--hover-color': technology.color || '#2aaaea' }"
          :aria-label="technology.name"
        />
        <span
          class="absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-900/95 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-y-2 group-hover:translate-y-0 whitespace-nowrap pointer-events-none border border-white/10 shadow-lg"
        >
          {{ technology.name }}
        </span>
      </motion.div>

      <motion.div
        class="inline-block mb-8 mr-6 group relative flex-shrink-0 mt-[3px]"
        v-for="technology in technologies"
        :key="'dup-' + technology.id"
        :initial="{ opacity: 0, scale: 0, rotate: -180 }"
        :animate="{ opacity: 1, scale: 1, rotate: 0 }"
        :transition="{
          duration: 0.6,
          delay: technology.id * 0.03,
          ease: [0.34, 1.56, 0.64, 1],
        }"
        :style="{ opacity: 0 }"
      >
        <component
          :is="technology.icon"
          class="w-8 h-8 tech-icon transition-all duration-300 ease-in-out opacity-30 group-hover:opacity-100 group-hover:scale-125"
          :style="{ '--hover-color': technology.color || '#2aaaea' }"
          :aria-label="technology.name"
        />
        <span
          class="absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-900/95 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-y-2 group-hover:translate-y-0 whitespace-nowrap pointer-events-none border border-white/10 shadow-lg"
        >
          {{ technology.name }}
        </span>
      </motion.div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { animate, motion } from 'motion-v'

interface Technology {
  id: number
  name: string
  icon: string
  color: string
}

const technologies = ref<Technology[]>([
  { id: 17, name: 'HTML5', icon: 'SiHtml5', color: '#E54C20' },
  { id: 18, name: 'CSS3', icon: 'SiCss3', color: '#274DE3' },
  { id: 2, name: 'Javascript', icon: 'SiJavascript', color: '#FCDC00' },
  { id: 3, name: 'Typescript', icon: 'SiTypescript', color: '#2E79C7' },
  { id: 11, name: 'React', icon: 'SiReact', color: '#58C4DC' },
  { id: 12, name: 'Angular', icon: 'SiAngular', color: '#DD002E' },
  { id: 13, name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06b6d4' },
  { id: 4, name: 'C++', icon: 'SiCplusplus', color: '#659AD1' },
  { id: 1, name: 'Python', icon: 'SiPython', color: '#FFD846' },
  { id: 10, name: 'Node.js', icon: 'SiNodedotjs', color: '#69A063' },
  { id: 9, name: 'NestJS', icon: 'SiNestjs', color: '#EA2845' },
  { id: 5, name: 'C#', icon: 'SiCsharp', color: '#A279DD' },
  { id: 6, name: 'PostgreSQL', icon: 'SiPostgresql', color: '#346793' },
  { id: 7, name: 'Firebase', icon: 'SiFirebase', color: '#F9A01B' },
  { id: 8, name: 'MongoDB', icon: 'SiMongodb', color: '#016949' },
  { id: 14, name: 'GitHub', icon: 'SiGithub', color: '#8D31AB' },
  { id: 15, name: 'Git', icon: 'SiGit', color: '#F05233' },
  { id: 16, name: 'Visual Studio Code', icon: 'SiVisualstudiocode', color: '#1F9CF0' },
])

const techBarRef = ref<HTMLElement | null>(null)
let animationControl: ReturnType<typeof animate> | null = null

onMounted(() => {
  if (techBarRef.value) {
    animationControl = animate(
      techBarRef.value as HTMLElement,
      { x: ['0%', '-50%'] },
      {
        duration: 40,
        repeat: Infinity,
        ease: 'linear',
      },
    )
  }
})

const pauseAnimation = (): void => {
  if (animationControl) {
    animationControl.pause()
  }
}

const resumeAnimation = (): void => {
  if (animationControl) {
    animationControl.play()
  }
}
</script>

<style scoped>
.tech-icon {
  filter: drop-shadow(0 0 0px var(--hover-color));
  transition: all 0.3s ease;
}

.tech-icon:hover {
  color: var(--hover-color);
  filter: drop-shadow(0 0 3px var(--hover-color));
}

/* Floating animation for tech icons */
.group {
  animation: float 3s ease-in-out infinite;
}

.group:nth-child(even) {
  animation-delay: -1.5s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

/* Glow pulse on hover */
.group:hover {
  animation: none;
}
</style>
