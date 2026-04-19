export function calcShipping(province) {

if (!province) return 30000

/* chuẩn hóa tên tỉnh */

const name = province
.toLowerCase()
.replace("thành phố","")
.replace("tỉnh","")
.trim()

/* tỉnh xa */

const farProvinces = [
"cà mau",
"kiên giang",
"bạc liêu",
"sóc trăng",
"an giang",
"gia lai",
"kon tum",
"đắk nông",
"lai châu",
"điện biên",
"sơn la"
]

if (farProvinces.includes(name)) {
return 45000
}

/* thành phố lớn */

const bigCities = [
"hồ chí minh",
"hà nội",
"đà nẵng",
"cần thơ"
]

if (bigCities.includes(name)) {
return 20000
}

/* mặc định */

return 30000

}