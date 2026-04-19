<template>
  <div
    class="group relative overflow-hidden rounded-3xl bg-white/85 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8"
  >
    <div
      class="absolute inset-0 bg-gradient-to-br from-green-500/8 to-emerald-500/8 opacity-0 group-hover:opacity-100 transition duration-500"
    ></div>
    <div class="relative space-y-2">
      <h3 class="text-lg font-semibold text-gray-900">
        {{ title }}
      </h3>
      <p class="text-gray-600 text-sm leading-relaxed">
        <slot />
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String
})
</script>
