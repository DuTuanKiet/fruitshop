<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="p-5 border-b border-emerald-50 flex justify-between items-center bg-white">
      <h2 class="font-bold text-gray-700 text-lg flex items-center gap-2">
        <span class="text-emerald-500">📦</span> Danh sách Vỏ quà
      </h2>
    </div>

    <div class="p-5">
      <div class="mb-8 p-5 rounded-xl border border-emerald-100 bg-emerald-50/30">
        <h3 class="text-xs font-bold text-emerald-700 mb-4 uppercase tracking-wider">Thêm vỏ quà mới</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <input v-model="newBox.name" placeholder="Tên vỏ hộp..." class="w-full p-3 rounded-xl border-0 shadow-sm focus:ring-2 focus:ring-emerald-400 outline-none"/>
            <input v-model.number="newBox.price" type="number" placeholder="Giá..." class="w-full p-3 rounded-xl border-0 shadow-sm focus:ring-2 focus:ring-emerald-400 outline-none"/>
          </div>
          
          <div class="relative group border-2 border-dashed border-emerald-200 rounded-xl bg-white hover:border-emerald-400 transition-all p-2 flex flex-wrap gap-2 min-h-[100px] items-center justify-center">
            <input type="file" multiple @change="handleUpload" class="absolute inset-0 opacity-0 cursor-pointer z-10"/>
            
            <div v-if="previews.length === 0" class="text-center">
              <p class="text-sm text-emerald-600 font-medium">📷 Thêm ảnh</p>
            </div>
            
            <div v-for="(src, i) in previews" :key="i" class="relative w-16 h-16">
              <img :src="src" class="w-full h-full object-cover rounded-lg shadow-sm" />
            </div>
          </div>
        </div>
        <button @click="createBox" class="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 text-gray-900 font-bold py-3 rounded-xl transition-all ">
          Xác nhận Lưu Box
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="b in boxes" :key="b._id" class="group bg-white border border-gray-100 rounded-2xl p-3 hover:border-emerald-200 transition-all shadow-sm">
          <div class="flex gap-4 items-center">
            <img :src="`http://localhost:5000/${b.images[0]}`" class="w-16 h-16 rounded-xl object-cover bg-gray-50" />
            <div class="flex-1">
              <h4 class="font-bold text-gray-800">{{ b.name }}</h4>
              <p class="text-emerald-600 font-bold">{{ b.price.toLocaleString() }}đ</p>
            </div>
            <button @click="removeBox(b._id)" class="p-2 text-gray-300 hover:text-red-500">✕</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/giftboxAdmin.service"
import Swal from "sweetalert2" // Cần cài: npm install sweetalert2

const boxes = ref([])
const previews = ref([])
const newBox = ref({ name: "", price: 0, files: [] })

const loadBoxes = async () => { boxes.value = await api.getBoxes() }
onMounted(loadBoxes)

const handleUpload = (e) => {
  const files = Array.from(e.target.files)
  newBox.value.files = files
  previews.value = files.map(f => URL.createObjectURL(f))
}

const createBox = async () => {
  if(!newBox.value.name || newBox.value.files.length === 0) {
    return Swal.fire("Lỗi", "Vui lòng nhập tên và chọn ảnh", "error")
  }
  const fd = new FormData()
  fd.append("name", newBox.value.name)
  fd.append("price", newBox.value.price)
  newBox.value.files.forEach(f => fd.append("images", f))
  
  try {
    await api.createBox(fd)
    Swal.fire({ title: "Thành công", icon: "success", timer: 1500, showConfirmButton: false })
    newBox.value = { name: "", price: 0, files: [] }
    previews.value = []
    loadBoxes()
  } catch (err) {
    Swal.fire("Lỗi", "Không thể lưu Box", "error")
  }
}

const removeBox = async (id) => {
  const result = await Swal.fire({
    title: "Xóa box?", text: "Thao tác này không thể hoàn tác!",
    icon: "warning", showCancelButton: true, confirmButtonColor: "#10b981"
  })
  if(result.isConfirmed) {
    await api.deleteBox(id)
    loadBoxes()
  }
}
</script>