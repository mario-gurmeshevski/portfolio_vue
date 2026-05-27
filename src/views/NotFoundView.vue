<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { motion } from 'motion-v'
</script>

<template>
  <section class="container mx-auto px-4 py-8 sm:py-12 lg:py-16 max-w-4xl">
    <div class="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
      >
        <h1 class="text-6xl sm:text-8xl font-light text-white mb-4">404</h1>
        <p class="text-lg sm:text-xl text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist.
        </p>
        <RouterLink
          to="/"
          class="inline-block px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors duration-300"
        >
          Go Home
        </RouterLink>
      </motion.div>
    </div>
  </section>
</template>
