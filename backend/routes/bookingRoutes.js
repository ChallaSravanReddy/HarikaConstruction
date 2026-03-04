const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');

router.post('/create-order', auth, bookingController.createOrder);
router.post('/verify-payment', auth, bookingController.verifyPayment);
router.get('/my-bookings', auth, bookingController.getUserBookings);
router.get('/all', auth, bookingController.getAllBookings); // Admin

module.exports = router;
