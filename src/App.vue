<script setup lang="ts">
import { ref, provide } from 'vue'
import { RouterView } from 'vue-router'
import AboutMeSidebar from '@/components/AboutMeSidebar.vue'
import NavBar from '@/components/NavBar.vue'
import FooterSection from '@/components/FooterSection.vue'

const scrollContainer = ref<HTMLElement | null>(null)
const setScrollLock = (locked: boolean): void => {
  if (scrollContainer.value) {
    scrollContainer.value.style.overflow = locked ? 'hidden' : ''
  }
}
provide('setScrollLock', setScrollLock)
</script>

<template>
  <div class="flex w-full">
    <div
      class="bg text-white flex flex-col min-h-screen relative w-full bg-slate-950 overflow-x-hidden"
    >
      <AboutMeSidebar />
      <div ref="scrollContainer" class="flex-1 overflow-y-auto flex flex-col">
        <NavBar />
        <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
          <RouterView />
        </main>
        <FooterSection />
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0.5px, transparent 0.7px),
    linear-gradient(rgba(255, 255, 255, 0.05) 0.5px, transparent 0.7px);
  background-size:
    30px 30px,
    30px 30px;
  background-repeat: repeat, repeat;
  background-attachment: fixed;
  z-index: 1;
  pointer-events: none;
}

@media (max-width: 480px) {
  .bg::before {
    background-size:
      15px 15px,
      15px 15px;
  }
}

@media (min-width: 481px) and (max-width: 768px) {
  .bg::before {
    background-size:
      20px 20px,
      20px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bg::before {
    background-attachment: scroll;
  }
}

@media (prefers-contrast: high) {
  .bg::before {
    background-image:
      linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0.5px, transparent 0.7px),
      linear-gradient(rgba(255, 255, 255, 0.08) 0.5px, transparent 0.7px);
  }
}
</style>
