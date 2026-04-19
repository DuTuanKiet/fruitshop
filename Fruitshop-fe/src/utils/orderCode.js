export function generateOrderCode(userId) {

  const time = Date.now().toString().slice(-6)

  const random = Math.random()
    .toString(36)
    .substring(2,6)
    .toUpperCase()

  return `ORD-${userId.slice(-4)}-${time}-${random}`

}