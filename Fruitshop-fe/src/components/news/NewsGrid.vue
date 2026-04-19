<template>
  <section>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
      <NewsCard
        v-for="item in newsList"
        :key="item._id"
        :news="item"
      />
    </div>
  </section>
</template>

<script setup>
import NewsCard from './NewsCard.vue'

defineProps({
  newsList: {
    type: Array,
    required: true
  }
})
</script>
