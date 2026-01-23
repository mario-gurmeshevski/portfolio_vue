<script setup lang="ts">
import { RouterView } from 'vue-router'
import AboutMeSidebar from './components/AboutMeSidebar.vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div class="flex w-full">
    <div
      class="bg text-white flex flex-col min-h-screen relative w-full bg-slate-950 overflow-x-hidden"
    >
      <AboutMeSidebar />
      <div class="flex-1 overflow-y-auto">
        <NavBar />
        <main class="flex-1">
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

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-float,
  .animate-pulse-glow {
    animation: none;
  }
}

/* Enhanced button animations */
.button {
  position: relative;
  overflow: hidden;
}

.button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.5s ease;
}

.button:hover::before {
  left: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .button::before {
    display: none;
  }
}
</style>
