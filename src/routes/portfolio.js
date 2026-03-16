const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const portfolio = require('../controllers/portfolio');

router.use(authMiddleware);

router.get('/', portfolio.getAll);
router.get('/:id', portfolio.getOne);
router.post('/', portfolio.create);
router.put('/:id', portfolio.update);
router.delete('/:id', portfolio.deleteOne);

module.exports = router;