const dashboardService = require('../services/dashboardService')

exports.getOverview = async (req, res) => {
  try {

    const data = await dashboardService.getOverview()

    res.json(data)

  } catch (err) {

    console.error("Dashboard error:", err)

    res.status(500).json({
      message: "Không thể tải dashboard"
    })
  }
}