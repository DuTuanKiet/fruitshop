<template>

<div class="bg-white rounded-3xl shadow-xl p-8 space-y-6">

<h2 class="text-xl font-bold">
Thông tin giao hàng
</h2>

<!-- name phone -->

<div class="grid md:grid-cols-2 gap-6">

<input
v-model="model.fullName"
placeholder="Họ và tên"
class="input"
/>

<input
v-model="model.phone"
placeholder="Số điện thoại"
class="input"
/>

</div>

<input
v-model="model.email"
placeholder="Email"
class="input"
/>

<!-- address -->

<div class="grid md:grid-cols-3 gap-6">

<!-- province -->

<select
v-model="provinceCode"
@change="selectProvince"
class="input"
>

<option value="">
Chọn tỉnh
</option>

<option
v-for="p in provinces"
:key="p.code"
:value="p.code"
>

{{p.name}}

</option>

</select>

<!-- district -->

<select
v-model="districtCode"
@change="selectDistrict"
:disabled="!districts.length"
class="input"
>

<option value="">
Chọn huyện
</option>

<option
v-for="d in districts"
:key="d.code"
:value="d.code"
>

{{d.name}}

</option>

</select>

<!-- ward -->

<select
v-model="wardCode"
@change="selectWard"
:disabled="!wards.length"
class="input"
>

<option value="">
Chọn xã
</option>

<option
v-for="w in wards"
:key="w.code"
:value="w.code"
>

{{w.name}}

</option>

</select>

</div>

<textarea
v-model="model.addressDetail"
placeholder="Số nhà, tên đường..."
class="input"
/>

</div>

</template>

<script setup>

import {
ref,
computed,
onMounted,
watch
} from "vue"

import {
addressStore,
loadAddressData
} from "@/stores/address.store"

const model = defineModel({
type:Object
})

const provinceCode = ref("")
const districtCode = ref("")
const wardCode = ref("")

const provinces = computed(
()=>addressStore.provinces
)

const districts = computed(
()=>addressStore.districts[provinceCode.value] || []
)

const wards = computed(
()=>addressStore.wards[districtCode.value] || []
)

onMounted(async()=>{

await loadAddressData()

})

function selectProvince(){

const p = provinces.value.find(
i => i.code == provinceCode.value
)

model.value = {
...model.value,
province: p?.name || "",
district:"",
ward:""
}
model.value.district = ""
model.value.ward = ""

districtCode.value = ""
wardCode.value = ""

}

function selectDistrict(){

const d = districts.value.find(
i => i.code == districtCode.value
)

model.value.district = d?.name || ""
model.value.ward = ""

wardCode.value = ""

}

function selectWard(){

const w = wards.value.find(
i => i.code == wardCode.value
)

model.value.ward = w?.name || ""

}

watch(model,(v)=>{

localStorage.setItem(
"checkout-address",
JSON.stringify(v)
)

},{deep:true})

</script>

<style scoped>

.input{

border:1px solid #ddd;
padding:12px;
border-radius:12px;
width:100%;

}

</style>