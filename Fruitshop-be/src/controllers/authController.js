const authService = require('../services/authService')
const { sendMail } = require('../utils/mailer')
const { registerSuccessTemplate, loginSuccessTemplate } = require('../templates/emailTemplates')

// REGISTER
exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body)

    // gửi email chào mừng
    await sendMail({
      to: user.email,
      subject: 'Chào mừng bạn đến với MyShop',
      html: registerSuccessTemplate(user)
    })

    res.status(201).json({ message: 'Đăng ký thành công', user })
  } catch (err) {
    res.status(400).json({ error: 'Đăng ký thất bại', details: err.message })
  }
}

// LOGIN
exports.login = async (req, res) => {
  try {
    const result = await authService.login(req.body)

    // gửi email đăng nhập
    await sendMail({
      to: result.user.email,
      subject: 'Đăng nhập thành công',
      html: loginSuccessTemplate(result.user)
    })

    res.json({ message: 'Đăng nhập thành công', token: result.token, user: result.user })
  } catch (err) {
    res.status(400).json({ error: 'Lỗi đăng nhập', details: err.message })
  }
}