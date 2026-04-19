<template>
  <MainLayout>
    <HeroSection />
    <AboutSection />
    <RecommendationCarousel />

    <!-- Break Section độc lập -->
    <BreakSection />

    <ContactSection />
  </MainLayout>
</template>

<script setup>
import MainLayout from '../layouts/MainLayout.vue'
import HeroSection from '../components/home/HeroSection.vue'
import AboutSection from '../components/home/AboutSection.vue'
import RecommendationCarousel from '../components/home/RecommendationCarousel.vue'
import BreakSection from '../components/breaksection/BreakSection.vue'
import ContactSection from '../components/home/ContactSection.vue'
import ScrollAccordion from '../components/breaksection/ScrollAccordion.vue'
</script>
  