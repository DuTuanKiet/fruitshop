import { createRouter, createWebHistory } from "vue-router"

/* ================= USER PAGES ================= */

import HomePage from "@/pages/HomePage.vue"
import LoginPage from "@/pages/LoginPage.vue"
import RegisterPage from "@/pages/RegisterPage.vue"
import ProductsPage from "@/pages/ProductsPage.vue"
import ProductDetailPage from "@/pages/ProductDetailPage.vue"
import RecommendationsPage from "@/pages/RecommendationsPage.vue"
import CartPage from "@/pages/CartPage.vue"
import CheckoutPage from "@/pages/CheckoutPage.vue"
import PromotionPage from "@/pages/PromotionPage.vue"
import NewsPage from "@/pages/NewsPage.vue"
import ContactPage from "@/pages/ContactPage.vue"
import OrderHistory from "@/pages/OrderHistory.vue"
import OrderDetail from "@/pages/OrderDetail.vue"
import PolicyPage from "@/pages/PolicyPage.vue"
import AccountView from "@/pages/AccountPage.vue"
import NewsDetailPage from "@/pages/NewsDetailPage.vue"
import CheckoutSuccessPage from "@/pages/CheckoutSuccessPage.vue"
import CheckoutFailurePage from "@/pages/CheckoutFailurePage.vue"
import GiftBoxPage from "@/pages/GiftBoxPage.vue"

const routes = [
  /* ================= PUBLIC ================= */

  { path: "/", component: HomePage, name: "UserHome" },

  { path: "/login", component: LoginPage, name: "Login", meta: { guestOnly: true } },

  { path: "/register", component: RegisterPage, name: "Register", meta: { guestOnly: true } },

  { path: "/products", component: ProductsPage },

  { path: "/products/:id", component: ProductDetailPage, props: true },

  { path: "/gift-box", name: "GiftBox", component: GiftBoxPage },
  
  { path: "/recommendations", component: RecommendationsPage },

  { path: "/promotions", component: PromotionPage },

  { path: "/news", component: NewsPage },

  { path: "/news/:id", name: "NewsDetail", component: NewsDetailPage, props: true },

  { path: "/contact", component: ContactPage },

  /* ================= AUTH REQUIRED ================= */

  { path: "/cart", component: CartPage, meta: { requiresAuth: true } },

  { path: "/checkout", component: CheckoutPage, meta: { requiresAuth: true } },

  { path: "/checkout-success", component: CheckoutSuccessPage },

  { path: "/checkout-failure", component: CheckoutFailurePage },

  {
    path: "/orders",
    component: OrderHistory,
    name: "OrderHistory",
    meta: { requiresAuth: true },
  },

  {
    path: "/orders/:id",
    component: OrderDetail,
    name: "OrderDetail",
    props: true,
    meta: { requiresAuth: true },
  },

  { path: "/policy/:type", name: "Policy", component: PolicyPage },

  { path: "/account", name: "Account", component: AccountView, meta: { requiresAuth: true } },

  /* ================= PLACEHOLDER ================= */

  {
    path: "/forgot-password",
    component: {
      template: '<div class="p-10 text-center">Chức năng đang phát triển 🚧</div>',
    },
  },

  {
    path: "/account/edit",
    component: {
      template: '<div class="p-10 text-center">Chức năng đang phát triển 🚧</div>',
    },
  },

  {
    path: "/account/change-password",
    component: {
      template: '<div class="p-10 text-center">Chức năng đang phát triển 🚧</div>',
    },
  },

  /* ================= ADMIN ================= */

  {
    path: "/admin",
    component: () => import("../admin/modules/dashboard/pages/Dashboard.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/users",
    component: () => import("../admin/modules/users/pages/UserList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/users/:id",
    component: () => import("../admin/modules/users/pages/UserDetail.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/products",
    component: () => import("../admin/modules/products/pages/ProductList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/products/create",
    component: () => import("../admin/modules/products/pages/ProductCreate.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/products/:id/edit",
    component: () => import("../admin/modules/products/pages/ProductEdit.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/categories",
    component: () => import("../admin/modules/categories/pages/CategoryList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/promotions",
    component: () => import("../admin/modules/promotions/pages/AdminPromotionPage.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/promotions/create",
    component: () => import("../admin/modules/promotions/pages/AdminPromotionCreate.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/promotions/:id/edit",
    name: "AdminPromotionEdit",
    component: () => import("../admin/modules/promotions/pages/AdminPromotionEdit.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/orders",
    component: () => import("../admin/modules/orders/pages/OrderList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/orders/:id",
    component: () => import("../admin/modules/orders/pages/OrderDetail.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/feedback",
    component: () => import("../admin/modules/feedback/pages/FeedbackList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/feedback/:id",
    component: () => import("../admin/modules/feedback/pages/FeedbackDetail.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/news",
    component: () => import("../admin/modules/news/pages/NewsList.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/news/create",
    component: () => import("../admin/modules/news/pages/NewsCreate.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/news/:id/edit",
    component: () => import("../admin/modules/news/pages/NewsEdit.vue"),
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/analytics",
    component: () => import("../admin/modules/analytics/pages/AnalyticsDashboard.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
    path: "/admin/settings",
    name: "AdminStoreSettings",
    component: () => import("../admin/modules/settings/pages/StoreSettingsPage.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
  },

  {
  path: "/admin/giftbox",
  name: "AdminGiftbox",
  component: () => import("../admin/modules/giftbox/pages/GiftboxAdminPage.vue"),
  meta: { requiresAuth: true, requiresAdmin: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user"))

  if (to.meta.requiresAuth && !token) {
    return next({ name: "Login" })
  }

  if (to.meta.guestOnly && token) {
    return next({ name: "UserHome" })
  }

  if (to.meta.requiresAdmin && user?.role !== "admin") {
    return next({ name: "UserHome" })
  }

  next()
})

export default router