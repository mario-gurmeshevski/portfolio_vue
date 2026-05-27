<script setup lang="ts">
interface Technology {
  id: number
  name: string
  icon: string
  color: string
}

defineProps<{ technology: Technology }>()
</script>

<template>
  <component
    :is="technology.icon"
    class="w-8 h-8 tech-icon transition-all duration-300 ease-in-out opacity-30"
    :style="{ '--hover-color': technology.color || '#2aaaea' }"
    :aria-label="technology.name"
  />
  <span
    class="tech-label absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-900/95 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md opacity-0 transition-all duration-300 ease-in-out translate-y-2 whitespace-nowrap pointer-events-none border border-white/10 shadow-lg"
  >
    {{ technology.name }}
  </span>
</template>
