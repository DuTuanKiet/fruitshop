<template>
  <nav class="flex items-center gap-2 text-sm text-slate-500">
    <RouterLink to="/admin" class="hover:text-emerald-600 transition">
      Dashboard
    </RouterLink>
    <span v-for="(item, index) in items" :key="index" class="flex items-center gap-2">
      <span class="text-slate-400">/</span>
      <RouterLink
        v-if="item.to"
        :to="item.to"
        class="hover:text-emerald-600 transition"
      >
        {{ item.label }}
      </RouterLink>
      <span v-else class="text-slate-700 font-medium">
        {{ item.label }}
      </span>
    </span>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
})
</script>
