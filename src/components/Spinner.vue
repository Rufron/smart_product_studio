<script setup>
defineProps({
  text: {
    type: String,
    default: 'Loading...',
  },
  colorClass: {
    type: String,
    default: 'text-primary',
  },
})
</script>

<template>
  <div :class="['flex items-center justify-center gap-3', colorClass]">
    <span class="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"></span>
    <p class="text-sm font-medium">{{ text }}</p>
  </div>
</template>
