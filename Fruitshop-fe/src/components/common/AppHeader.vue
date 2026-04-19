<template>
  <header class="fixed top-0 inset-x-0 bg-white border-b border-gray-100 z-50 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

      <!-- Left: Logo -->
      <div class="flex items-center gap-2 flex-shrink-0">
        <span class="text-2xl font-semibold text-gray-800">FruitShop</span>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8 text-gray-700 font-medium relative">
        <RouterLink to="/" class="nav-link">Trang chủ</RouterLink>
        <RouterLink to="/products" class="nav-link">Sản phẩm</RouterLink>

        <!-- Dropdown: Ưu đãi & Tin tức -->
        <div class="relative group">
          <button class="nav-link flex items-center gap-1">
            Ưu đãi & Tin tức
            <svg xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180 text-gray-500"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            class="absolute top-full left-0 mt-4 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <RouterLink
              to="/promotions"
              class="block px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition">
              Khuyến mãi
            </RouterLink>
            <RouterLink
              to="/news"
              class="block px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition">
              Tin tức
            </RouterLink>
          </div>
        </div>

        <RouterLink to="/contact" class="nav-link">Liên hệ</RouterLink>

        <!-- Dropdown: Giỏ hàng -->
        <div class="relative group">
          <button class="nav-link flex items-center gap-1">
            Giỏ hàng
            <svg xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180 text-gray-500"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            class="absolute top-full left-0 mt-4 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <RouterLink
              to="/cart"
              class="block px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition">
              🛒 Xem giỏ hàng
            </RouterLink>
            <RouterLink
              to="/orders"
              class="block px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition">
              📦 Lịch sử mua hàng
            </RouterLink>
          </div>
        </div>
      </nav>

      <!-- Right: Desktop Search + Auth -->
      <div class="hidden md:flex items-center gap-4">
        <SearchBar />

        <!-- Logged in -->
        <div v-if="isLoggedIn" ref="userMenuRef" class="relative">
          <button
            @click.stop="toggleUserDropdown"
            class="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-green-600 transition focus:outline-none">
            Xin chào, {{ userName }}
            <svg xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform"
              :class="{ 'rotate-180': userDropdownOpen }"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- User Dropdown -->
          <transition name="dropdown">
            <div
              v-if="userDropdownOpen"
              class="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
              <RouterLink
                to="/account"
                class="block px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition"
                @click="closeUserDropdown">
                👤 Thông tin tài khoản
              </RouterLink>
              <button
                @click="logout"
                class="w-full text-left block px-5 py-4 text-sm text-red-600 hover:bg-red-50 transition">
                🚪 Đăng xuất
              </button>
            </div>
          </transition>
        </div>

        <!-- Not logged in -->
        <template v-else>
          <RouterLink
            to="/login"
            class="px-4 py-2 rounded-lg border border-green-600 text-green-600 hover:bg-green-50 transition text-sm font-medium whitespace-nowrap">
            Đăng nhập
          </RouterLink>
        </template>
      </div>

      <!-- Mobile Menu Button -->
      <div class="md:hidden flex items-center gap-2">
        <template v-if="isLoggedIn">
          <span class="text-sm font-medium text-gray-700 truncate max-w-[140px]">
            Xin chào, {{ userName }}
          </span>
        </template>

        <button
          class="p-2 rounded-lg hover:bg-gray-100 transition flex-shrink-0"
          @click="toggleMenu"
          aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 text-gray-700"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="fade">
      <div
        v-if="open"
        class="md:hidden bg-white border-t border-gray-100 shadow-md">
        <div class="px-4 py-4 flex flex-col gap-4">
          <SearchBar />

          <RouterLink to="/" class="font-medium text-gray-700" @click="closeMenu">Trang chủ</RouterLink>
          <RouterLink to="/products" class="font-medium text-gray-700" @click="closeMenu">Sản phẩm</RouterLink>

          <!-- Mobile Dropdown: Ưu đãi & Tin tức -->
          <button
            @click="mobileDropdown = !mobileDropdown"
            class="flex items-center justify-between font-medium text-gray-700">
            Ưu đãi & Tin tức
            <svg xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform"
              :class="{ 'rotate-180': mobileDropdown }"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <transition name="dropdown">
            <div v-if="mobileDropdown" class="ml-4 flex flex-col gap-2">
              <RouterLink to="/promotions" class="text-sm text-gray-600" @click="closeMenu">
                Khuyến mãi
              </RouterLink>
              <RouterLink to="/news" class="text-sm text-gray-600" @click="closeMenu">
                Tin tức
              </RouterLink>
            </div>
          </transition>

          <!-- Mobile Dropdown: Giỏ hàng -->
          <button
            @click="mobileCartDropdown = !mobileCartDropdown"
            class="flex items-center justify-between font-medium text-gray-700">
            Giỏ hàng
            <svg xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform"
              :class="{ 'rotate-180': mobileCartDropdown }"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <transition name="dropdown">
            <div v-if="mobileCartDropdown" class="ml-4 flex flex-col gap-2">
              <RouterLink to="/cart" class="text-sm text-gray-600" @click="closeMenu">
                🛒 Xem giỏ hàng
              </RouterLink>
              <RouterLink to="/orders" class="text-sm text-gray-600" @click="closeMenu">
                📦 Lịch sử mua hàng
              </RouterLink>
            </div>
          </transition>

          <RouterLink to="/contact" class="font-medium text-gray-700" @click="closeMenu">Liên hệ</RouterLink>

          <!-- Mobile Auth Section -->
          <div v-if="isLoggedIn" class="pt-4 border-t border-gray-200 flex flex-col gap-2">
            <RouterLink
              to="/account"
              class="text-sm text-gray-700 hover:text-green-600 transition"
              @click="closeMenu">
              👤 Thông tin tài khoản
            </RouterLink>
            <button
              @click="logout"
              class="text-sm text-red-600 hover:text-red-700 transition text-left">
              🚪 Đăng xuất
            </button>
          </div>

          <template v-else>
            <RouterLink
              to="/login"
              class="mt-4 px-4 py-2 rounded-lg border border-green-600 text-green-600 hover:bg-green-50 transition text-sm font-medium whitespace-nowrap text-center"
              @click="closeMenu">
              Đăng nhập
            </RouterLink>
          </template>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, watchEffect, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import SearchBar from '@/components/common/SearchBar.vue'

