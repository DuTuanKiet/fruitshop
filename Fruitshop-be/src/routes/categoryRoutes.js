const express = require('express')
const router = express.Router()

const controller = require('../controllers/categoryController')

const auth = require('../middlewares/auth')
const role = require('../middlewares/role')


router.post('/',auth,role('admin'),controller.createCategory)
router.put('/:id',auth,role('admin'),controller.updateCategory)
router.delete('/:id',auth,role('admin'),controller.deleteCategory)

router.get('/',controller.getCategories)
router.get('/:id',controller.getCategoryById)

module.exports = router