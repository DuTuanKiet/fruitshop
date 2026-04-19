const StoreSetting = require('../models/storeSetting')

/**
 * Lấy cài đặt cửa hàng
 */
exports.getStoreSetting = async () => {
  let setting = await StoreSetting.findOne()

  if (!setting) {
    setting = await StoreSetting.create({
      storeName: 'Fruit Shop',
      contactEmail: 'admin@fruitshop.com'
    })
  }

  return setting
}

/**
 * Cập nhật cài đặt cửa hàng
 */
exports.updateStoreSetting = async (data) => {
  let setting = await StoreSetting.findOne()

  if (!setting) {
    setting = new StoreSetting(data)
  } else {
    Object.assign(setting, data)
  }

  await setting.save()

  return setting
}