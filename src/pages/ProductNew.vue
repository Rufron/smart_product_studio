<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import Spinner from '../components/Spinner.vue'

const router = useRouter()
const productsStore = useProductsStore()

const form = reactive({
  title: '',
  description: '',
  category: '',
  price: '',
  stock: '',
  thumbnail: '',
})

const errorMessage = ref('')

const validate = () => {
  if (!form.title || !form.price || !form.stock) {
    return 'Title, price, and stock are required.'
  }
  return ''
}

const handleSubmit = async () => {
  const validationError = validate()
  if (validationError) {
    errorMessage.value = validationError
    return
  }
  errorMessage.value = ''
  try {
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    }
    const product = await productsStore.addProduct(payload)
    router.push(`/products/${product.id}`)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Unable to add product.'
  }
}
</script>

<template>
  <section class="card p-6">
    <h1 class="text-2xl font-bold text-slate-900 mb-1">Add New Product</h1>
    <p class="text-slate-500 mb-6">Fill the form to post a product to DummyJSON.</p>

    <form class="grid gap-5" @submit.prevent="handleSubmit">
      <div>
        <label class="block text-sm font-medium text-slate-600">Title *</label>
        <input v-model="form.title" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" required />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-600">Description</label>
        <textarea v-model="form.description" rows="3" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="What makes this product great?" />
      </div>
      <div class="grid gap-5 md:grid-cols-3">
        <div>
          <label class="block text-sm font-medium text-slate-600">Category</label>
          <input v-model="form.category" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="e.g. smartphones" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-600">Price *</label>
          <input v-model="form.price" type="number" min="0" step="0.01" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-600">Stock *</label>
          <input v-model="form.stock" type="number" min="0" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" required />
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-600">Thumbnail URL</label>
        <input v-model="form.thumbnail" type="url" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="https://" />
      </div>

      <div class="flex flex-wrap gap-3 pt-2">
        <button class="btn-primary" type="submit" :disabled="productsStore.isLoading">
          <Spinner v-if="productsStore.isLoading" text="Saving" color-class="text-white" />
          <span v-else>Save product</span>
        </button>
        <button type="button" class="px-4 py-2 rounded-md border border-slate-200" @click="router.push('/products')">Cancel</button>
      </div>
    </form>

    <div v-if="errorMessage" class="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{{ errorMessage }}</div>
  </section>
</template>
