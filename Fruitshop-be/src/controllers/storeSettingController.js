const service = require('../services/storeSettingService')

exports.get = async (req, res) => {
  try {
    const data = await service.getStoreSetting()
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.update = async (req, res) => {
  try {
    const data = await service.updateStoreSetting(req.body)
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}