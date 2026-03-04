const express = require('express');
const router = express.Router();
const flatController = require('../controllers/flatController');
const auth = require('../middleware/auth');

router.get('/', flatController.getFlats);
router.get('/:id', flatController.getFlatById);
router.post('/', auth, flatController.createFlat);
router.put('/:id/status', auth, flatController.updateFlatStatus);

module.exports = router;
