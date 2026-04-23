const express = require('express');
const router = express.Router();
const scanController = require('../controllers/scanController');
const { auth } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.post('/', auth, upload.single('image'), scanController.createScan);
router.get('/', auth, scanController.getScans);
router.get('/:id', auth, scanController.getScanById);
router.delete('/:id', auth, scanController.deleteScan);

module.exports = router;
