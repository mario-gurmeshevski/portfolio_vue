<template>
  <div ref="elementRef" class="container mx-auto px-4 max-w-4xl">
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
      aria-labelledby="education-heading"
    >
      <h1
        id="education-heading"
        class="text-3xl sm:text-5xl md:text-6xl font-light text-white mb-4 bg-linear-to-r from-white via-blue-50 to-white bg-clip-text"
      >
        Education & Courses
      </h1>
    </motion.section>

    <section aria-labelledby="formal-education-heading">
      <motion.div
        :initial="reducedMotion ? false : { opacity: 0, y: 50 }"
        :animate="
          reducedMotion
            ? { opacity: 1, y: 0 }
            : isVisible
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 50 }
        "
        :transition="{ duration: 0.5, delay: 0.1 }"
        class="bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 backdrop-blur-sm"
      >
        <h2 id="formal-education-heading" class="sr-only">Formal Education</h2>
        <div class="space-y-4 sm:space-y-6">
          <motion.div
            v-for="(edu, index) in education"
            :key="index"
            :initial="reducedMotion ? false : { opacity: 0, x: -30 }"
            :animate="
              reducedMotion
                ? { opacity: 1, x: 0 }
                : isVisible
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -30 }
            "
            :whileHover="{
              scale: 1.03,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              borderColor: 'rgba(59, 130, 246, 0.5)',
              boxShadow: '0 8px 30px rgba(59, 130, 246, 0.2)'
            }"
            :transition="
              isVisible ? { duration: 0.2 } : { duration: 0.5, delay: 0.2 + index * 0.1 }
            "
            class="edu-card flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg p-3 sm:p-4 gap-2 sm:gap-0 cursor-default border border-transparent"
          >
            <div class="grow">
              <h3 class="text-base sm:text-lg font-medium text-white mb-1 sm:mb-2">
                {{ edu.institution }}
              </h3>
              <p class="text-sky-300 font-medium text-sm sm:text-base">
                {{ edu.degree }}
              </p>
            </div>
            <span class="text-sm text-gray-400 self-start sm:self-auto">
              {{ edu.duration }}
            </span>
          </motion.div>
        </div>

        <hr class="my-4 sm:my-6 border-gray-600" aria-hidden="true" />

        <h2 id="courses-heading" class="sr-only">Courses & Certifications</h2>
        <div class="space-y-3 sm:space-y-4">
          <motion.div
            v-for="(course, index) in courses"
            :key="index"
            :initial="reducedMotion ? false : { opacity: 0, x: -30 }"
            :animate="
              reducedMotion
                ? { opacity: 1, x: 0 }
                : isVisible
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -30 }
            "
            :whileHover="{
              scale: 1.03,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              borderColor: 'rgba(168, 85, 247, 0.5)',
              boxShadow: '0 8px 30px rgba(168, 85, 247, 0.2)'
            }"
            :transition="
              isVisible ? { duration: 0.2 } : { duration: 0.5, delay: 0.4 + index * 0.1 }
            "
            class="course-card flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg p-3 sm:p-4 gap-2 sm:gap-0 cursor-default border border-transparent"
          >
            <div class="grow">
              <h4 class="text-sm sm:text-base font-medium text-white mb-1 sm:mb-2">
                {{ course.provider }}
              </h4>
              <p class="text-purple-300 font-medium text-xs sm:text-sm">
                {{ course.name }}
              </p>
            </div>
            <span class="text-sm text-gray-400 self-start sm:self-auto">
              {{ course.year }}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { motion } from 'motion-v'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { elementRef, isVisible } = useScrollAnimation()
const reducedMotion = usePrefersReducedMotion()

interface Education {
  institution: string
  degree: string
  duration: string
}

interface Course {
  name: string
  provider: string
  year: string
}

const education: Education[] = [
  {
    institution: 'Faculty of Computer Science and Engineering',
    degree: 'Internet, Networks and Security',
    duration: '2024 - Present'
  },
  {
    institution: 'High School Algoritam',
    degree: 'Human Sciences A',
    duration: '2020 - 2024'
  }
]

const courses: Course[] = [
  {
    name: 'Full-Stack Web Development',
    provider: 'Qinshift',
    year: '2022-2023'
  },
  {
    name: 'Basics of C++',
    provider: 'Semos',
    year: '2018'
  },
  {
    name: 'Basics of Html & Css',
    provider: 'Semos',
    year: '2017'
  }
]
</script>

<style scoped>
.edu-card,
.course-card {
  transition:
    transform 0.2s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.edu-card:hover,
.course-card:hover {
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

/* Mobile-specific: disable hover transform effect */
@media (max-width: 640px) {
  .edu-card:hover,
  .course-card:hover {
    transform: none !important;
  }
}
</style>
