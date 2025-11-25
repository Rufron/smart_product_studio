<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import ProductTable from '../components/ProductTable.vue'
import Spinner from '../components/Spinner.vue'

const router = useRouter()
const productsStore = useProductsStore()

const searchTerm = ref('')
const selectedCategory = ref('all')
let searchTimeout

const triggerFetch = (overrides = {}) => {
  productsStore
    .fetchProducts({
      search: searchTerm.value,
      category: selectedCategory.value,
      ...overrides,
    })
    .catch((error) => {
      console.error('Failed to fetch products', error)
    })
}

const handleSearchChange = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => triggerFetch({ skip: 0 }), 300)
}

const handleCategoryChange = () => {
  triggerFetch({ skip: 0 })
}

const handleViewProduct = (product) => {
  router.push(`/products/${product.id}`)
}

const handleAddProduct = () => {
  router.push('/products/new')
}

onMounted(async () => {
  await productsStore.fetchCategories()
  triggerFetch()
})

watch(() => searchTerm.value, handleSearchChange)
watch(() => selectedCategory.value, handleCategoryChange)

onBeforeUnmount(() => {
  clearTimeout(searchTimeout)
})
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-sm uppercase text-primary tracking-widest">Dashboard</p>
        <h1 class="text-3xl font-bold text-slate-900">Products</h1>
        <p class="text-slate-500">Browse, search, and manage products from the DummyJSON API.</p>
      </div>
      <button class="btn-primary self-start" @click="handleAddProduct">Add New Product</button>
    </div>

    <div class="card p-4 grid gap-4 md:grid-cols-3">
      <div class="md:col-span-2">
        <label class="block text-sm font-medium text-slate-600">Search</label>
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search products by title"
          class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-600">Category</label>
        <select
          v-model="selectedCategory"
          class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary capitalize"
        >
          <option value="all">All categories</option>
          <option v-for="category in productsStore.categories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
    </div>

    <div v-if="productsStore.error" class="card border border-red-200 bg-red-50 p-4 text-red-700">
      {{ productsStore.error }}
    </div>

    <div v-if="productsStore.isLoading" class="card p-6">
      <Spinner text="Loading products" />
    </div>

    <ProductTable v-else :products="productsStore.products" @view="handleViewProduct" />
  </section>
</template>
