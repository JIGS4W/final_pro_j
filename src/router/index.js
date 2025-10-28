import { createRouter, createWebHistory } from "vue-router"

// ----------------- User Pages -----------------
import HomePage from "../pages/HomePage.vue"
import Products from "../pages/products.vue"
import ProductDetail from "../pages/ProductDetail.vue"
import { useUserStore } from '@/stores/userStore'

// ----------------- Admin Layout + Pages -----------------
import AdminLayout from "../pages/admin/AdminLayout.vue"
import Dashboard from "../pages/admin/Dashboard.vue"
import ProductsAdmin from "../pages/admin/Products.vue"
import OrdersAdmin from "../pages/admin/Orders.vue"
import CustomersAdmin from "../pages/admin/Customers.vue"
import AnalyticsAdmin from "../pages/admin/Analytics.vue"
import SettingsAdmin from "../pages/admin/Settings.vue"

const routes = [
  // ----------------- USER ROUTES -----------------
  { path: "/", component: HomePage },
  { path: "/products", component: Products },
  { path: "/product/:id", component: ProductDetail, props: true },
  { path: "/wishlist", component: () => import("../pages/wishlist.vue") },
  { path: "/auth/login", component: () => import("../pages/auth/Login.vue") },
  { path: "/auth/register", component: () => import("../pages/auth/Register.vue") },

  // ----------------- ADMIN ROUTES -----------------
  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "", component: Dashboard },
      { path: "products", component: ProductsAdmin },
      { path: "orders", component: OrdersAdmin },
      { path: "customers", component: CustomersAdmin },
      { path: "analytics", component: AnalyticsAdmin },
      { path: "settings", component: SettingsAdmin },
    ],
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('@/views/Checkout.vue')
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // ถ้ามี saved position (เช่นกด back) ให้กลับไปจุดเดิม
    if (savedPosition) {
      return savedPosition
    }
    // ถ้าเปลี่ยนหน้าใหม่ → กลับไปบนสุด
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()

  // โหลดสถานะจาก Supabase ถ้ายังไม่มี
  if (userStore.user === null) {
    await userStore.loadFromSupabase()
  }

  // ถ้าไปหน้า wishlist แต่ยังไม่ได้ล็อกอิน
  if (to.path === '/wishlist' && !userStore.isLoggedIn) {
    return next('/auth/login')
  }

  next()
})


export default router
