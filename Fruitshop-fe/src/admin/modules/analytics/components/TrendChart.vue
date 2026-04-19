<template>
  <div class="h-80">
    <Line
      v-if="chartData.labels.length"
      :data="chartData"
      :options="options"
    />
  </div>
</template>

<script setup>
import { computed } from "vue"
import { Line } from "vue-chartjs"

import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement,
 Tooltip,
 Legend,
 Filler
} from "chart.js"

ChartJS.register(
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement,
 Tooltip,
 Filler,
 Filler
)

const props = defineProps({
 data:{
  type:Array,
  default:()=>[]
 }
})

const chartData = computed(()=>{

 const raw = Array.isArray(props.data) ? props.data : []

 if(!raw.length){
  return { labels:[], datasets:[] }
 }

 const labels = [...new Set(raw.map(i => i.label))]

 const getValue = (date,action)=>{
  const item = raw.find(
   r => r.label === date && r.action === action
  )
  return item ? item.value : 0
 }

 return{
  labels,
  datasets:[
   {
    label:"Views",
    data:labels.map(d => getValue(d,"view")),
    borderColor:"#10b981",
    tension:0.4 
   },
   {
    label:"Add To Cart",
    data:labels.map(d => getValue(d,"add_to_cart")),
    borderColor:"#3b82f6",
    tension:0.4
   },
   {
    label:"Purchase",
    data:labels.map(d => getValue(d,"purchase")),
    borderColor:"#f59e0b",
    tension:0.4
   }
  ]
 }

})

const options={
 responsive:true,
 maintainAspectRatio:false,
 scales:{
  y:{ beginAtZero:true }
 }
}
</script>