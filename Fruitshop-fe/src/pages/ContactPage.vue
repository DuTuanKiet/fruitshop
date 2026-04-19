<template>
  <MainLayout>
    <!-- Hero -->
    <ContactHero />

    <!-- Content -->
    <section class="relative bg-gradient-to-br from-gray-50 via-white to-green-50 py-24">
      <!-- Background glow -->
      <div class="absolute -top-40 left-1/3 w-[520px] h-[520px] bg-green-400/15 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-40 right-1/3 w-[520px] h-[520px] bg-emerald-400/15 rounded-full blur-3xl"></div>

      <div class="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import MainLayout from '../layouts/MainLayout.vue'
import ContactHero from '../components/contact/ContactHero.vue'
import ContactInfo from '../components/contact/ContactInfo.vue'
import ContactForm from '../components/contact/ContactForm.vue'
</script>
