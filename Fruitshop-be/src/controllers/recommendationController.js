const recommendationService = require("../services/recommendationService")

exports.getRecommendations = async (req, res) => {
  try {
    const { userId, query, limit } = req.body

    console.log("===== [RECOMMEND CONTROLLER] =====")
    console.log("userId:", userId)
    console.log("query:", query)
    console.log("limit:", limit)

    const data = await recommendationService.recommendProducts(
      userId,
      query,
      limit
    )

    console.log("search:", data.search.length)
    console.log("recommend:", data.recommend.length)
    console.log("===== END CONTROLLER =====")

    res.json(data)

  } catch (err) {
    console.error("🔥 RECOMMEND ERROR FULL:", err)
    console.error("🔥 STACK:", err.stack)

    res.status(500).json({
      message: err.message,
      stack: err.stack
    })
  }
}