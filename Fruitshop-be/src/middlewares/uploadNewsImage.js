const multer = require('multer')
const path = require('path')
const fs = require('fs')

// đảm bảo folder tồn tại
const uploadPath = 'uploads/news'

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, Date.now() + ext)
  }
})

const uploadNewsImage = multer({ storage })

module.exports = uploadNewsImage
