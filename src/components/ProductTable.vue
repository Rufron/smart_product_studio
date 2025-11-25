<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['view'])

const handleView = (product) => {
  emit('view', product)
}
</script>

<template>
  <div v-if="!products.length" class="card p-6 text-center text-slate-500">
    <p>No products found. Try adjusting your search.</p>
  </div>
  <div v-else class="space-y-4">
    <div class="hidden md:block overflow-hidden rounded-xl border border-slate-100 shadow-sm bg-white">
      <table class="w-full text-left">
        <thead class="bg-primary/5 text-primary text-sm uppercase tracking-wide">
          <tr>
            <th class="px-6 py-4">Product</th>
            <th class="px-6 py-4">Category</th>
            <th class="px-6 py-4">Price</th>
            <th class="px-6 py-4">Stock</th>
            <th class="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="product in products"
            :key="product.id"
            class="border-t border-slate-100 hover:bg-slate-50 cursor-pointer"
            @click="handleView(product)"
          >
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <img :src="product.thumbnail" :alt="product.title" class="h-12 w-12 rounded-lg object-cover" />
                <div class="max-w-xs">
                  <p class="font-semibold text-slate-900">{{ product.title }}</p>
                  <p class="text-sm text-slate-500 line-clamp-1">{{ product.description }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 capitalize text-slate-600">{{ product.category }}</td>
            <td class="px-6 py-4 font-semibold text-primary">${{ product.price }}</td>
            <td class="px-6 py-4 text-slate-600">{{ product.stock }}</td>
            <td class="px-6 py-4 text-right">
              <button class="btn-primary" @click.stop="handleView(product)">View</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="md:hidden grid gap-4">
      <ProductCard v-for="product in products" :key="product.id" :product="product" @view="handleView" />
    </div>
  </div>
</template>
