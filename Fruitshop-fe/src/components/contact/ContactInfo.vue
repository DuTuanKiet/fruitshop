<template>
  <div class="space-y-12">
    <div>
      <h2 class="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
        Kết nối với FruitShop
      </h2>
      <p class="text-gray-600 text-lg max-w-xl leading-relaxed">
        FruitShop không chỉ mang đến trái cây tươi ngon mà còn cam kết trải nghiệm dịch vụ tận tâm,
        minh bạch và đáng tin cậy. Nếu bạn cần hỗ trợ, tư vấn hoặc hợp tác, chúng tôi luôn sẵn sàng đồng hành.
      </p>
    </div>

    <!-- Info cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
      <InfoCard title="Địa chỉ cửa hàng">
        123 Nguyễn Văn A, Quận 1<br />
        TP. Hồ Chí Minh, Việt Nam
      </InfoCard>

      <InfoCard title="Hotline hỗ trợ">
        (+84) 123 456 789<br />
        (+84) 987 654 321
      </InfoCard>

      <InfoCard title="Email liên hệ">
        support@fruitshop.com<br />
        contact@fruitshop.com
      </InfoCard>

      <InfoCard title="Thời gian làm việc">
        Thứ 2 – Thứ 7: 08:00 – 20:00<br />
        Chủ nhật: 09:00 – 18:00
      </InfoCard>
    </div>

    <!-- CTA -->
    <div class="pt-6">
      <a
        href="/products"
        class="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03]"
      >
        Khám phá sản phẩm tươi ngon
        <span class="text-lg">→</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import InfoCard from './InfoCard.vue'
</script>
