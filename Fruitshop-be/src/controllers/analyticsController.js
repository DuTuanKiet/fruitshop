const analyticsService = require("../services/analyticsService")

exports.getDashboard = async (req, res) => {
  try {

    const range = Number(req.query.range) || 30

    const data = await analyticsService.getDashboard(range)

    res.json(data)

  } catch (err) {

    console.error("Analytics error:", err)

    res.status(500).json({
      message: "Không thể tải dữ liệu analytics"
    })

  }
}
exports.recommendationAnalytics = async(req,res)=>{

 const recommendViews = await Behavior.countDocuments({
   action:"recommend_view"
 })

 const recommendClicks = await Behavior.countDocuments({
   action:"recommend_click"
 })

 const ctr = recommendViews
   ? recommendClicks / recommendViews
   : 0

 res.json({
   recommendViews,
   recommendClicks,
   ctr
 })

}