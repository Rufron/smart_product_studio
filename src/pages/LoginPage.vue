<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Spinner from '../components/Spinner.vue'

const router = useRouter()
const authStore = useAuthStore()

const credentials = reactive({
  username: 'emilys',
  password: 'emilyspass',
})

const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  try {
    await authStore.login(credentials)
    router.push('/products')
  } catch (error) {
    errorMessage.value = error.message || 'Unable to login.'
  }
}
</script>

<template>
  <section class="flex justify-center">
    <div class="card w-full max-w-lg p-8">
      <div class="text-center mb-8">
        <p class="text-sm uppercase text-primary tracking-widest">Welcome back</p>
        <h1 class="text-3xl font-bold text-slate-900 mt-2">Sign in to Smart Product Studio</h1>
        <p class="text-slate-500 mt-2">Use the DummyJSON demo credentials provided below.</p>
      </div>

      <form class="space-y-5" @submit.prevent="handleSubmit">
        <div>
          <label class="block text-sm font-medium text-slate-700">Username</label>
          <input v-model="credentials.username" type="text" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="Enter username" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700">Password</label>
          <input v-model="credentials.password" type="password" class="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="Enter password" required />
          <p class="text-xs text-slate-400 mt-1">Demo creds: emilys / emilyspass</p>
        </div>

        <button class="btn-primary w-full flex justify-center" type="submit" :disabled="authStore.isLoading">
          <Spinner v-if="authStore.isLoading" text="Signing in" color-class="text-white" />
          <span v-else>Login</span>
        </button>
      </form>

      <div v-if="errorMessage" class="mt-4 rounded-lg border border-red-100 bg-red-50 p-4 text-red-700">
        {{ errorMessage }}
      </div>
    </div>
  </section>
</template>
