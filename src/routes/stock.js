const express = require('express');
const router = express.Router({ mergeParams: true });
const authMiddleware = require('../middleware/auth');
const stockController = require('../controllers/stock')

router.use(authMiddleware);

router.get('/', stockController.getAll);
router.post('/', stockController.create);

module.exports = router;