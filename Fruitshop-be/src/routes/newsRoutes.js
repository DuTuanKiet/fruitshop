const express = require('express');
const router = express.Router();

const newsController = require('../controllers/newsController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const upload = require('../middlewares/uploadNewsImage');

/* PUBLIC */
router.get('/', newsController.getAllNews);
router.get('/:id', newsController.getNewsById);

/* ADMIN */
router.post(
  '/',
  auth,
  role('admin'),
  upload.single('image'),   
  newsController.createNews
)

router.put(
  '/:id',
  auth,
  role('admin'),
  upload.single('image'),
  newsController.updateNews
)
router.delete(
    '/:id', auth, 
    role('admin'), 
    newsController.deleteNews
);

module.exports = router;
