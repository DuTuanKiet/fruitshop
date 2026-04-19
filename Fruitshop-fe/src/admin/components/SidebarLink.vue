<template>
  <RouterLink
    :to="to"
    class="group block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700
           transition-all duration-300 ease-out
           hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50
           hover:text-emerald-700"
    :class="isActive
      ? 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700'
      : ''"
  >
    {{ label }}
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  to: String,
  label: String
})

const route = useRoute()
const isActive = computed(() => route.path === props.to)
</script>
