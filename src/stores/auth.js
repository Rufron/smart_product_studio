import { defineStore } from 'pinia'
import apiClient from '../lib/api'

const TOKEN_KEY = 'ps_app_token'
const USER_KEY = 'ps_app_user'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
    isLoading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
  actions: {
    async login(credentials) {
      this.isLoading = true
      this.error = null

      try {
        const { data } = await apiClient.post('/auth/login', credentials)
        const token = data.accessToken || data.token
        if (!token) {
          throw new Error('Login succeeded but no access token was returned.')
        }
        this.token = token
        this.user = data
        localStorage.setItem(TOKEN_KEY, token)
        localStorage.setItem(USER_KEY, JSON.stringify(data))
        return data
      } catch (error) {
        const message = error.response?.data?.message || 'Unable to sign in. Please try again.'
        this.error = message
        throw new Error(message)
      } finally {
        this.isLoading = false
      }
    },
    logout() {
      this.token = null
      this.user = null
      this.error = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
    restoreSession() {
      const token = localStorage.getItem(TOKEN_KEY)
      const storedUser = localStorage.getItem(USER_KEY)
      this.token = token
      this.user = storedUser ? JSON.parse(storedUser) : null
    },
  },
})
