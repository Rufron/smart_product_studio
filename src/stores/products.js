import { defineStore } from 'pinia'
import apiClient from '../lib/api'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    isLoading: false,
    error: null,
    total: 0,
    currentProduct: null,
    categories: [],
  }),
  actions: {
    async fetchProducts({ search = '', category = '', limit = 20, skip = 0 } = {}) {
      this.isLoading = true
      this.error = null

      try {
        let endpoint = '/products'
        const params = { limit, skip }
        const normalizedCategory = category && category !== 'all' ? String(category).toLowerCase() : ''

        if (search) {
          endpoint = '/products/search'
          params.q = search
        }

        if (!search && normalizedCategory) {
          endpoint = `/products/category/${normalizedCategory}`
        }

        const { data } = await apiClient.get(endpoint, { params })
        let products = data.products || []

        if (normalizedCategory) {
          products = products.filter((product) => product.category.toLowerCase() === normalizedCategory)
        }

        if (search && !endpoint.includes('/search')) {
          const lower = search.toLowerCase()
          products = products.filter((product) => product.title.toLowerCase().includes(lower))
        }

        this.products = products
        this.total = data.total ?? products.length
        return products
      } catch (error) {
        this.error = error.response?.data?.message || 'Unable to load products.'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    async fetchProductById(id) {
      this.isLoading = true
      this.error = null

      try {
        const cached = this.products.find((product) => product.id === Number(id))
        if (cached) {
          this.currentProduct = cached
          return cached
        }
        const { data } = await apiClient.get(`/products/${id}`)
        this.currentProduct = data
        return data
      } catch (error) {
        this.error = error.response?.data?.message || 'Unable to load product.'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    async addProduct(payload) {
      this.isLoading = true
      this.error = null

      try {
        const { data } = await apiClient.post('/products/add', payload)
        this.products = [data, ...this.products]
        return data
      } catch (error) {
        this.error = error.response?.data?.message || 'Unable to add product.'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    async updateProduct(id, payload) {
      try {
        const { data } = await apiClient.put(`/products/${id}`, payload)
        this.products = this.products.map((product) => (product.id === data.id ? data : product))
        if (this.currentProduct?.id === data.id) {
          this.currentProduct = data
        }
        return data
      } catch (error) {
        this.error = error.response?.data?.message || 'Unable to update product.'
        throw error
      }
    },
    async deleteProduct(id) {
      try {
        await apiClient.delete(`/products/${id}`)
        this.products = this.products.filter((product) => product.id !== Number(id))
        if (this.currentProduct?.id === Number(id)) {
          this.currentProduct = null
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Unable to delete product.'
        throw error
      }
    },
    async fetchCategories() {
      if (this.categories.length) return this.categories
      try {
        const { data } = await apiClient.get('/products/categories')
        this.categories = Array.isArray(data) ? data : data?.categories || []
        return this.categories
      } catch (error) {
        console.error('Failed to load categories', error)
        return []
      }
    },
  },
})