// ===== ROUTER =====
const router = useRouter()

// ===== STATE =====
const open = ref(false)
const mobileDropdown = ref(false)
const mobileCartDropdown = ref(false)
const userDropdownOpen = ref(false)
const userMenuRef = ref(null)

// ===== AUTH STATE =====
const user = ref(null)

// Lắng nghe user từ localStorage
watchEffect(() => {
  const storedUser = localStorage.getItem('user')
  user.value = storedUser ? JSON.parse(storedUser) : null
})

const isLoggedIn = computed(() => !!user.value)
const userName = computed(() => user.value?.name || '')

// ===== METHODS =====
const toggleMenu = () => {
  open.value = !open.value
}

const closeMenu = () => {
  open.value = false
}

const toggleUserDropdown = () => {
  userDropdownOpen.value = !userDropdownOpen.value
}

const closeUserDropdown = () => {
  userDropdownOpen.value = false
}

const logout = () => {
  localStorage.removeItem('user')
  localStorage.removeItem('token') // nếu có token
  user.value = null              
  closeUserDropdown()
  closeMenu()
  router.push('/login')
}

// ===== CLICK OUTSIDE TO CLOSE USER DROPDOWN =====
const handleClickOutside = (event) => {
  if (userMenuRef.value && !userMenuRef.value.contains(event.target)) {
    userDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

// ===== RESET MOBILE DROPDOWNS WHEN MENU CLOSES =====
watchEffect(() => {
  if (!open.value) {
    mobileDropdown.value = false
    mobileCartDropdown.value = false
  }
})
</script>

<style scoped>
/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Dropdown transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
