<script setup>
import { ref, onMounted } from 'vue'

const trigger = ref(null)
const reveal = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      reveal.value = entry.isIntersecting
    },
    {
      root: null,
      threshold: 0,
      rootMargin: '-40% 0px -40% 0px' // vùng kích hoạt ở giữa viewport
    }
  )

  if (trigger.value) observer.observe(trigger.value)
})
</script>

<template>
  <section class="relative">
    <!-- Recommendation -->
    <div>
      <slot name="recommendation" />
    </div>

    <!-- Sentinel trigger -->
    <div ref="trigger" class="h-px w-full"></div>

    <!-- Break Section -->
    <div
      class="overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]"
      :class="reveal
        ? 'max-h-[520px] opacity-100 translate-y-0 my-20'
        : 'max-h-0 opacity-0 translate-y-16 my-0'
      "
    >
      <slot name="break" />
    </div>

    <!-- Contact -->
    <div>
      <slot name="contact" />
    </div>
  </section>
</template>
