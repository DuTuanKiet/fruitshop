<template>

<div class="border rounded-xl p-6">

<h3 class="font-semibold mb-4">
Trạng thái đơn hàng
</h3>

<div class="space-y-4">

<div
v-for="(step,i) in steps"
:key="i"
class="flex items-start gap-3"
>

<div
class="w-3 h-3 rounded-full mt-2"
:class="i<=currentIndex
?'bg-green-500'
:'bg-gray-300'"
></div>

<div>

<p
:class="i<=currentIndex
?'font-semibold'
:'text-gray-400'"
>

{{step.label}}

</p>

<p class="text-sm text-gray-500"
v-if="i<=currentIndex">

{{date}}

</p>

</div>

</div>

</div>

</div>

</template>

<script setup>

import {computed} from 'vue'

const props=defineProps({
status:String
})

const steps=[
{value:'pending',label:'Đã đặt hàng'},
{value:'confirmed',label:'Đã xác nhận'},
{value:'shipping',label:'Đang giao'},
{value:'delivered',label:'Đã giao'},
]

const currentIndex=computed(()=>{

return steps.findIndex(s=>s.value===props.status)

})

const date=new Date().toLocaleDateString('vi-VN')

</script>