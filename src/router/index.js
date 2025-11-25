import { createRouter, createWebHashHistory } from 'vue-router'
import LoginPage from '../pages/LoginPage.vue'
import ProductsPage from '../pages/ProductsPage.vue'
import ProductView from '../pages/ProductView.vue'
import ProductNew from '../pages/ProductNew.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/products',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/products',
      name: 'products',
      component: ProductsPage,
      meta: { requiresAuth: true },
    },
    {
      path: '/products/new',
      name: 'product-new',
      component: ProductNew,
      meta: { requiresAuth: true },
    },
    {
      path: '/products/:id',
      name: 'product-view',
      component: ProductView,
      meta: { requiresAuth: true },
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/products',
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next('/login')
    return
  }

  if (to.path === '/login' && auth.isAuthenticated) {
    next('/products')
    return
  }

  next()
})

export default router
