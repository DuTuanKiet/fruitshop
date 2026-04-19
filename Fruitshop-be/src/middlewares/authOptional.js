const jwt = require('jsonwebtoken')
const jwtConfig = require('../config/jwt')

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = null
    return next()
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, jwtConfig.secret)

    req.user = {
      id: decoded.id || decoded._id || decoded.userId,
      role: decoded.role
    }
  } catch (err) {
    req.user = null
  }

  next()
}