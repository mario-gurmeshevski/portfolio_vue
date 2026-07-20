<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="mt-auto">
    <div class="py-6 sm:py-0 px-4 sm:px-6">
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
        <p class="text-gray-400 text-sm sm:text-base text-center sm:text-left order-2 sm:order-1">
          © {{ currentYear }} Mario Gurmeshevski. All rights reserved.
        </p>
        <div class="flex gap-4 sm:gap-6 justify-center sm:justify-end order-1 sm:order-2">
          <a
            href="https://github.com/mario-gurmeshevski"
            rel="noopener noreferrer"
            target="_blank"
            class="text-gray-400 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5 touch-manipulation"
            aria-label="Mario Gurmeshevski on GitHub"
          >
            <SiGithub class="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/mario-gurmeshevski-372644291"
            rel="noopener noreferrer"
            target="_blank"
            class="text-gray-400 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5 touch-manipulation"
            aria-label="Mario Gurmeshevski on LinkedIn"
          >
            <SiLinkedin class="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
