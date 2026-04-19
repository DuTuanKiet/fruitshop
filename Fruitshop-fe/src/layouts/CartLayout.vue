<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col">

    <!-- ===== HEADER ===== -->
    <header class="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/" class="text-2xl font-extrabold tracking-tight text-emerald-600">
          Fresh<span class="text-gray-900">Cart</span>
        </router-link>

        <!-- Breadcrumb -->
        <nav class="hidden md:flex items-center text-sm text-gray-500 gap-2">
          <router-link to="/" class="hover:text-emerald-600 transition">Home</router-link>
          <span>/</span>
          <span class="text-gray-800 font-medium">Shopping Cart</span>
        </nav>

        <!-- Trust badge -->
        <div class="hidden md:flex items-center gap-2 text-xs text-gray-600">
          <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Secure Checkout • SSL Protected
        </div>
      </div>
    </header>

    <!-- ===== HERO / PAGE TITLE ===== -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-emerald-600 to-lime-500 opacity-90"></div>
      <div class="relative max-w-7xl mx-auto px-6 py-16 text-white">
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Your Shopping Cart
        </h1>
        <p class="text-lg md:text-xl opacity-90 max-w-2xl">
          Review your selected items and proceed to a fast, secure checkout experience.
        </p>
      </div>
    </section>

    <!-- ===== MAIN CONTENT SLOT ===== -->
    <main class="flex-1">
      <div class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <!-- Left: Cart Items -->
        <section class="lg:col-span-2 space-y-6">
          <slot name="items" />
        </section>

        <!-- Right: Order Summary -->
        <aside class="lg:col-span-1">
          <div class="sticky top-28">
            <slot name="summary" />
          </div>
        </aside>
      </div>
    </main>

    <!-- ===== FOOTER ===== -->
    <footer class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <!-- Left -->
        <p class="text-sm text-gray-500 text-center md:text-left">
          © 2026 FreshCart. All rights reserved.
        </p>

        <!-- Center: Payment Methods -->
        <div class="flex justify-center gap-4">
          <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa" class="h-7 opacity-70 hover:opacity-100 transition" />
          <img src="https://cdn-icons-png.flaticon.com/512/196/196561.png" alt="Mastercard" class="h-7 opacity-70 hover:opacity-100 transition" />
          <img src="https://cdn-icons-png.flaticon.com/512/196/196566.png" alt="PayPal" class="h-7 opacity-70 hover:opacity-100 transition" />
        </div>

        <!-- Right -->
        <p class="text-xs text-gray-500 text-center md:text-right">
          Secure payments • Fast delivery • 24/7 Support
        </p>
      </div>
    </footer>

  </div>
</template>

<script setup>
/* Layout only – không chứa logic business */
</script>
