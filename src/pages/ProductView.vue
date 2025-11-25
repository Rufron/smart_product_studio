<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import Spinner from '../components/Spinner.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

const isDeleting = ref(false)
const errorMessage = ref('')

const product = computed(() => productsStore.currentProduct)

const loadProduct = async () => {
  errorMessage.value = ''
  try {
    await productsStore.fetchProductById(route.params.id)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Product not found.'
  }
}

const handleDelete = async () => {
  if (!product.value) return
  const confirmed = window.confirm('Delete this product? This cannot be undone.')
  if (!confirmed) return

  try {
    isDeleting.value = true
    await productsStore.deleteProduct(product.value.id)
    router.push('/products')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Unable to delete product.'
  } finally {
    isDeleting.value = false
  }
}

onMounted(loadProduct)

watch(
  () => route.params.id,
  () => {
    loadProduct()
  }
)
</script>

<template>
  <section>
    <button class="text-primary mb-6 font-semibold" @click="router.back()">← Back</button>

    <div v-if="productsStore.isLoading && !product" class="card p-6">
      <Spinner text="Loading product" />
    </div>

    <div v-else-if="product" class="card overflow-hidden">
      <div class="grid gap-6 md:grid-cols-2">
        <div class="bg-slate-100 p-4 flex items-center justify-center">
          <img :src="product.thumbnail" :alt="product.title" class="max-h-72 object-contain rounded-lg" />
        </div>
        <div class="p-6 space-y-4">
          <div>
            <p class="text-sm uppercase text-primary tracking-widest">{{ product.category }}</p>
            <h1 class="text-3xl font-bold text-slate-900 mt-1">{{ product.title }}</h1>
            <p class="text-slate-600 mt-2">{{ product.description }}</p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="p-4 rounded-lg bg-primary/5">
              <p class="text-sm text-slate-500">Price</p>
              <p class="text-2xl font-semibold text-primary">${{ product.price }}</p>
            </div>
            <div class="p-4 rounded-lg bg-slate-50">
              <p class="text-sm text-slate-500">Stock</p>
              <p class="text-2xl font-semibold">{{ product.stock }}</p>
            </div>
            <div class="p-4 rounded-lg bg-slate-50">
              <p class="text-sm text-slate-500">Rating</p>
              <p class="text-2xl font-semibold">{{ product.rating }}</p>
            </div>
            <div class="p-4 rounded-lg bg-slate-50">
              <p class="text-sm text-slate-500">Discount</p>
              <p class="text-2xl font-semibold">{{ product.discountPercentage }}%</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-3">
            <button class="btn-primary" @click="router.push('/products')">Back to list</button>
            <button
              class="px-4 py-2 rounded-md border border-red-300 text-red-700 hover:bg-red-50 disabled:opacity-60"
              @click="handleDelete"
              :disabled="isDeleting"
            >
              {{ isDeleting ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="card p-6 text-red-600">
      {{ errorMessage || 'Product not available.' }}
    </div>
  </section>
</template>
