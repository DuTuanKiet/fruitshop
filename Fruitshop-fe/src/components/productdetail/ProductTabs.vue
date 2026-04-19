<template>
  <div class="bg-white rounded-3xl shadow-xl p-10">

    <!-- Tabs -->
    <div class="flex gap-3 border-b mb-10 pb-5">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        :class="tabClass(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- DESCRIPTION -->
    <div v-if="activeTab === 'description'" class="relative">

      <div
        ref="contentRef"
        :class="[
          'transition-all duration-500 ease-in-out',
          expanded ? 'max-h-[4000px]' : 'max-h-[360px] overflow-hidden'
        ]"
      >

        <div class="space-y-10 max-w-3xl">

          <div
            v-for="(block, index) in formattedDescription"
            :key="index"
          >

            <!-- Heading -->
            <h3
              v-if="block.type === 'heading'"
              class="flex items-center gap-3 text-xl font-semibold text-gray-900 mb-4"
            >
              <span class="w-1.5 h-6 rounded-full bg-emerald-500"></span>
              {{ block.content }}
            </h3>

            <!-- KeyValue -->
            <p
              v-else-if="block.type === 'keyvalue'"
              class="text-[15px] leading-relaxed text-gray-700"
            >
              <span class="font-semibold text-gray-900">
                {{ block.label }}:
              </span>
              {{ block.value }}
            </p>

            <!-- Paragraph -->
            <p
              v-else-if="block.type === 'paragraph'"
              class="text-[15px] leading-7 text-gray-600"
            >
              {{ block.content }}
            </p>

            <!-- List -->
            <ul
              v-else-if="block.type === 'list'"
              class="space-y-3 pl-1"
            >
              <li
                v-for="(item, i) in block.items"
                :key="i"
                class="flex items-start gap-3 text-[15px] text-gray-700"
              >
                <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2"></span>
                <span>{{ item }}</span>
              </li>
            </ul>

          </div>

        </div>

      </div>

      <!-- Blur overlay -->
      <div
        v-if="!expanded"
        class="absolute bottom-0 left-0 w-full h-32
        bg-gradient-to-t
        from-white via-white/90 to-transparent
        pointer-events-none"
      />

      <!-- Expand button -->
      <div class="text-center mt-8 relative z-20">
  <button
    @click="expanded = !expanded"
    class="px-7 py-2.5 rounded-full
    bg-emerald-600 text-gray-900
    font-semibold text-sm
    shadow-md
    hover:bg-emerald-700
    hover:shadow-lg
    hover:-translate-y-[1px]
    transition-all duration-300"
  >
    {{ expanded ? 'Thu gọn' : 'Xem thêm' }}
  </button>
</div>

    </div>

    <!-- POLICY -->
    <div
      v-else-if="activeTab === 'policy'"
      class="space-y-8"
    >

      <h3 class="text-lg font-semibold text-gray-900">
        Chính sách mua hàng
      </h3>

      <div class="grid md:grid-cols-2 gap-6">

        <div class="policy">
          <span>🛡</span>
          <div>
            <div class="title">Cam kết chất lượng</div>
            <div>100% chính hãng.</div>
          </div>
        </div>

        <div class="policy">
          <span>🚚</span>
          <div>
            <div class="title">Giao hàng nhanh</div>
            <div>Nội thành 2–4h.</div>
          </div>
        </div>

        <div class="policy">
          <span>🔁</span>
          <div>
            <div class="title">Đổi trả dễ dàng</div>
            <div>Miễn phí 7 ngày.</div>
          </div>
        </div>

        <div class="policy">
          <span>💳</span>
          <div>
            <div class="title">Thanh toán an toàn</div>
            <div>COD, chuyển khoản.</div>
          </div>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  product: Object
})

const tabs = [
  { key: 'description', label: 'Mô tả sản phẩm' },
  { key: 'policy', label: 'Chính sách mua hàng' }
]

const activeTab = ref('description')
const expanded = ref(false)

function tabClass(key) {
  return [
    'px-5 py-2 rounded-full text-sm font-medium transition',
    activeTab.value === key
      ? 'bg-emerald-600 text-gray-900 shadow'
      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
  ]
}

/* FORMAT DESCRIPTION */

const formattedDescription = computed(() => {

  const text = props.product.description || ''
  const lines = text.split('\n')

  const blocks = []
  let currentList = []

  const headings = [
    'Mô tả chi tiết',
    'Đặc điểm',
    'Bảo quản',
    'Gợi ý sử dụng'
  ]

  lines.forEach(line => {

    const trimmed = line.trim()
    if (!trimmed) return

    if (trimmed.startsWith('•')) {
      currentList.push(trimmed.replace('•', '').trim())
      return
    }

    if (currentList.length) {
      blocks.push({ type: 'list', items: [...currentList] })
      currentList = []
    }

    if (headings.includes(trimmed)) {
      blocks.push({ type: 'heading', content: trimmed })
      return
    }

    if (trimmed.includes(':')) {

      const [label, ...rest] = trimmed.split(':')
      const value = rest.join(':').trim()

      blocks.push({
        type: 'keyvalue',
        label,
        value
      })

      return
    }

    blocks.push({
      type: 'paragraph',
      content: trimmed
    })

  })

  if (currentList.length) {
    blocks.push({ type: 'list', items: [...currentList] })
  }

  return blocks
})
</script>

<style scoped>

.policy{
display:flex;
gap:16px;
padding:18px;
border-radius:14px;
border:1px solid #eee;
background:#fafafa;
align-items:flex-start;
transition:0.25s;
}

.policy:hover{
background:#f4f4f4;
}

.policy span{
font-size:20px;
}

.title{
font-weight:600;
color:#111827;
}

</style>