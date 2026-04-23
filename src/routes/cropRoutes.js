const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');
const { auth } = require('../middlewares/auth');

router.post('/', auth, cropController.createCrop);
router.get('/', auth, cropController.getCrops);
router.get('/:id', auth, cropController.getCropById);
router.put('/:id', auth, cropController.updateCrop);
router.delete('/:id', auth, cropController.deleteCrop);

module.exports = router;
