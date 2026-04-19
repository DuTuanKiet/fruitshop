const behaviorService = require("../services/behaviorService")

exports.track = async (req, res) => {
  try {
    // Đổi trackBehavior thành track để khớp với exports của behaviorService
    const behavior = await behaviorService.track(req.body)

    res.json(behavior)
  } catch (err) {
    console.error("TRACK ERROR:", err)
    res.status(500).json({
      message: "Behavior tracking failed"
    })
  }
}