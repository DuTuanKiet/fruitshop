<template>
  <section class="w-full py-24">
    <!-- Header -->
    <div class="max-w-7xl mx-auto px-6 mb-12">
      <div class="max-w-3xl">
        <h2 class="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          Tin nổi bật
        </h2>
        <p class="mt-4 text-lg text-gray-600 leading-relaxed">
          Những bài viết được chọn lọc kỹ lưỡng về trái cây, sức khỏe và xu hướng thị trường.
        </p>
      </div>
    </div>

    <!-- Slider -->
    <div class="max-w-7xl mx-auto px-6">
      <div class="relative overflow-hidden">
        <!-- Slides -->
        <div
          class="flex transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
          :style="{ transform: `translateX(-${currentGroup * 100}%)` }"
        >
          <!-- Each slide -->
          <div
            v-for="(group, groupIndex) in groupedNews"
            :key="groupIndex"
            class="min-w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch"
          >
            <!-- MAIN FEATURE -->
            <article
              v-if="group[0]"
              class="group relative lg:col-span-7 overflow-hidden rounded-2xl bg-gray-100"
            >
              <img
                :src="group[0].image"
                :alt="group[0].title"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div class="relative z-10 flex flex-col justify-end h-full p-10 text-white">
                <span class="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {{ group[0].category }}
                </span>

                <h3 class="mt-3 text-2xl md:text-3xl font-bold leading-snug line-clamp-2">
                  {{ group[0].title }}
                </h3>

                <p class="mt-4 text-white/90 max-w-xl line-clamp-3">
                  {{ group[0].excerpt }}
                </p>

                <RouterLink
                  :to="`/news/${group[0]._id}`"
                  class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline underline-offset-4"
                >
                  Đọc tiếp →
                </RouterLink>
              </div>
            </article>

            <!-- SECONDARY FEATURES -->
            <div class="lg:col-span-5 flex flex-col gap-8">
              <article
                v-for="item in group.slice(1)"
                :key="item._id"
                class="group flex gap-6"
              >
                <div class="relative w-40 h-28 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  <img
                    :src="item.image"
                    :alt="item.title"
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div class="flex flex-col justify-between py-1">
                  <span class="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    {{ item.category }}
                  </span>

                  <h4 class="mt-1 text-base md:text-lg font-semibold text-gray-900 leading-snug line-clamp-2">
                    {{ item.title }}
                  </h4>

                  <div class="mt-3 flex items-center justify-between text-sm text-gray-500">
                    <span>{{ formatDate(item.publishedAt) }}</span>
                    <RouterLink
                      :to="`/news/${item._id}`"
                      class="font-medium text-gray-900 hover:underline underline-offset-4"
                    >
                      Đọc →
                    </RouterLink>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <button
          @click="prev"
          class="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition"
        >
          ‹
        </button>
        <button
          @click="next"
          class="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition"
        >
          ›
        </button>
      </div>

      <!-- Dots -->
      <div class="mt-12 flex justify-center gap-3">
        <button
          v-for="(_, i) in totalGroups"
          :key="i"
          @click="goTo(i)"
          class="w-2.5 h-2.5 rounded-full transition-all duration-300"
          :class="i === currentGroup ? 'bg-gray-900 scale-125' : 'bg-gray-300 hover:bg-gray-400'"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  newsList: {
    type: Array,
    required: true
  }
})

const currentGroup = ref(0)
const intervalId = ref(null)

// Group 3 per slide
const groupedNews = computed(() => {
  const groups = []
  for (let i = 0; i < props.newsList.length; i += 3) {
    groups.push(props.newsList.slice(i, i + 3))
  }
  return groups
})

const totalGroups = computed(() => groupedNews.value.length)

function next() {
  currentGroup.value = (currentGroup.value + 1) % totalGroups.value
}

function prev() {
  currentGroup.value =
    (currentGroup.value - 1 + totalGroups.value) % totalGroups.value
}

function goTo(i) {
  currentGroup.value = i
}

onMounted(() => {
  intervalId.value = setInterval(next, 4000)
})

onUnmounted(() => {
  clearInterval(intervalId.value)
})

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('vi-VN')
}
</script>
