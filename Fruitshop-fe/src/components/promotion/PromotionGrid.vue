<template>
  <div class="space-y-12">
    <!-- Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      <PromotionCard
        v-for="promo in promotions"
        :key="promo._id"
        :promotion="promo"
      />
    </div>
  </div>
</template>

<script setup>
import PromotionCard from './PromotionCard.vue';

defineProps({
  promotions: {
    type: Array,
    required: true
  }
});
</script>
