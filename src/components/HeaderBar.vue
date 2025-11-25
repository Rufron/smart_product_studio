<script setup>
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const userName = computed(() => authStore.user?.username || 'Guest')

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const goToNewProduct = () => {
  router.push('/products/new')
}
</script>

<template>
  <header class="bg-white border-b border-slate-100 shadow-sm">
    <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div class="flex items-center gap-3">
        <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">PS</div>
        <div>
          <RouterLink to="/products" class="text-2xl font-semibold text-primary hover:text-primary/80">
            Smart Product Studio
          </RouterLink>
          <p class="text-sm text-slate-500">Manage product's catalog</p>
        </div>
      </div>

      <div class="flex items-center gap-3" v-if="isAuthenticated">
        <p class="text-sm text-slate-600">Signed in as <span class="font-semibold">{{ userName }}</span></p>
        <button class="btn-primary" @click="goToNewProduct">Add Product</button>
        <button class="px-4 py-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" @click="handleLogout">
          Logout
        </button>
      </div>

      <div class="flex items-center gap-3" v-else>
        <RouterLink class="btn-primary" to="/login">Login</RouterLink>
      </div>
    </div>
  </header>
</template>
