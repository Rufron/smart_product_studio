<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['view'])
</script>

<template>
  <div class="card p-4 flex gap-4">
    <img :src="product.thumbnail" :alt="product.title" class="h-20 w-20 rounded-lg object-cover" />
    <div class="flex-1">
      <div class="flex flex-col gap-1">
        <p class="text-sm uppercase text-slate-400 tracking-wide">{{ product.category }}</p>
        <h3 class="text-lg font-semibold text-slate-900">{{ product.title }}</h3>
        <p class="text-sm text-slate-500 line-clamp-2">{{ product.description }}</p>
      </div>
      <div class="mt-3 flex items-center justify-between">
        <div>
          <p class="text-primary font-semibold text-lg">${{ product.price }}</p>
          <p class="text-xs text-slate-400">Stock: {{ product.stock }}</p>
        </div>
        <button class="btn-primary" @click="emit('view', product)">View</button>
      </div>
    </div>
  </div>
</template>
