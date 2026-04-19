<template>
  <MainLayout>
    <PromotionHero />

    <section class="max-w-7xl mx-auto px-6 py-16">
      <PromotionGrid :promotions="promotions" />

      <FancyPagination
        :current-page="page"
        :total-pages="totalPages"
        @update:page="handlePageChange"
      />
    </section>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import MainLayout from '../layouts/MainLayout.vue';
import PromotionHero from '../components/promotion/PromotionHero.vue';
import PromotionGrid from '../components/promotion/PromotionGrid.vue';
import FancyPagination from '../components/pagination/FancyPagination.vue';
import promotionService from '@/services/promotion.service';

const promotions = ref([]);
const page = ref(1);
const totalPages = ref(1);
const limit = 6;

const fetchPromotions = async () => {
  try {
    const res = await promotionService.getAll({
      page: page.value,
      limit
    });

    promotions.value = res.data;
    totalPages.value = res.totalPages;
  } catch (err) {
    console.error('Lỗi tải khuyến mãi:', err);
  }
};

const handlePageChange = (newPage) => {
  page.value = newPage;
};

onMounted(fetchPromotions);
watch(page, fetchPromotions);
</script>
