<template>
  <header class="bg-green-500 text-white shadow-md">
    <div class="container mx-auto flex items-center justify-between p-4">
      
      <!-- Logo -->
      <div class="text-2xl font-extrabold tracking-tight">
        FruitShop
      </div>

      <!-- Navigation (Desktop) -->
      <nav class="hidden md:flex space-x-6">
        <a href="#" class="hover:text-yellow-300 transition">Home</a>
        <a href="#" class="hover:text-yellow-300 transition">Products</a>
        <a href="#" class="hover:text-yellow-300 transition">About</a>
        <a href="#" class="hover:text-yellow-300 transition">Contact</a>
      </nav>

      <!-- Cart + Mobile Menu -->
      <div class="flex items-center space-x-4">

        <!-- Cart -->
        <button class="relative p-1 rounded-full hover:bg-green-600 transition">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 8h14l-2-8M5 21h14"/>
          </svg>
          <span class="absolute -top-2 -right-2 bg-red-500 text-xs font-bold px-1 rounded-full">3</span>
        </button>

        <!-- Mobile Menu Button -->
        <button class="md:hidden p-1 rounded hover:bg-green-600 transition">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "Header",
};
</script>
