import { reactive } from "vue"

export const addressStore = reactive({
  provinces: [],
  districts: {},
  wards: {},
  loaded: false
})

export async function loadAddressData() {

  if (addressStore.loaded) return

  /* cache */

  const cache = localStorage.getItem("vn-address")

  if (cache) {
    const data = JSON.parse(cache)

    addressStore.provinces = data.provinces
    addressStore.districts = data.districts
    addressStore.wards = data.wards
    addressStore.loaded = true

    return
  }

  /* load API */

  const res = await fetch(
    "https://provinces.open-api.vn/api/?depth=3"
  )

  const data = await res.json()

  const provinces = []
  const districts = {}
  const wards = {}

  data.forEach(p => {

    provinces.push({
      code: p.code,
      name: p.name
    })

    districts[p.code] = []

    p.districts.forEach(d => {

      districts[p.code].push({
        code: d.code,
        name: d.name
      })

      wards[d.code] = d.wards.map(w => ({
        code: w.code,
        name: w.name
      }))
    })
  })

  addressStore.provinces = provinces
  addressStore.districts = districts
  addressStore.wards = wards
  addressStore.loaded = true

  localStorage.setItem(
    "vn-address",
    JSON.stringify({
      provinces,
      districts,
      wards
    })
  )
}